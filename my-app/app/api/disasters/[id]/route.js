import {connectDB} from "@/lib/db";
import Disaster from "@/models/Disaster";

export async function DELETE(req, context) {
  await connectDB();

  // ✅ unwrap the Promise for params
  const { id } = await context.params;

  try {
    await Disaster.findByIdAndDelete(id);
    return new Response(JSON.stringify({ message: "Disaster deleted successfully" }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}
export async function PATCH(req, context) {
  await connectDB();
  const { id } = await context.params;
  const data = await req.json();

  try {
    const updatedDisaster = await Disaster.findByIdAndUpdate(id, data, { new: true });
    return new Response(JSON.stringify(updatedDisaster), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}

