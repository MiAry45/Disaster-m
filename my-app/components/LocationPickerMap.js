"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import "leaflet/dist/leaflet.css";

const MapContainer = dynamic(() => import("react-leaflet").then((mod) => mod.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import("react-leaflet").then((mod) => mod.TileLayer), { ssr: false });
const Marker = dynamic(() => import("react-leaflet").then((mod) => mod.Marker), { ssr: false });
const Popup = dynamic(() => import("react-leaflet").then((mod) => mod.Popup), { ssr: false });
import { useMapEvents } from "react-leaflet";

export default function LocationPickerMap({ onLocationSelect }) {
  const [L, setL] = useState(null);
  const [marker, setMarker] = useState(null);

  useEffect(() => {
    import("leaflet").then((leaflet) => setL(leaflet));
  }, []);

  const MapClickHandler = () => {
    useMapEvents({
      click(e) {
        const { lat, lng } = e.latlng;
        setMarker([lat, lng]);
        onLocationSelect({ lat, lng });
      },
    });
    return null;
  };

  const userIcon =
    L &&
    new L.Icon({
      iconUrl: "https://cdn-icons-png.flaticon.com/512/854/854878.png",
      iconSize: [30, 30],
    });

  if (!L) return <p className="text-gray-400 text-center mt-4">Loading map...</p>;

  return (
    <div className="rounded-xl overflow-hidden border border-white/20 shadow-[0_0_15px_rgba(255,255,255,0.1)]">
      <MapContainer
        center={[20.5937, 78.9629]} // Default India center
        zoom={5}
        className="h-[50vh] w-full z-10"
      >
        <TileLayer
          attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapClickHandler />
        {marker && (
          <Marker position={marker} icon={userIcon}>
            <Popup>
              📍 Selected Location
              <br />
              Lat: {marker[0].toFixed(4)}, Lng: {marker[1].toFixed(4)}
            </Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
}
