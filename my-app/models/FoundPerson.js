import mongoose from "mongoose";

const FoundPersonSchema = new mongoose.Schema(
  {
    name: String,
    age: Number,
    locationFound: String,
    description: String,
    imageUrl: String,
    reporterEmail: String,
    matchedMissingId: { type: mongoose.Schema.Types.ObjectId, ref: "MissingPerson" },
  },
  { timestamps: true }
);

export default mongoose.models.FoundPerson || mongoose.model("FoundPerson", FoundPersonSchema);
