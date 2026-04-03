import { connectDB } from "../../../../lib/db";
import MissingPerson from "../../../../models/MissingPerson";

export async function PATCH(req) {
  await connectDB();
  const { id, status } = await req.json();
  const updated = await MissingPerson.findByIdAndUpdate(id, { status }, { new: true });
  return Response.json({ success: true, updated });
}

export async function DELETE(req) {
  await connectDB();
  const { id } = await req.json();
  await MissingPerson.findByIdAndDelete(id);
  return Response.json({ success: true });
}
