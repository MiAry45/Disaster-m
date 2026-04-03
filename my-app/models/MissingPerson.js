import mongoose from "mongoose";

const MissingPersonSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    age: Number,
    lastSeenLocation: String,
    description: String,
    imageUrl: String, // for now, a direct URL; later we can add Cloudinary upload
    status: { type: String, enum: ["pending", "approved", "found"], default: "pending" },
    reportedBy: String, // reporter email or name
  },
  { timestamps: true }
);

export default mongoose.models.MissingPerson ||
  mongoose.model("MissingPerson", MissingPersonSchema);
