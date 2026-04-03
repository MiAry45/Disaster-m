"use client";

import { useState } from "react";

export default function EditProfileModal({ user, onClose, onSave }) {
  const [form, setForm] = useState({
    name: user?.name || "",
    height: user?.height || "",
    description: user?.description || "",
    specialMark: user?.specialMark || "",
    primaryLanguage: user?.primaryLanguage || "",
    secondaryLanguage: user?.secondaryLanguage || "",
    photoUrl: user?.photoUrl || "",
  });

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", process.env.NEXT_PUBLIC_CLOUDINARY_PRESET);

    const uploadRes = await fetch(
      `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD}/image/upload`,
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await uploadRes.json();
    setForm({ ...form, photoUrl: data.secure_url });
  };

  const submit = () => onSave(form);

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-neutral-900 border border-white/20 p-6 rounded-xl w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">Edit Profile</h2>

        <div className="space-y-3">
          {["name", "height", "description", "specialMark", "primaryLanguage", "secondaryLanguage"].map((field) => (
            <input
              key={field}
              placeholder={field}
              value={form[field]}
              onChange={(e) => setForm({ ...form, [field]: e.target.value })}
              className="bg-white/10 w-full p-2 rounded border border-white/10 text-white"
            />
          ))}

          <div className="mt-3">
            <label className="block text-sm text-gray-400 mb-1">Upload Photo</label>
            <input type="file" onChange={handleImageUpload} className="text-sm" />
          </div>

          {form.photoUrl && (
            <img src={form.photoUrl} className="w-24 h-24 rounded-lg mt-2 object-cover" />
          )}

          <div className="flex justify-end gap-2 mt-5">
            <button onClick={onClose} className="px-4 py-2 border border-white/20 rounded">
              Cancel
            </button>
            <button onClick={submit} className="px-4 py-2 bg-white text-black rounded">
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
