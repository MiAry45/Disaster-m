"use client";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import "leaflet/dist/leaflet.css";

// Dynamically import Leaflet to avoid SSR errors
const MapContainer = dynamic(
  () => import("react-leaflet").then((mod) => mod.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import("react-leaflet").then((mod) => mod.TileLayer),
  { ssr: false }
);
const Marker = dynamic(
  () => import("react-leaflet").then((mod) => mod.Marker),
  { ssr: false }
);
const Popup = dynamic(
  () => import("react-leaflet").then((mod) => mod.Popup),
  { ssr: false }
);

export default function AdminSOSPage() {
  const [sosList, setSosList] = useState([]);
  const [L, setL] = useState(null);

  useEffect(() => {
    import("leaflet").then((leaflet) => setL(leaflet));
    fetchSOS();
    const interval = setInterval(fetchSOS, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchSOS = async () => {
    const res = await fetch("/api/sos");
    const data = await res.json();
    setSosList(data.sos || []);
  };

  const sosIcon =
    L &&
    new L.Icon({
      iconUrl: "https://cdn-icons-png.flaticon.com/512/463/463574.png",
      iconSize: [25, 25],
      className: "sos-marker",
    });

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-neutral-900 to-black text-white">
      <div className="pt-20 px-6 sm:px-10 max-w-6xl mx-auto">
        {/* 🧭 Header */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-10 tracking-tight text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]">
           Live SOS Reports
        </h1>

        {/* 💡 Container */}
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-[0_4px_25px_rgba(255,255,255,0.08)] hover:shadow-[0_8px_35px_rgba(255,255,255,0.12)] transition-all duration-500 p-8">
          {sosList.length === 0 ? (
            <p className="text-gray-400 text-center text-lg">No active SOS alerts 🚫</p>
          ) : (
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {sosList.map((sos) => (
                <li
                  key={sos._id}
                  className="relative border border-white/20 bg-white/10 backdrop-blur-lg rounded-2xl p-5 shadow-[0_4px_25px_rgba(255,255,255,0.05)] hover:shadow-[0_0_25px_rgba(255,0,0,0.4)] transition-all duration-300 group"
                >
                  {/* Animated red pulse */}
                  <div className="absolute top-3 right-3 w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(255,0,0,0.8)]"></div>

                  <div className="flex flex-col justify-between h-full">
                    {/* Sender Info */}
                    <div>
                      <h3 className="text-lg font-semibold mb-2 text-white group-hover:text-red-400 transition">
                        {sos.userEmail || "Anonymous User"}
                      </h3>
                      <p className="text-sm text-gray-300 mb-2 italic">
                        “{sos.message || "No message provided"}”
                      </p>
                      <p className="text-sm text-blue-400 font-medium">
                         Lng: {sos.location.coordinates[0].toFixed(4)}, Lat:{" "}
                        {sos.location.coordinates[1].toFixed(4)}
                      </p>
                    </div>

                    {/* Mini Map */}
                    {L && (
                      <div className="mt-4 rounded-lg overflow-hidden border border-white/10 shadow-[0_0_10px_rgba(255,255,255,0.1)]">
                        <MapContainer
                          center={[
                            sos.location.coordinates[1],
                            sos.location.coordinates[0],
                          ]}
                          zoom={10}
                          className="h-40 w-full rounded-lg z-10"
                          scrollWheelZoom={false}
                        >
                          <TileLayer
                            attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                          />
                          <Marker
                            position={[
                              sos.location.coordinates[1],
                              sos.location.coordinates[0],
                            ]}
                            icon={sosIcon}
                          >
                            <Popup>
                               <strong>{sos.userEmail || "Unknown"}</strong>
                              <br />
                              {sos.message}
                            </Popup>
                          </Marker>
                        </MapContainer>
                      </div>
                    )}

                    {/* Footer */}
                    <p className="text-xs text-white mt-3 border-t border-white/10 pt-2">
                       {new Date(sos.createdAt).toLocaleString()}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
