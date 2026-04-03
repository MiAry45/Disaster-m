"use client";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

// 🧭 Dynamically import the map component (to avoid SSR issues)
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

import "leaflet/dist/leaflet.css";
import L from "leaflet";

export default function MapPage() {
  const [disasters, setDisasters] = useState([]);
  const [sosList, setSosList] = useState([]);
  const [userLocation, setUserLocation] = useState([20.5937, 78.9629]); // 🇮🇳 Default: India center

  // 🛰️ Fetch all disasters from DB
  const fetchDisasters = async () => {
    try {
      const res = await fetch("/api/disasters");
      const data = await res.json();
      if (data.disasters) setDisasters(data.disasters);
    } catch (err) {
      console.error("❌ Error fetching disasters:", err);
    }
  };

  // 🚨 Fetch SOS alerts from DB
  const fetchSOS = async () => {
    try {
      const res = await fetch("/api/sos");
      const data = await res.json();
      if (data.sos) setSosList(data.sos);
    } catch (err) {
      console.error("❌ Error fetching SOS:", err);
    }
  };

  // 🔁 Auto-refresh both every 10 seconds
  useEffect(() => {
    fetchDisasters();
    fetchSOS();
    const interval = setInterval(() => {
      fetchDisasters();
      fetchSOS();
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  // 📍 Get user's current location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setUserLocation([pos.coords.latitude, pos.coords.longitude]),
        (err) => console.warn("⚠️ Location access denied:", err.message)
      );
    }
  }, []);

  // 🎨 Define map icons
  const userIcon = new L.Icon({
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1946/1946429.png",
    iconSize: [30, 30],
  });

  const disasterIcon = new L.Icon({
    iconUrl: "https://cdn-icons-png.flaticon.com/512/854/854878.png",
    iconSize: [30, 30],
  });

  const sosIcon = new L.Icon({
    iconUrl: "https://cdn-icons-png.flaticon.com/512/463/463574.png",
    iconSize: [28, 28],
  });

  return (
    <main className="bg-black text-white min-h-screen py-16 px-6">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center text-4xl font-bold mb-10 text-yellow-400 drop-shadow-[0_0_20px_#FFD700]"
      >
        Live Disaster & SOS Map Information Dashboard
      </motion.h1>

      <section className="w-full flex justify-center">
        <div className="h-[75vh] w-full max-w-6xl rounded-2xl overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.2)] border border-gray-800">
          <MapContainer center={userLocation} zoom={5} className="h-full w-full">
            <TileLayer
              attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {/* 👤 User Marker */}
            <Marker position={userLocation} icon={userIcon}>
              <Popup>📍 You are here</Popup>
            </Marker>

            {/* 🌋 Disaster Markers */}
            {disasters.map((d, i) => {
              if (!d.location?.coordinates || d.location.coordinates.length < 2) return null;
              const [lng, lat] = d.location.coordinates;
              return (
                <Marker key={`dis-${i}`} position={[lat, lng]} icon={disasterIcon}>
                  <Popup>
                    <div>
                      <strong>{d.name}</strong> <br />
                      Severity:{" "}
                      <span
                        className={`${
                          d.severity === "High"
                            ? "text-red-500"
                            : d.severity === "Medium"
                            ? "text-yellow-400"
                            : "text-green-400"
                        } font-semibold`}
                      >
                        {d.severity}
                      </span>
                      <br />
                      {d.description || ""}
                    </div>
                  </Popup>
                </Marker>
              );
            })}

            {/* 🚨 SOS Markers */}
            {sosList.map((s, i) => {
              if (!s.location?.coordinates || s.location.coordinates.length < 2) return null;
              const [lng, lat] = s.location.coordinates;
              return (
                <Marker key={`sos-${i}`} position={[lat, lng]} icon={sosIcon}>
                  <Popup>
                    <div>
                      <strong>🚨 SOS Alert</strong>
                      <br />
                      From: {s.userEmail || "Anonymous"}
                      <br />
                      Message: {s.message || "Help needed!"}
                      <br />
                      <small>{new Date(s.createdAt).toLocaleString()}</small>
                    </div>
                  </Popup>
                </Marker>
              );
            })}
          </MapContainer>
        </div>
      </section>
    </main>
  );
}
