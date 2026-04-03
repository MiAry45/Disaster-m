import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: { type: String },
    email: { type: String, required: true, unique: true },
    image: { type: String }, // next-auth default

    // 🎯 Extra profile info
    photoUrl: { type: String }, // Cloudinary uploaded photo
    height: { type: String },
    description: { type: String },
    specialMark: { type: String },
    primaryLanguage: { type: String },
    secondaryLanguage: { type: String },

    role: { type: String, default: "user" }, // user | admin
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model("User", UserSchema);
