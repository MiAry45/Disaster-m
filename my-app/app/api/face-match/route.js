import * as faceapi from "face-api.js";
import { Canvas, Image, ImageData } from "canvas";
import path from "path";
import { fetch as fetchPolyfill } from "cross-fetch";
import fs from "fs";
import { sendEmail } from "@/lib/sendEmail";

// 🧠 Node environment setup
faceapi.env.monkeyPatch({ Canvas, Image, ImageData, fetch: fetchPolyfill });

export async function POST(req) {
  try {
    const { missingImage, foundImage } = await req.json();

    if (!missingImage || !foundImage) {
      return Response.json(
        { success: false, message: "Both images are required" },
        { status: 400 }
      );
    }

    // Load face-api models (stored locally or from models dir)
    const modelPath = path.join(process.cwd(), "public/models");
    await Promise.all([
      faceapi.nets.ssdMobilenetv1.loadFromDisk(modelPath),
      faceapi.nets.faceLandmark68Net.loadFromDisk(modelPath),
      faceapi.nets.faceRecognitionNet.loadFromDisk(modelPath),
    ]);

    // Helper to fetch and detect face
    async function detectFace(imageUrl) {
      const img = await canvasLoadImage(imageUrl);
      const detection = await faceapi
        .detectSingleFace(img)
        .withFaceLandmarks()
        .withFaceDescriptor();
      return detection?.descriptor;
    }

    async function canvasLoadImage(url) {
      const res = await fetchPolyfill(url);
      const buffer = await res.arrayBuffer();
      const img = new Image();
      img.src = Buffer.from(buffer);
      return img;
    }

    // Get face descriptors for both images
    const missingFace = await detectFace(missingImage);
    const foundFace = await detectFace(foundImage);

    if (!missingFace || !foundFace) {
      return Response.json(
        { success: false, message: "Could not detect faces in one or both images" },
        { status: 400 }
      );
    }

    // Compare using Euclidean distance
    const distance = faceapi.euclideanDistance(missingFace, foundFace);
    const isMatch = distance < 0.45; // Adjust threshold if needed

    // If match, send email notification
    if (isMatch) {
      await sendEmail({
        subject: "🎉 Missing Person Match Found!",
        html: `
          <h2>✅ Possible Match Detected!</h2>
          <p>Our AI detected a similarity between a reported missing person and a recently found person.</p>
          <p>Similarity Score: ${(1 - distance).toFixed(2)}</p>
          <p><a href="${missingImage}" target="_blank">Missing Person Image</a></p>
          <p><a href="${foundImage}" target="_blank">Found Person Image</a></p>
          <br/>
          <p>Please verify manually in the admin dashboard.</p>
        `,
      });
    }

    return Response.json({
      success: true,
      isMatch,
      similarity: (1 - distance).toFixed(2),
    });
  } catch (err) {
    console.error("❌ Face match error:", err);
    return Response.json(
      { success: false, message: err.message },
      { status: 500 }
    );
  }
}
