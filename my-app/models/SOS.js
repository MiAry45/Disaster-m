import mongoose from "mongoose";

const SOSSchema = new mongoose.Schema(
  {
    userEmail: String,
    message: String,
    location: {
      type: { type: String, default: "Point" },
      coordinates: [Number],
    },
    userInfo: Object,

    responder: {
      name: String,
      contact: String,
      etaMinutes: Number,
    },

    status: {
      type: String,
      enum: ["pending", "assigned", "resolved"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export default mongoose.models.SOS || mongoose.model("SOS", SOSSchema);
