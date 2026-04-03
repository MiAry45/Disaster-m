"use client";

import { useSession, signOut } from "next-auth/react";
import { useEffect, useState } from "react";
import NextImage from "next/image";
import ProfileCard from "@/components/ProfileCard";
import EditProfileModal from "@/components/EditProfileModal";
import SOSHistoryList from "@/components/SOSHistoryList";

export default function UserDashboard() {
  const { data: session, status } = useSession();
  const [user, setUser] = useState(null);
  const [history, setHistory] = useState([]);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session?.user?.email) return;
    const email = session.user.email;

    const fetchUser = async () => {
      try {
        const res = await fetch(`/api/user?email=${encodeURIComponent(email)}`);
        const data = await res.json();
        if (data.success) setUser(data.user);
      } catch (err) {
        console.error("User fetch error", err);
      } finally {
        setLoading(false);
      }
    };

    const fetchHistory = async () => {
      try {
        const res = await fetch(`/api/sos/history?email=${encodeURIComponent(email)}`);
        const data = await res.json();
        if (data.success) setHistory(data.history);
      } catch (err) {
        console.error("History fetch error", err);
      }
    };

    fetchUser();
    fetchHistory();
  }, [session]);

  if (status === "loading" || loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-neutral-900 to-black">
        <div className="text-white/80">Loading dashboard…</div>
      </div>
    );

  if (!session)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-neutral-900 to-black">
        <div className="text-center text-white/80">
          <p className="mb-4">Please sign in to view your dashboard.</p>
        </div>
      </div>
    );

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-neutral-900 to-black text-white px-6 pt-28 pb-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold drop-shadow-[0_8px_30px_rgba(255,255,255,0.06)]">
              👤 Your Profile
            </h1>
            <p className="text-sm text-gray-300 mt-1">
              Manage your profile — this information will be included in SOS alerts.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setEditing(true)}
              className="px-4 py-2 bg-white text-black font-medium rounded-lg shadow-[0_6px_18px_rgba(255,255,255,0.06)] hover:scale-[0.99] transition"
            >
              Edit Profile
            </button>
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="px-4 py-2 border border-white/10 rounded-lg text-white/90 hover:bg-white/5 transition"
            >
              Sign out
            </button>
          </div>
        </div>

        {/* Top: Profile card + quick stats */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          <div className="lg:col-span-1">
            <ProfileCard user={user} />
          </div>

          <div className="lg:col-span-2 space-y-6">
            {/* Quick stats / panels */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white/6 border border-white/10 rounded-2xl p-4 flex flex-col items-start gap-2">
                <div className="text-sm text-gray-300">SOS Sent</div>
                <div className="text-2xl font-semibold">{history.length}</div>
                <div className="text-xs text-gray-400">All-time total</div>
              </div>

              <div className="bg-white/6 border border-white/10 rounded-2xl p-4 flex flex-col items-start gap-2">
                <div className="text-sm text-gray-300">Primary Language</div>
                <div className="text-2xl font-semibold">{user?.primaryLanguage || "—"}</div>
                <div className="text-xs text-gray-400">Preferred</div>
              </div>

              <div className="bg-white/6 border border-white/10 rounded-2xl p-4 flex flex-col items-start gap-2">
                <div className="text-sm text-gray-300">Profile Status</div>
                <div className="text-2xl font-semibold">{user ? "Complete" : "Incomplete"}</div>
                <div className="text-xs text-gray-400">Update for accurate SOS</div>
              </div>
            </div>

            {/* SOS History */}
            <SOSHistoryList history={history} />
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {editing && (
        <EditProfileModal
          user={user}
          onClose={() => setEditing(false)}
          onSaved={(updated) => {
            setUser(updated);
            setEditing(false);
          }}
        />
      )}
    </main>
  );
}
