import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return Response.json(
        { success: false, message: "Not authenticated" },
        { status: 401 }
      );
    }

    await connectDB();

    const updates = await req.json();

    const user = await User.findOneAndUpdate(
      { email: session.user.email },
      updates,
      { new: true }
    );

    return Response.json({ success: true, user });
  } catch (err) {
    console.error("User Update Error:", err);
    return Response.json(
      { success: false, message: err.message },
      { status: 500 }
    );
  }
}
