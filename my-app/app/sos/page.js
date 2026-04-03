"use client";
import { useState } from "react";
import Navbar from "../../components/Navbar";
import { useSession } from "next-auth/react"; // ✅ Added this

export default function SOSPage() {
  const { data: session } = useSession(); // ✅ Get logged-in user
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSOS = async () => {
    setStatus("");
    setLoading(true);

    try {
      if (!navigator.geolocation) {
        setStatus("❌ Geolocation not supported.");
        setLoading(false);
        return;
      }

      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const coords = [pos.coords.longitude, pos.coords.latitude];

          // 1️⃣ Fetch fresh user profile
          const profileRes = await fetch("/api/user/me");
          const profileJson = await profileRes.json();
          const userInfo = profileJson.user || {};

          // 2️⃣ Send SOS request with full info
          const res = await fetch("/api/sos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              userEmail: session?.user?.email,
              message: message || "Emergency SOS Alert!",
              coords,
              userInfo,
            }),
          });

          const data = await res.json();

          if (data.success) {
            setStatus("✅ SOS Sent Successfully!");
            setMessage("");
          } else {
            setStatus("❌ Failed to send SOS.");
          }

          setLoading(false);
        },
        (err) => {
          setStatus("❌ Could not get your location.");
          setLoading(false);
        },
        { enableHighAccuracy: true }
      );
    } catch (err) {
      console.error(err);
      setStatus("❌ Something went wrong.");
      setLoading(false);
    }
  };


  return (
    <div className="min-h-screen bg-gradient-to-b from-red-600 to-red-400 text-white flex flex-col">
      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="w-full max-w-md">
          <header className="text-center mb-6">
            <h2 className="text-sm tracking-widest uppercase text-white/90">
              Emergency
            </h2>
          </header>

          <div className="relative flex items-center justify-center">
            <div className="sos-ring sos-ring-outer pointer-events-none" />
            <div className="sos-ring sos-ring-mid pointer-events-none" />
            <div className="sos-ring sos-ring-inner pointer-events-none" />

            <button
              onClick={handleSOS}
              disabled={loading}
              className="relative z-20 flex items-center justify-center w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-white text-red-600 font-extrabold text-3xl sm:text-4xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] active:scale-95 transition-transform duration-150"
              aria-label="Send SOS"
              aria-pressed={loading ? "true" : "false"}
            >
              SOS
            </button>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm sm:text-base text-white/90 mb-4">
              Please standby, we are currently requesting help.
            </p>

            <textarea
              placeholder="Short message (optional)"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full max-w-sm mx-auto block resize-none h-20 p-3 rounded-md text-black"
              disabled={loading}
              aria-label="Optional message"
            />

            <div className="mt-4">
              {status && (
                <p
                  className={`inline-block rounded px-3 py-2 text-sm ${status.startsWith("✅")
                      ? "bg-white/20 text-white"
                      : "bg-white/10 text-white"
                    }`}
                  role="status"
                >
                  {status}
                </p>
              )}
            </div>
          </div>
        </div>
      </main>

      <footer className="py-6 text-center text-white/80 text-xs">
        If this is a life-threatening emergency, call local emergency services
        immediately.
      </footer>
    </div>
  );
}
