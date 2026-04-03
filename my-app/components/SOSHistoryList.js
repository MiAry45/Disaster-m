export default function SOSHistoryList({ history }) {
  return (
    <div className="bg-white/6 border border-white/10 rounded-2xl p-6 backdrop-blur-md">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">🚨 SOS History</h2>
        <p className="text-sm text-gray-400">Latest first</p>
      </div>

      {history.length === 0 ? (
        <div className="text-gray-400">No SOS records yet — stay safe!</div>
      ) : (
        <ul className="space-y-3">
          {history.map((h) => (
            <li key={h._id || h.createdAt} className="flex items-start gap-4 p-4 rounded-lg bg-black/30 border border-white/6">
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div className="font-medium">{h.message || "SOS Sent"}</div>
                  <div className="text-xs text-gray-400">{new Date(h.createdAt).toLocaleString()}</div>
                </div>
                <div className="text-xs text-gray-300 mt-2">
                  📍 {h.location?.coordinates ? `Lat ${h.location.coordinates[1].toFixed(4)}, Lng ${h.location.coordinates[0].toFixed(4)}` : "Unknown"}
                </div>
                <div className="mt-2 text-xs text-gray-400">
                  <strong>Officer:</strong> {h.assignedOfficer?.name || "—"} • ETA: {h.assignedOfficer?.eta || "—"}
                </div>
              </div>
              <div className="text-right">
                <div className={`px-3 py-1 rounded-md text-sm ${h.status === "resolved" ? "bg-green-600/20 text-green-300" : "bg-yellow-500/10 text-yellow-300"}`}>
                  {h.status || "Sent"}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
