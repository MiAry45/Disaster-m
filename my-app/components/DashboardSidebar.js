export default function DashboardSidebar({ user, onEdit, onSignOut }) {
  return (
    <div className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-6">
      <div className="text-center">
        <img
          src={user?.photoUrl || "/default-avatar.png"}
          className="w-24 h-24 rounded-full mx-auto object-cover border border-white/20"
          alt="User"
        />
        <h2 className="mt-3 text-lg font-semibold">{user?.name || "User"}</h2>
        <p className="text-gray-400 text-sm">{user?.email}</p>
      </div>

      <button
        onClick={onEdit}
        className="w-full py-2 rounded-lg bg-white text-black font-medium"
      >
        Edit Profile
      </button>

      <button
        onClick={onSignOut}
        className="w-full py-2 rounded-lg border border-white/20 text-white"
      >
        Log Out
      </button>
    </div>
  );
}
