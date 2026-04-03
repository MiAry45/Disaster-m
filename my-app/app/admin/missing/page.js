"use client";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";

export default function AdminMissingPage() {
  const [people, setPeople] = useState([]);

  const fetchAll = async () => {
    const res = await fetch("/api/missing?admin=true");
    const data = await res.json();
    setPeople(data.people || []);
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const handleAction = async (id, status) => {
    await fetch("/api/missing/manage", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    fetchAll();
  };

  const handleDelete = async (id) => {
    await fetch("/api/missing/manage", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    fetchAll();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-900 to-black text-white">
      <Navbar />

      <div className="pt-12 px-6 sm:px-10 max-w-6xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-10 tracking-tight text-white">
          🧍 Missing Persons — Admin Review
        </h1>

        {people.length === 0 ? (
          <p className="text-gray-400 text-center text-lg">
            No missing person reports available.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {people.map((p) => (
              <div
                key={p._id}
                className="bg-white/10 border border-white/20 rounded-2xl backdrop-blur-md 
                           shadow-[0_4px_25px_rgba(255,255,255,0.1)] hover:shadow-[0_6px_35px_rgba(255,255,255,0.15)]
                           transition-all duration-300 overflow-hidden group"
              >
                {/* 🧍 Person Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={p.imageUrl}
                    alt={p.name}
                    className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className={`absolute top-2 left-2 text-xs px-3 py-1 rounded-full font-medium shadow-md 
                    ${
                      p.status === "approved"
                        ? "bg-green-500/80 text-black"
                        : p.status === "found"
                        ? "bg-blue-500/80 text-white"
                        : "bg-yellow-400/90 text-black"
                    }`}
                  >
                    {p.status ? p.status.toUpperCase() : "PENDING"}
                  </div>
                </div>

                {/* 🧾 Info */}
                <div className="p-5">
                  <h3 className="font-bold text-lg mb-1 text-white">{p.name}</h3>
                  <p className="text-sm text-gray-300">
                    <strong>Age:</strong> {p.age || "Unknown"}
                  </p>
                  <p className="text-sm text-gray-300">
                    <strong>Last Seen:</strong>{" "}
                    {p.lastSeenLocation || "Not specified"}
                  </p>
                  <p className="text-sm text-gray-400 mt-2 line-clamp-3">
                    {p.description || "No description provided."}
                  </p>

                  {/* 🧰 Action Buttons */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    <button
                      onClick={() => handleAction(p._id, "approved")}
                      className="flex-1 bg-white text-black font-semibold text-sm px-3 py-2 rounded-md 
                                 shadow-md hover:shadow-[0_0_10px_rgba(255,255,255,0.6)] hover:bg-gray-100 
                                 transition-all duration-200"
                    >
                      ✅ Approve
                    </button>
                    <button
                      onClick={() => handleAction(p._id, "found")}
                      className="flex-1 bg-black text-white border border-white/40 font-semibold text-sm px-3 py-2 rounded-md 
                                 hover:bg-white hover:text-black hover:shadow-[0_0_10px_rgba(255,255,255,0.5)] 
                                 transition-all duration-200"
                    >
                      🕵️ Found
                    </button>
                    <button
                      onClick={() => handleDelete(p._id)}
                      className="flex-1 bg-red-600 text-white font-semibold text-sm px-3 py-2 rounded-md 
                                 hover:bg-red-700 hover:shadow-[0_0_10px_rgba(255,0,0,0.6)] transition-all duration-200"
                    >
                      🗑️ Delete
                    </button>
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
