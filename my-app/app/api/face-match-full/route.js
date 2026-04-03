export const runtime = "nodejs";

import { connectDB } from "@/lib/db";
import MissingPerson from "@/models/MissingPerson";
import { fetch as fetchPolyfill } from "cross-fetch";

const HUGGINGFACE_API_KEY = process.env.HUGGINGFACE_API_KEY;

// New model & endpoint — better support + router version
const MODEL_URL =
  "https://router.huggingface.co/hf-inference/models/sentence-transformers/clip-ViT-B-32";

// Clean Base64 (remove prefix)
function cleanBase64(base64) {
  return base64.replace(/^data:image\/[a-zA-Z]+;base64,/, "");
}

// Cosine similarity helper
function cosineSimilarity(a, b) {
  if (!a || !b || a.length !== b.length) return 0;
  const dot = a.reduce((sum, val, i) => sum + val * b[i], 0);
  const magA = Math.sqrt(a.reduce((sum, val) => sum + val * val, 0));
  const magB = Math.sqrt(b.reduce((sum, val) => sum + val * val, 0));
  return dot / (magA * magB);
}

// Fetch embeddings for an image
async function getEmbedding(base64Image) {
  try {
    const cleanImage = cleanBase64(base64Image);
    const response = await fetchPolyfill(MODEL_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${HUGGINGFACE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        inputs: {
          image: cleanImage,
        },
      }),
    });

    const result = await response.json();
    if (result?.embeddings && Array.isArray(result.embeddings[0])) {
      return result.embeddings[0];
    }

    console.warn("⚠️ Unexpected model output:", result);
    return null;
  } catch (err) {
    console.error("❌ Embedding fetch failed:", err);
    return null;
  }
}

export async function POST(req) {
  try {
    const { image } = await req.json();
    if (!image)
      return Response.json(
        { success: false, message: "No image provided" },
        { status: 400 }
      );

    await connectDB();
    const people = await MissingPerson.find();

    if (!people.length)
      return Response.json({
        success: false,
        message: "No missing persons found",
      });

    // Get embedding for uploaded image
    const userEmbedding = await getEmbedding(image);
    if (!userEmbedding)
      return Response.json({
        success: false,
        message: "Failed to process uploaded image",
      });

    const results = [];
    const threshold = 0.75;

    // Compare against database
    for (const person of people) {
      const imgUrl = person.imageUrl;

      const imgRes = await fetchPolyfill(imgUrl);
      const buffer = await imgRes.arrayBuffer();
      const base64 = `data:image/jpeg;base64,${Buffer.from(buffer).toString(
        "base64"
      )}`;

      const targetEmbedding = await getEmbedding(base64);
      if (!targetEmbedding) continue;

      const score = cosineSimilarity(userEmbedding, targetEmbedding);

      results.push({
        person: {
          _id: person._id,
          name: person.name,
          imageUrl: person.imageUrl,
          lastSeenLocation: person.lastSeenLocation,
        },
        similarity: score,
      });
    }

    results.sort((a, b) => b.similarity - a.similarity);
    const top = results.slice(0, 3);
    const bestMatch = top[0];
    const isMatch = bestMatch?.similarity >= threshold;

    return Response.json({
      success: true,
      isMatch,
      threshold,
      top,
      bestMatch,
    });
  } catch (err) {
    console.error("❌ Face Match API Error:", err);
    return Response.json({ success: false, error: err.message }, { status: 500 });
  }
}
