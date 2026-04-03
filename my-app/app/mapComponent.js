"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

const userIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/64/64113.png",
  iconSize: [30, 30],
  iconAnchor: [15, 30],
});

const disasterIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/484/484582.png",
  iconSize: [30, 30],
  iconAnchor: [15, 30],
});

export default function MapComponent({ disasters, userLocation }) {
  return (
    <MapContainer
      center={userLocation}
      zoom={5}
      scrollWheelZoom={true}
      className="h-full w-full"
    >
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* User Marker */}
      <Marker position={userLocation} icon={userIcon}>
        <Popup>Your Location</Popup>
      </Marker>

      {/* Disaster Markers */}
      {disasters.map((d, i) => (
        <Marker
          key={i}
          position={[parseFloat(d.latitude), parseFloat(d.longitude)]}
          icon={disasterIcon}
        >
          <Popup>
            <b>{d.name}</b>
            <br />
            {d.description || "No description"}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
