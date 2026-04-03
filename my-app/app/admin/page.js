"use client";

import { useEffect, useState } from "react";
import AdminOnly from "@/components/AdminOnly";
import { signOut } from "next-auth/react";

export default function AdminPage() {
  return (
    <AdminOnly>
      <AdminUI />
    </AdminOnly>
  );
}

function AdminUI() {
  const [sosList, setSosList] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadSOS() {
    try {
      const res = await fetch("/api/sos", { cache: "no-store" });
      const data = await res.json();

      if (data.success) {
        setSosList(data.sos); // ✔ FIXED
      } else {
        setSosList([]);
      }
    } catch (err) {
      console.error("Failed to load SOS:", err);
      setSosList([]);
    } finally {
      setLoading(false); // ✔ FIXED
    }
  }

  useEffect(() => {
    loadSOS();
  }, []);

  const handleAssign = async (id) => {
    const responder = {
      name: "Arpan Singh",
      contact: "+91 91929293931",
      etaMinutes: 10,
    };

    const res = await fetch("/api/sos/assign", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sosId: id, responder }),
    });

    const js = await res.json();
    if (js.success) {
      alert("Responder assigned. Emails sent.");
      loadSOS();
    } else {
      alert("Failed: " + js.error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-neutral-900 text-white p-8 pt-24">
      <div className="max-w-6xl mx-auto space-y-6">

        {/* Header */}
        <header className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">⚙️ Admin Panel</h1>
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="bg-white text-black px-3 py-1 rounded"
          >
            Sign out
          </button>
        </header>
        {/* Admin Shortcuts */}
        <section className="bg-white/6 border border-white/10 rounded-2xl p-6 mt-6">
          <h2 className="text-xl font-semibold mb-4">🛠 Admin Shortcuts</h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

            <a
              href="/admin/add-disaster"
              className="group bg-white/5 border border-white/10 p-5 rounded-xl shadow-[0_4px_20px_rgba(255,255,255,0.08)] 
                 hover:bg-white/10 transition-all flex flex-col items-center text-center"
            >
              <div className="text-3xl mb-2"></div>
              <div className="text-lg font-semibold group-hover:text-white">
                Add Disaster
              </div>
              <p className="text-xs text-gray-400 mt-1">
                Create & broadcast new disaster alerts
              </p>
            </a>

            <a
              href="/admin/missing"
              className="group bg-white/5 border border-white/10 p-5 rounded-xl shadow-[0_4px_20px_rgba(255,255,255,0.08)] 
                 hover:bg-white/10 transition-all flex flex-col items-center text-center"
            >
              <div className="text-3xl mb-2"></div>
              <div className="text-lg font-semibold group-hover:text-white">
                Missing Persons
              </div>
              <p className="text-xs text-gray-400 mt-1">
                Manage missing & found person cases
              </p>
            </a>

            <a
              href="/admin/donations"
              className="group bg-white/5 border border-white/10 p-5 rounded-xl shadow-[0_4px_20px_rgba(255,255,255,0.08)] 
                 hover:bg-white/10 transition-all flex flex-col items-center text-center"
            >
              <div className="text-3xl mb-2"></div>
              <div className="text-lg font-semibold group-hover:text-white">
                Donations Panel
              </div>
              <p className="text-xs text-gray-400 mt-1">
                Track donations & transactions
              </p>
            </a>

          </div>
        </section>

        {/* LIVE SOS */}
        <section className="bg-white/6 border border-white/10 rounded-2xl p-6">
          <h2 className="text-xl mb-4">Live SOS</h2>

          {loading ? (
            <div>Loading...</div>
          ) : sosList.length === 0 ? (
            <div className="text-gray-400">No active SOS</div>
          ) : (
            <div className="space-y-3">
              {sosList.map((s) => (
                <div
                  key={s._id}
                  className="bg-black/50 p-4 rounded-lg flex justify-between items-start"
                >
                  <div>
                    <div className="font-semibold">
                      {s.userInfo?.name || s.userEmail}
                    </div>

                    <div className="text-sm text-gray-300">{s.message}</div>

                    <div className="text-xs text-gray-400 mt-1">
                      {s.location?.coordinates
                        ? `Lat: ${s.location.coordinates[1].toFixed(
                          5
                        )}, Lng: ${s.location.coordinates[0].toFixed(5)}`
                        : "No location"}
                    </div>

                    <div className="text-xs text-gray-500 mt-1">
                      {new Date(s.createdAt).toLocaleString()}
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <button
                      onClick={() => handleAssign(s._id)}
                      className="px-3 py-1 rounded bg-white text-black"
                    >
                      Assign Responder
                    </button>

                    <a
                      href={`https://maps.google.com/?q=${s.location?.coordinates?.[1]
                        },${s.location?.coordinates?.[0]}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-blue-300 underline"
                    >
                      Open Map
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Analytics */}
        <section className="bg-white/6 border border-white/10 rounded-2xl p-6">
          <h2 className="text-xl mb-3">Quick Analytics</h2>
          <AnalyticsWidget />
        </section>
      </div>
    </div>
  );
}

function AnalyticsWidget() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    (async () => {
      const res = await fetch("/api/analytics");
      const js = await res.json();
      setStats(js);
    })();
  }, []);

  if (!stats) return <div>Loading stats...</div>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-black/40 p-4 rounded">
        <div className="text-sm text-gray-300">Total SOS</div>
        <div className="text-2xl font-bold">{stats.totalSOS}</div>
      </div>

      <div className="bg-black/40 p-4 rounded">
        <div className="text-sm text-gray-300">SOS last 24h</div>
        <div className="text-2xl font-bold">{stats.last24h}</div>
      </div>

      <div className="bg-black/40 p-4 rounded">
        <div className="text-sm text-gray-300">Unique Users</div>
        <div className="text-2xl font-bold">{stats.uniqueUsers}</div>
      </div>

    </div>
  );
}
