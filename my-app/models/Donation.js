import mongoose from "mongoose";
import "./Event.js"; // 👈 This line ensures Event model is registered first

const DonationSchema = new mongoose.Schema(
  {
    eventId: { type: mongoose.Schema.Types.ObjectId, ref: "Event" },
    item: { type: String, required: true },
    quantityNeeded: { type: Number, required: true },
    quantityFulfilled: { type: Number, default: 0 },
    donors: [
      {
        donorName: String,
        quantityDonated: Number,
        contact: String,
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.models.Donation ||
  mongoose.model("Donation", DonationSchema);
