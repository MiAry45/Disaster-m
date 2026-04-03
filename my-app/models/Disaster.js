import mongoose from "mongoose";

const DisasterSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: String,
    severity: { type: String, enum: ["Low", "Medium", "High"], default: "Low" },
    location: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },
      coordinates: {
        type: [Number],
        required: true,
      },
    },
  },
  { timestamps: true }
);

// ✅ Important for GeoJSON queries
DisasterSchema.index({ location: "2dsphere" });

export default mongoose.models.Disaster || mongoose.model("Disaster", DisasterSchema);
