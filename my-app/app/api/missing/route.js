import { connectDB } from "../../../lib/db";
import MissingPerson from "../../../models/MissingPerson";

export async function GET(req) {
  await connectDB();
  const { searchParams } = new URL(req.url);
  const isAdmin = searchParams.get("admin") === "true";

  const filter = isAdmin ? {} : { status: "approved" };
  const people = await MissingPerson.find(filter).sort({ createdAt: -1 });

  return Response.json({ success: true, people });
}

export async function POST(req) {
  await connectDB();
  const data = await req.json();

  if (!data.name || !data.imageUrl) {
    return Response.json(
      { success: false, message: "Name and image required" },
      { status: 400 }
    );
  }

  const person = await MissingPerson.create({
    name: data.name,
    age: data.age,
    lastSeenLocation: data.lastSeenLocation,
    description: data.description,
    imageUrl: data.imageUrl,
    reportedBy: data.reportedBy || "Anonymous",
    status: "pending", // default pending
  });

  return Response.json({ success: true, person });
}
