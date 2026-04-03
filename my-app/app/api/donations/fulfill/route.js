import { connectDB } from "../../../../lib/db";
import Donation from "../../../../models/Donation";

export async function POST(req) {
  try {
    await connectDB();
    const { donationId, donorName, contact, quantityDonated } = await req.json();

    const donation = await Donation.findById(donationId);
    if (!donation)
      return Response.json({ success: false, message: "Donation need not found" }, { status: 404 });

    const remaining = donation.quantityNeeded - donation.quantityFulfilled;

    if (quantityDonated > remaining) {
      return Response.json(
        {
          success: false,
          message: `Only ${remaining} more units are needed. Please reduce your donation.`,
        },
        { status: 400 }
      );
    }

    donation.donors.push({
      donorName: donorName || "Anonymous",
      contact: contact || "N/A",
      quantityDonated,
    });

    donation.quantityFulfilled += quantityDonated;

    await donation.save();

    return Response.json({ success: true, donation });
  } catch (err) {
    console.error("❌ POST /api/donations/fulfill error:", err);
    return Response.json({ success: false, error: err.message }, { status: 500 });
  }
}
