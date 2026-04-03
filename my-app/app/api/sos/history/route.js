import { connectDB } from "@/lib/db";
import SOS from "@/models/SOS";

export async function GET(req) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("email");
    if (!email) return Response.json({ success: false, message: "Email required" }, { status: 400 });

    const history = await SOS.find({ userEmail: email }).sort({ createdAt: -1 });
    return Response.json({ success: true, history });
  } catch (err) {
    console.error(err);
    return Response.json({ success: false, message: err.message }, { status: 500 });
  }
}
