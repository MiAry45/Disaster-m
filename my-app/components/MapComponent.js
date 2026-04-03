"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import "leaflet/dist/leaflet.css";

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

export default function MapComponent({ disasters = [], sosList = [], userLocation }) {
  const [L, setL] = useState(null);

  useEffect(() => {
    import("leaflet").then((leaflet) => setL(leaflet));
  }, []);

  if (!L) return <p className="text-center text-gray-500 mt-20">Loading map...</p>;

  const disasterIcon = new L.Icon({
    iconUrl: "https://cdn-icons-png.flaticon.com/512/854/854878.png",
    iconSize: [30, 30],
  });

  const sosIcon = new L.Icon({
    iconUrl: "https://cdn-icons-png.flaticon.com/512/463/463574.png",
    iconSize: [28, 28],
  });

  const userIcon = new L.Icon({
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1946/1946429.png",
    iconSize: [28, 28],
  });

  return (
    <MapContainer center={userLocation} zoom={5} className="h-full w-full">
      <TileLayer
        attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* 🧍 User Marker */}
      <Marker position={userLocation} icon={userIcon}>
        <Popup>📍 You are here</Popup>
      </Marker>

      {/* ⚠️ Disaster Markers */}
      {disasters.map((d, i) => {
        if (!d.location?.coordinates) return null;
        const [lng, lat] = d.location.coordinates;
        return (
          <Marker key={`disaster-${i}`} position={[lat, lng]} icon={disasterIcon}>
            <Popup>
              <div>
                <strong>{d.title}</strong>
                <br />
                🏙️ {d.city || "Unknown City"}
                <br />
                Severity: {d.severity}
                <br />
                {d.description || ""}
              </div>
            </Popup>
          </Marker>
        );
      })}

      {/* 🚨 SOS Markers */}
      {sosList.map((s, i) => {
        if (!s.location?.coordinates) return null;
        const [lng, lat] = s.location.coordinates;
        return (
          <Marker key={`sos-${i}`} position={[lat, lng]} icon={sosIcon}>
            <Popup>
              <div>
                <strong>🚨 SOS Alert</strong>
                <br />
                From: {s.userEmail || "Anonymous"}
                <br />
                {s.message}
                <br />
                <small>{new Date(s.createdAt).toLocaleString()}</small>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}
