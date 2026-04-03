import { connectDB } from "../../../lib/db";
import Donation from "../../../models/Donation";

export async function GET() {
  try {
    await connectDB();
    const donations = await Donation.find().sort({ createdAt: -1 });
    return Response.json({ success: true, donations });
  } catch (err) {
    console.error("❌ GET /api/donations error:", err);
    return Response.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    await connectDB();
    const data = await req.json();
    console.log("📩 Donation POST body:", data);

    if (!data.item || !data.quantityNeeded) {
      return Response.json(
        { success: false, message: "Item and quantity required" },
        { status: 400 }
      );
    }

    const donation = await Donation.create({
      eventId: data.eventId || null,
      item: data.item,
      quantityNeeded: Number(data.quantityNeeded),
    });

    return Response.json({ success: true, donation });
  } catch (err) {
    console.error("❌ POST /api/donations error:", err);
    return Response.json({ success: false, error: err.message }, { status: 500 });
  }
}
