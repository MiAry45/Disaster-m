export default function UserProfileCard({ user }) {
  return (
    <div className="bg-white/10 border border-white/20 backdrop-blur-xl rounded-2xl p-6 shadow-xl">
      <h2 className="text-2xl font-semibold mb-4 border-b border-white/10 pb-2">
        Profile Information
      </h2>

      <div className="flex gap-6 items-center">
        <img
          src={user.profilePhoto || "/default-user.png"}
          alt="Profile"
          className="w-28 h-28 rounded-xl object-cover border border-white/20 shadow-md"
        />

        <div className="space-y-1">
          <p><span className="font-semibold">Name:</span> {user.name}</p>
          <p><span className="font-semibold">Email:</span> {user.email}</p>
          <p><span className="font-semibold">Height:</span> {user.height || "N/A"}</p>
          <p><span className="font-semibold">Languages:</span> {user.primaryLanguage || "N/A"}, {user.secondaryLanguage || "N/A"}</p>
          <p><span className="font-semibold">Body Description:</span> {user.bodyDescription || "N/A"}</p>
          <p><span className="font-semibold">Marks:</span> {user.distinguishingMarks || "None"}</p>
        </div>
      </div>
    </div>
  );
}
