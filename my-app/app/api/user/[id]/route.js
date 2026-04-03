import { connectDB } from "@/lib/db";
import User from "@/models/User";

export async function GET(_, { params }) {
  await connectDB();
  const user = await User.findById(params.id);
  return Response.json({ success: true, user });
}

export async function PUT(req, { params }) {
  try {
    await connectDB();
    const body = await req.json();

    const updated = await User.findByIdAndUpdate(params.id, body, {
      new: true,
    });

    return Response.json({ success: true, user: updated });
  } catch (err) {
    return Response.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}

export async function DELETE(_, { params }) {
  await connectDB();
  await User.findByIdAndDelete(params.id);
  return Response.json({ success: true });
}
