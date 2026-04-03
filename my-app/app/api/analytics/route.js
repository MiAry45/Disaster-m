import { connectDB } from "@/lib/db";
import SOS from "@/models/SOS";

export async function GET() {
  try {
    await connectDB();
    const totalSOS = await SOS.countDocuments();
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const last24h = await SOS.countDocuments({ createdAt: { $gte: since } });
    const uniqueUsersAgg = await SOS.aggregate([
      { $group: { _id: "$userEmail" } },
      { $count: "unique" },
    ]);
    const uniqueUsers = uniqueUsersAgg[0]?.unique || 0;
    return Response.json({ totalSOS, last24h, uniqueUsers });
  } catch (err) {
    console.error(err);
    return Response.json({ success: false, error: err.message }, { status: 500 });
  }
}
