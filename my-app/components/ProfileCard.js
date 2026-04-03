import Image from "next/image";
export default function ProfileCard({ user }) {
  return (
    <div className="bg-white/5 border border-white/10 p-5 rounded-xl space-y-3 text-sm">
      <div><strong>Name:</strong> {user?.name || "Not set"}</div>
      <div><strong>Height:</strong> {user?.height || "Not set"}</div>
      <div><strong>Description:</strong> {user?.description || "Not set"}</div>
      <div><strong>Special Mark:</strong> {user?.specialMark || "None"}</div>
      <div><strong>Primary Language:</strong> {user?.primaryLanguage || "Not set"}</div>
      <div><strong>Secondary Language:</strong> {user?.secondaryLanguage || "Not set"}</div>
    </div>
  );
}
