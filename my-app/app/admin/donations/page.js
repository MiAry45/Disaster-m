"use client";
import { useEffect, useState } from "react";

export default function AdminDonationsPage() {
  const [donations, setDonations] = useState([]);
  const [form, setForm] = useState({
    eventId: "",
    item: "",
    quantityNeeded: "",
  });

  useEffect(() => {
    fetchDonations();
  }, []);

  const fetchDonations = async () => {
    const res = await fetch("/api/donations");
    const data = await res.json();
    setDonations(data.donations || []);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/donations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (data.success) {
      alert("✅ Donation need created successfully!");
      setForm({ eventId: "", item: "", quantityNeeded: "" });
      fetchDonations();
    } else {
      alert("❌ " + data.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-900 to-black text-white">
      <div className="pt-16 px-6 sm:px-10 max-w-4xl mx-auto">
        {/* Header */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-10 tracking-tight">
          🎁 Donation Needs (Admin)
        </h1>

        {/* 🧾 Create New Donation Form */}
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-[0_4px_25px_rgba(255,255,255,0.08)] hover:shadow-[0_6px_35px_rgba(255,255,255,0.12)] transition-all duration-300 p-6 sm:p-8 mb-12">
          <h2 className="text-xl font-semibold mb-4 text-white border-b border-white/10 pb-2">
            ➕ Add a New Donation Need
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Event ID (for now)"
              className="w-full bg-white/5 border border-white/20 rounded-lg p-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/40"
              value={form.eventId}
              onChange={(e) => setForm({ ...form, eventId: e.target.value })}
            />
            <input
              type="text"
              placeholder="Item (e.g., Blankets)"
              className="w-full bg-white/5 border border-white/20 rounded-lg p-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/40"
              value={form.item}
              onChange={(e) => setForm({ ...form, item: e.target.value })}
            />
            <input
              type="number"
              placeholder="Quantity Needed"
              className="w-full bg-white/5 border border-white/20 rounded-lg p-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/40"
              value={form.quantityNeeded}
              onChange={(e) =>
                setForm({ ...form, quantityNeeded: e.target.value })
              }
            />
            <button
              type="submit"
              className="w-full bg-white text-black font-semibold py-3 rounded-lg shadow-md hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] hover:bg-gray-100 transition-all duration-300"
            >
              Add Donation Need
            </button>
          </form>
        </div>

        {/* 📋 Donation List */}
        <h2 className="text-2xl font-semibold mb-6 text-center border-b border-white/10 pb-3">
          📦 Current Donation Requests
        </h2>

        {donations.length === 0 ? (
          <p className="text-gray-400 text-center text-lg">
            No donation needs available yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {donations.map((d) => (
              <div
                key={d._id}
                className="bg-white/10 border border-white/20 rounded-2xl backdrop-blur-md shadow-[0_4px_25px_rgba(255,255,255,0.08)] hover:shadow-[0_6px_35px_rgba(255,255,255,0.15)] transition-all duration-300 p-5 group"
              >
                <div className="flex flex-col justify-between h-full">
                  <div>
                    <h3 className="text-lg font-semibold mb-2 text-white group-hover:text-gray-100 transition">
                      {d.item}
                    </h3>
                    <p className="text-sm text-gray-300 mb-1">
                      Needed:{" "}
                      <span className="font-semibold text-white">
                        {d.quantityNeeded}
                      </span>
                    </p>
                    <p className="text-sm text-gray-300 mb-1">
                      Fulfilled:{" "}
                      <span className="font-semibold text-green-400">
                        {d.quantityFulfilled}
                      </span>
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Donors: {d.donors?.length || 0}
                    </p>
                  </div>

                  <div className="mt-4">
                    <span
                      className={`inline-block px-3 py-1 rounded-md text-xs font-semibold ${
                        d.quantityFulfilled >= d.quantityNeeded
                          ? "bg-green-600 text-white"
                          : "bg-yellow-500 text-black"
                      }`}
                    >
                      {d.quantityFulfilled >= d.quantityNeeded
                        ? "Fulfilled"
                        : "In Progress"}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
