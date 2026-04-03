import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { connectDB } from "@/lib/db";
import User from "@/models/User";

export async function GET() {
  try {
    await connectDB();
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return Response.json(
        { success: false, message: "Not authenticated" },
        { status: 401 }
      );
    }

    const email = session.user.email;

    // Find user in DB
    let user = await User.findOne({ email });

    // Auto-create user if not present
    if (!user) {
      user = await User.create({
        email,
        name: session.user.name || "",
        photoUrl: session.user.image || "",
        height: "",
        description: "",
        specialMark: "",
        primaryLanguage: "",
        secondaryLanguage: "",
      });
    }

    return Response.json({
      success: true,
      user: {
        _id: user._id,
        email: user.email,
        name: user.name || "",
        photoUrl: user.photoUrl || "",
        height: user.height || "",
        description: user.description || "",
        specialMark: user.specialMark || "",
        primaryLanguage: user.primaryLanguage || "",
        secondaryLanguage: user.secondaryLanguage || "",
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    });
  } catch (error) {
    console.error("❌ Error fetching user:", error);
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
