// app/api/assistant/route.js
import { NextResponse } from "next/server";
import { cannedResponseFor } from "@/lib/cannedResponses"; // create this file (below)

const EMERGENCY_KEYWORDS = [
  "not breathing", "unconscious", "no pulse", "cardiac arrest", "heavy bleeding",
  "stabbed", "choking", "cannot breathe", "collapse", "fainted", "severe injury"
];

const DISASTER_KEYWORDS = {
  flood: ["flood", "flooding", "water level", "waterlogged", "drowning"],
  earthquake: ["earthquake", "tremor", "quake"],
  fire: ["fire", "burning", "house on fire", "smoke inhalation"],
  cyclone: ["cyclone", "hurricane", "typhoon", "storm surge"]
};

const SYSTEM_PROMPT = `
You are "FirstAidAssist", an emergency-first-aid assistant for disaster situations.
- Give short, prioritized, step-by-step instructions that a non-professional can follow quickly.
- If a life-threatening situation is indicated, instruct the user to call emergency services and provide immediate steps.
- If unsure, default to conservative advice (call emergency services).
- Keep answers plain-language and actionable (3–10 lines for emergency steps).
- For non-emergency guidance (e.g., "prepare a flood kit"), give brief lists and practical tips.
`;

function isEmergency(text = "") {
  const t = text.toLowerCase();
  return EMERGENCY_KEYWORDS.some(k => t.includes(k));
}

function detectDisasterType(text = "") {
  const t = text.toLowerCase();
  for (const [type, kws] of Object.entries(DISASTER_KEYWORDS)) {
    if (kws.some(k => t.includes(k))) return type;
  }
  return null;
}

// Basic retry helper (2 tries total)
async function callModelWithRetry(payload, retries = 1) {
  const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
  if (!OPENAI_API_KEY) throw new Error("OPENAI_API_KEY not configured");

  const endpoint = "https://api.openai.com/v1/chat/completions";
  let attempt = 0;
  let lastErr = null;

  while (attempt <= retries) {
    try {
      const resp = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${OPENAI_API_KEY}`
        },
        body: JSON.stringify(payload),
        // Note: serverless environments may time out if model is slow
      });

      const text = await resp.text(); // read raw for better logs when JSON parse fails
      if (!resp.ok) {
        // include provider message for debugging
        throw new Error(`Model provider returned ${resp.status}: ${text}`);
      }

      // parse as JSON after verifying ok
      const data = JSON.parse(text);
      return data;
    } catch (err) {
      lastErr = err;
      attempt += 1;
      // simple backoff
      await new Promise(r => setTimeout(r, 300 * attempt));
    }
  }
  throw lastErr;
}

export async function POST(req) {
  try {
    const body = await req.json();
    const message = (body?.message || "").toString().trim();
    const context = body?.context || {};

    if (!message) {
      return NextResponse.json({ error: "Empty message" }, { status: 400 });
    }

    // 1) Emergency detection (fast path)
    if (isEmergency(message)) {
      const reply = `🚨 If someone is not breathing or is unconscious, call emergency services immediately.
1) Check responsiveness. 2) If breathing has stopped, start chest compressions (~100-120/min). 3) If there's heavy bleeding, apply direct pressure.`;
      return NextResponse.json({ reply });
    }

    // 2) Try model provider
    const payload = {
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        // small context for localization (if provided)
        ...(context?.location ? [{ role: "system", content: `User location: ${JSON.stringify(context.location)}` }] : []),
        { role: "user", content: message }
      ],
      temperature: 0.18,
      max_tokens: 700
    };

    let modelJson;
    try {
      modelJson = await callModelWithRetry(payload, 1); // 1 retry
    } catch (providerErr) {
      console.error("Model provider failed:", providerErr);
      // fall through to canned fallback below
    }

    // If model returned valid answer, send it
    const modelReply = modelJson?.choices?.[0]?.message?.content;
    if (modelReply && modelReply.trim().length > 0) {
      return NextResponse.json({ reply: modelReply });
    }

    // 3) If provider failed / returned nothing, use a canned fallback based on detected disaster type
    const disasterType = detectDisasterType(message);
    if (disasterType) {
      const canned = cannedResponseFor(disasterType);
      return NextResponse.json({ reply: canned + "\n\n(If this is an emergency, call local emergency services now.)" });
    }

    // 4) Generic fallback
    const fallback = `Sorry — I couldn't get a live reply right now. If this is urgent, call emergency services immediately. If not urgent, try rephrasing (e.g., "First aid for flood injured person").`;
    return NextResponse.json({ reply: fallback });

  } catch (err) {
    console.error("Assistant route error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
