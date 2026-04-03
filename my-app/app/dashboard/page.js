"use client";

import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";

import DashboardSidebar from "@/components/DashboardSidebar";
import ProfileCard from "@/components/ProfileCard";
import SOSTimeline from "@/components/SOSTimeline";
import EditProfileModal from "@/components/EditProfileModal";

export default function DashboardPage() {
    const { data: session, status } = useSession();
    const [user, setUser] = useState(null);
    const [history, setHistory] = useState([]);
    const [editing, setEditing] = useState(false);
    const [loading, setLoading] = useState(true);

    // fetch profile + history
    async function loadAll() {
        try {
            setLoading(true);
            const res = await fetch("/api/user/me");
            const js = await res.json();
            if (js.success) setUser(js.user);

            if (session?.user?.email) {
                const h = await fetch(`/api/sos/history?email=${encodeURIComponent(session.user.email)}`);
                const hj = await h.json();
                if (hj.success) setHistory(hj.history || []);
            }
        } catch (err) {
            console.error("Dashboard load error", err);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (status === "authenticated") loadAll();
    }, [status]);

    const onSaveProfile = async (updates) => {
        try {
            const res = await fetch("/api/user/update", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(updates),
            });
            const js = await res.json();
            if (js.success) {
                setUser(js.user);
                setEditing(false);
            } else {
                alert("Failed to save profile: " + (js.message || "unknown"));
            }
        } catch (err) {
            console.error(err);
            alert("Failed to save profile");
        }
    };

    if (status === "loading" || loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-neutral-900 to-black text-white">
                <div>Loading dashboard...</div>
            </div>
        );
    }

    if (!session) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-neutral-900 to-black text-white">
                <div>Please sign in to access the dashboard.</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-black via-neutral-900 to-black text-white">
            <div className="pt-20 lg:pt-24 px-4 lg:px-8">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Sidebar */}
                    <aside className="lg:col-span-3">
                        <DashboardSidebar
                            user={user}
                            onEdit={() => setEditing(true)}
                            onSignOut={() => signOut({ callbackUrl: "/" })}
                        />
                    </aside>

                    {/* Main */}
                    <main className="lg:col-span-9 space-y-6">
                        {/* Profile banner and stats */}
                        <div className="bg-white/6 border border-white/10 backdrop-blur-md rounded-2xl p-6 shadow-[0_8px_40px_rgba(255,255,255,0.04)]">
                            <div className="flex flex-col lg:flex-row gap-6 items-center">
                                <div className="w-full lg:w-1/3">
                                    <ProfileCard user={user} />
                                </div>

                                <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    <div className="bg-white/5 p-4 rounded-lg border border-white/8">
                                        <div className="text-sm text-gray-300">SOS Sent</div>
                                        <div className="text-2xl font-semibold">{history.length}</div>
                                        <div className="text-xs text-gray-400">All-time</div>
                                    </div>

                                    <div className="bg-white/5 p-4 rounded-lg border border-white/8">
                                        <div className="text-sm text-gray-300">Primary Language</div>
                                        <div className="text-2xl font-semibold">{user?.primaryLanguage || "—"}</div>
                                        <div className="text-xs text-gray-400">Preferred</div>
                                    </div>

                                    <div className="bg-white/5 p-4 rounded-lg border border-white/8">
                                        <div className="text-sm text-gray-300">Profile Status</div>
                                        <div className="text-2xl font-semibold">{user ? "Complete" : "Incomplete"}</div>
                                        <div className="text-xs text-gray-400">Update for accurate SOS</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* SOS Timeline */}
                        <section className="bg-white/6 border border-white/10 rounded-2xl p-6">
                            <h3 className="text-xl font-semibold mb-4">🚨 SOS Timeline</h3>
                            <SOSTimeline items={history} />
                        </section>

                        {/* Extra (placeholder) */}
                        <section className="bg-white/6 border border-white/10 rounded-2xl p-6">
                            <h3 className="text-lg font-semibold">🔧 Quick Actions</h3>
                            <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
                                <button
                                    className="py-2 px-3 rounded-lg bg-white text-black font-medium hover:bg-gray-200 transition"
                                    onClick={async () => {
                                        if (!user) return alert("Profile not loaded yet.");

                                        try {
                                            const res = await fetch("/api/sos", {
                                                method: "POST",
                                                headers: { "Content-Type": "application/json" },
                                                body: JSON.stringify({
                                                    userEmail: user.email,
                                                    message: "🚨 Test SOS Activated from Dashboard",
                                                    coords: [
                                                        77.59 + Math.random() * 0.01, // Lng
                                                        12.97 + Math.random() * 0.01, // Lat
                                                    ],
                                                    userInfo: {
                                                        name: user.name,
                                                        photo: user.photoUrl,
                                                        height: user.height,
                                                        description: user.description,
                                                        distinguishingMarks: user.specialMark || user.distinguishingMarks,
                                                        primaryLanguage: user.primaryLanguage,
                                                        secondaryLanguage: user.secondaryLanguage,
                                                    }
                                                }),
                                            });

                                            const js = await res.json();
                                            if (js.success) {
                                                alert("🚨 Test SOS sent successfully!");
                                                loadAll(); // reload history
                                            } else {
                                                alert("❌ Failed: " + js.error);
                                            }
                                        } catch (err) {
                                            console.error(err);
                                            alert("⚠️ Error sending SOS");
                                        }
                                    }}
                                >
                                    Send Test SOS
                                </button>

                                <button className="py-2 px-3 rounded-lg border border-white/10">Share profile</button>
                                <button className="py-2 px-3 rounded-lg border border-white/10">Download data</button>
                            </div>
                        </section>
                    </main>
                </div>
            </div>

            {editing && <EditProfileModal user={user} onClose={() => setEditing(false)} onSave={onSaveProfile} />}
        </div>
    );
}
