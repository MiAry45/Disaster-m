import { connectDB } from "@/lib/db";
import SOS from "@/models/SOS";

// =======================
// GET — LIST ALL SOS
// =======================
export async function GET() {
  try {
    await connectDB();
    const sos = await SOS.find().sort({ createdAt: -1 });

    return Response.json({ success: true, sos });
  } catch (err) {
    console.error("❌ GET SOS ERROR:", err);
    return Response.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}


// =======================
// POST — CREATE SOS
// =======================
export async function POST(req) {
  try {
    await connectDB();

    const { userEmail, message, coords, userInfo } = await req.json();

    if (!coords || coords.length !== 2) {
      return Response.json(
        { success: false, error: "Invalid coordinates" },
        { status: 400 }
      );
    }

    // Save SOS
    const sos = await SOS.create({
      userEmail,
      message,
      location: { type: "Point", coordinates: coords },
      userInfo,
    });

    return Response.json({ success: true, sos });
  } catch (err) {
    console.error("❌ POST SOS ERROR:", err);
    return Response.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}
