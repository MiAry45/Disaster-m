import { connectDB } from "../../../lib/db";
import Event from "../../../models/Event";

export async function GET() {
  await connectDB();
  const events = await Event.find().sort({ createdAt: -1 });
  return Response.json({ success: true, events });
}

export async function POST(req) {
  await connectDB();
  const data = await req.json();

  if (!data.location || !data.location.coordinates) {
    return Response.json(
      { success: false, message: "Location data missing" },
      { status: 400 }
    );
  }

  const event = await Event.create(data);
  return Response.json({ success: true, event });
}
