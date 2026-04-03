import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { connectDB } from "@/lib/db";
import User from "@/models/User";

export async function POST(req) {
  try {
    await connectDB();
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return Response.json({ success: false, message: "Not authenticated" }, { status: 401 });
    }

    const body = await req.json();

    const updated = await User.findOneAndUpdate(
      { email: session.user.email },
      { ...body },
      { new: true }
    );

    return Response.json({ success: true, user: updated });
  } catch (error) {
    console.error("❌ Error updating user:", error);
    return Response.json({ success: false, message: error.message }, { status: 500 });
  }
}
