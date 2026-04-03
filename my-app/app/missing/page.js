"use client";
import Navbar from "@/components/Navbar";
import { useEffect, useState } from "react";

export default function MissingPeoplePage() {
  const [people, setPeople] = useState([]);
  const [form, setForm] = useState({
    name: "",
    age: "",
    lastSeenLocation: "",
    description: "",
    imageUrl: "",
    reportedBy: "",
  });

  const fetchPeople = async () => {
    const res = await fetch("/api/missing");
    const data = await res.json();
    setPeople(data.people || []);
  };

  useEffect(() => {
    fetchPeople();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/missing", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (data.success) {
      alert("✅ Missing person report submitted for review.");
      setForm({
        name: "",
        age: "",
        lastSeenLocation: "",
        description: "",
        imageUrl: "",
        reportedBy: "",
      });
      fetchPeople();
    } else {
      alert("❌ " + data.message);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-100 text-neutral-900">
      <Navbar />

      <div className="pt-10 p-6 sm:p-10 max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 tracking-tight">
          🧍 Missing Persons Board
        </h1>

        {/* 🧾 Report Form */}
        <div className="bg-white/80 backdrop-blur-md shadow-[0_4px_25px_rgba(0,0,0,0.08)] border border-neutral-200 rounded-2xl p-6 sm:p-8 mb-12 hover:shadow-[0_8px_35px_rgba(0,0,0,0.1)] transition">
          <h2 className="text-xl font-semibold mb-4 border-b pb-3 text-neutral-800">
            📝 Report a Missing Person
          </h2>

          <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Name"
              className="border border-neutral-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-black col-span-2 sm:col-span-1"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              type="number"
              placeholder="Age"
              className="border border-neutral-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-black col-span-2 sm:col-span-1"
              value={form.age}
              onChange={(e) => setForm({ ...form, age: e.target.value })}
            />
            <input
              type="text"
              placeholder="Last Seen Location"
              className="border border-neutral-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-black col-span-2"
              value={form.lastSeenLocation}
              onChange={(e) =>
                setForm({ ...form, lastSeenLocation: e.target.value })
              }
            />
            <textarea
              placeholder="Description"
              className="border border-neutral-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-black col-span-2"
              rows={3}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />
            <input
              type="url"
              placeholder="Image URL"
              className="border border-neutral-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-black col-span-2 sm:col-span-1"
              required
              value={form.imageUrl}
              onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
            />
            <input
              type="text"
              placeholder="Reported By (optional)"
              className="border border-neutral-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-black col-span-2 sm:col-span-1"
              value={form.reportedBy}
              onChange={(e) =>
                setForm({ ...form, reportedBy: e.target.value })
              }
            />
            <button
              type="submit"
              className="col-span-2 mt-4 bg-black hover:bg-neutral-800 text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-lg transition-all"
            >
              Submit Report
            </button>
          </form>
        </div>

        {/* 📋 Verified Missing Persons Section */}
        <h2 className="text-2xl font-semibold mb-6 text-center border-b pb-3 text-neutral-800">
          📋 Verified Missing Persons
        </h2>

        {people.length === 0 ? (
          <p className="text-gray-500 text-center">
            No verified reports yet. Stay safe and keep checking back.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {people.map((p) => (
              <div
                key={p._id}
                className="bg-white/90 backdrop-blur-md border border-neutral-200 rounded-2xl shadow-[0_4px_15px_rgba(0,0,0,0.06)] hover:shadow-[0_6px_25px_rgba(0,0,0,0.12)] transition-all overflow-hidden"
              >
                <div className="relative">
                  <img
                    src={p.imageUrl}
                    alt={p.name}
                    className="w-full h-56 object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded-md shadow">
                    {p.age ? `Age: ${p.age}` : "Unknown Age"}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg mb-1">{p.name}</h3>
                  <p className="text-sm text-gray-600">
                    <strong>Last Seen:</strong>{" "}
                    {p.lastSeenLocation || "Not specified"}
                  </p>
                  <p className="text-sm text-neutral-700 mt-2">
                    {p.description || "No details provided."}
                  </p>
                  {p.reportedBy && (
                    <p className="text-xs text-gray-500 mt-3 italic">
                      Reported by: {p.reportedBy}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
