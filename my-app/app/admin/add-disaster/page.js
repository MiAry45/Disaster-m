"use client";
import { useState } from "react";
import LocationPickerMap from "@/components/LocationPickerMap";

export default function AddDisaster() {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [severity, setSeverity] = useState("Low");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  //  when user clicks on map
  const handleMapSelect = ({ lat, lng }) => {
    setLatitude(lat.toFixed(6));
    setLongitude(lng.toFixed(6));
  };

  async function getCoordinates(address) {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`
    );
    const data = await res.json();
    if (data.length > 0) {
      return {
        lat: parseFloat(data[0].lat),
        lng: parseFloat(data[0].lon),
      };
    } else {
      throw new Error("Could not find location");
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      let coords = { lat: latitude, lng: longitude };
      if (!latitude || !longitude) {
        coords = await getCoordinates(location);
      }

      const res = await fetch("/api/disasters", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          location,
          severity,
          latitude: coords.lat,
          longitude: coords.lng,
        }),
      });

      if (res.ok) {
        setMsg("✅ Disaster added successfully!");
        setName("");
        setLocation("");
        setSeverity("Low");
        setLatitude("");
        setLongitude("");
      } else {
        setMsg("❌ Failed to add disaster");
      }
    } catch (err) {
      console.error(err);
      setMsg("⚠️ Error fetching coordinates");
    } finally {
      setLoading(false);
    }
  }

  function handleGetMyLocation() {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLatitude(pos.coords.latitude.toFixed(6));
        setLongitude(pos.coords.longitude.toFixed(6));
      },
      (err) => alert("Unable to fetch your location: " + err.message)
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-neutral-900 to-black text-white">
      <div className="pt-20 px-6 sm:px-10 max-w-3xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-10 tracking-tight text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">
          Let's Fight Together!
        </h1>

        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-[0_4px_25px_rgba(255,255,255,0.08)] hover:shadow-[0_8px_35px_rgba(255,255,255,0.15)] transition-all duration-500 p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Disaster Name
              </label>
              <input
                type="text"
                placeholder="e.g., Flood in Mumbai"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-white/5 border border-white/20 rounded-lg p-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/40"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Location (City, State)
              </label>
              <input
                type="text"
                placeholder="e.g., Guwahati, Assam"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-white/5 border border-white/20 rounded-lg p-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/40"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Severity Level
              </label>
              <select
                value={severity}
                onChange={(e) => setSeverity(e.target.value)}
                className="w-full bg-white/5 border border-white/20 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-white/40"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>

            {/* 🌍 Location Picker Map */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Pick Location on Map
              </label>
              <LocationPickerMap onLocationSelect={handleMapSelect} />
              {latitude && longitude && (
                <p className="text-gray-400 text-sm mt-2">
                  📍 Selected: <span className="text-white">{latitude}</span>,{" "}
                  <span className="text-white">{longitude}</span>
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-5">
              <button
                type="button"
                onClick={handleGetMyLocation}
                className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-medium py-3 rounded-lg hover:shadow-[0_0_15px_rgba(59,130,246,0.5)] transition-all"
              >
                📍 Use My Current Location
              </button>

              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-white text-black font-semibold py-3 rounded-lg hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all"
              >
                {loading ? "Adding..." : "✅ Add Disaster"}
              </button>
            </div>
          </form>

          {msg && (
            <p
              className={`mt-5 text-center font-medium ${msg.includes("✅") ? "text-green-400" : "text-red-400"
                }`}
            >
              {msg}
            </p>
          )}
        </div>
      </div>
      {/* Admin Shortcuts */}
      <section className="bg-white/6 border border-white/10 rounded-2xl p-6 mt-6">
        <h2 className="text-xl font-semibold mb-4">🛠 Admin Shortcuts</h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

          <a
            href="/admin/disasters"
            className="group bg-white/5 border border-white/10 p-5 rounded-xl shadow-[0_4px_20px_rgba(255,255,255,0.08)] 
                 hover:bg-white/10 transition-all flex flex-col items-center text-center"
          >
            <div className="text-3xl mb-2">🌪️</div>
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
            <div className="text-3xl mb-2">🧑‍🦺</div>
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
            <div className="text-3xl mb-2">💸</div>
            <div className="text-lg font-semibold group-hover:text-white">
              Donations Panel
            </div>
            <p className="text-xs text-gray-400 mt-1">
              Track donations & transactions
            </p>
          </a>

        </div>
      </section>

    </div>
  );
}
