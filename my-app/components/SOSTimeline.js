export default function SOSTimeline({ items = [] }) {
  if (!items || items.length === 0) {
    return <div className="text-gray-400">No SOS history available.</div>;
  }

  return (
    <ul className="space-y-3">
      {items.map((it) => (
        <li key={it._id} className="bg-black/40 border border-white/6 rounded-lg p-4 flex justify-between items-start">
          <div>
            <div className="font-medium">{it.message || "SOS Sent"}</div>
            <div className="text-xs text-gray-400 mt-1">
              {it.location?.coordinates ? `Lat ${it.location.coordinates[1].toFixed(4)}, Lng ${it.location.coordinates[0].toFixed(4)}` : "Location unknown"}
            </div>
            <div className="text-xs text-gray-400 mt-1">Time: {new Date(it.createdAt).toLocaleString()}</div>
          </div>

          <div className="text-right">
            <div className={`px-3 py-1 rounded-md text-sm ${it.status === "resolved" ? "bg-green-600/20 text-green-300" : "bg-yellow-500/10 text-yellow-300"}`}>
              {it.status || "Sent"}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
