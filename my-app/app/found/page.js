"use client";
import { useState, useEffect } from "react";
import NextImage from "next/image";


export default function FoundPage() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [status, setStatus] = useState("idle");
  const [result, setResult] = useState(null);
  const [progress, setProgress] = useState(0);

  // 🧩 Resize image before upload
  const resizeImage = (file, maxSize = 400) =>
    new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const scale = Math.min(maxSize / img.width, maxSize / img.height);
          canvas.width = img.width * scale;
          canvas.height = img.height * scale;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.8)); // compressed Base64
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    });

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Compress before upload
    const base64 = await resizeImage(file);
    setSelectedImage(file);
    setPreview(base64);
  };

  useEffect(() => {
    if (status === "analyzing") {
      const timer = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(timer);
            return 100;
          }
          return prev + 2;
        });
      }, 100);
      return () => clearInterval(timer);
    }
  }, [status]);

  const handleSubmit = async () => {
    if (!preview) return alert("Please upload a photo first!");

    setStatus("analyzing");
    setProgress(0);

    try {
      console.log("📡 Sending image to /api/face-match-full...");
      const res = await fetch("/api/face-match-full", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: preview }),
      });

      const data = await res.json();
      console.log("🧩 Debug:", data);
      setResult(data);
      setStatus("done");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-neutral-900 to-black text-white flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full bg-white/10 border border-white/20 backdrop-blur-md rounded-2xl shadow-[0_0_40px_rgba(255,255,255,0.1)] p-8 text-center">
        <h1 className="text-3xl font-bold mb-8 text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
          🧠 AI Missing Person Matcher
        </h1>

        {/* Upload Button */}
        <label className="cursor-pointer inline-block bg-white/10 hover:bg-white/20 border border-white/30 px-5 py-2 rounded-lg mb-6 transition-all">
          Upload Found Person Photo
          <input type="file" accept="image/*" hidden onChange={handleUpload} />
        </label>

        {/* Preview */}
        {preview && (
          <div className="relative w-48 h-48 mx-auto mb-6 rounded-xl overflow-hidden border border-white/20 shadow-lg">
            <NextImage src={preview} alt="Preview" fill className="object-cover" />
          </div>
        )}


        {/* Scan Button */}
        <button
          onClick={handleSubmit}
          disabled={status === "analyzing"}
          className="w-full py-3 rounded-lg bg-white text-black font-semibold text-lg hover:bg-gray-200 transition-all"
        >
          {status === "analyzing" ? "Analyzing..." : "🔍 Start AI Scan"}
        </button>

        {/* Progress Bar */}
        {status === "analyzing" && (
          <div className="mt-6 w-full bg-white/10 rounded-full h-3 overflow-hidden">
            <div
              className="bg-white h-full transition-all duration-200"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        )}

        {/* Result */}
        {result && (
          <div className="mt-8 space-y-4">
            {result.isMatch ? (
              <div className="p-4 rounded-lg bg-green-500/10 border border-green-400/30">
                <h2 className="text-xl font-semibold text-green-400">✅ Match Found!</h2>
                <p className="text-gray-300 mt-1">
                  Name: {result.bestMatch?.person?.name || "Unknown"}
                </p>
                <p className="text-gray-400 text-sm">
                  Confidence: {(result.bestMatch?.similarity * 100).toFixed(1)}%
                </p>
              </div>
            ) : (
              <div className="p-4 rounded-lg bg-red-500/10 border border-red-400/30">
                <h2 className="text-xl font-semibold text-red-400">❌ No Match Found</h2>
                <p className="text-gray-400 text-sm mt-1">
                  Try another photo with a clearer face.
                </p>
              </div>
            )}

            {/* 🧠 Debug info */}
            <div className="bg-black/40 text-left text-xs text-gray-300 p-4 rounded-lg border border-white/10">
              <h3 className="font-semibold mb-2">🧩 Debug: Raw API Response</h3>
              <pre className="overflow-auto max-h-64 text-[11px]">
                {JSON.stringify(result, null, 2)}
              </pre>
            </div>
          </div>
        )}

        {status === "error" && (
          <p className="text-red-400 mt-4">⚠️ Something went wrong. Try again.</p>
        )}
      </div>
    </main>
  );
}
