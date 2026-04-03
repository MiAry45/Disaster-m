import mongoose from "mongoose";

const EventSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    severity: String,
    city: String, // 🏙️ NEW FIELD
    location: {
      type: { type: String, enum: ["Point"], default: "Point" },
      coordinates: [Number],
    },
    createdBy: String,
  },
  { timestamps: true }
);

EventSchema.index({ location: "2dsphere" });
export default mongoose.models.Event || mongoose.model("Event", EventSchema);
