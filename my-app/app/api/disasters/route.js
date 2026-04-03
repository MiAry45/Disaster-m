import { connectDB } from "@/lib/db";
import Disaster from "@/models/Disaster";
import { sendEmail } from "@/lib/sendEmail";

// 🧩 CREATE NEW DISASTER EVENT
export async function POST(req) {
  try {
    await connectDB();
    const { name, location, severity, latitude, longitude } = await req.json();

    if (!name || !latitude || !longitude) {
      return Response.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    // 🛰️ Save to MongoDB
    const disaster = await Disaster.create({
      name,
      description: location || "",
      severity,
      location: {
        type: "Point",
        coordinates: [parseFloat(longitude), parseFloat(latitude)], // [lng, lat]
      },
    });

    // 📧 Send Email Notification to Team
    await sendEmail({
      subject: `🌋 New Disaster Reported: ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #111; color: #fff;">
          <h2 style="color:#ff4444;">🌋 New Disaster Alert - ${name}</h2>
          <p><strong>Severity:</strong> <span style="color:${
            severity === "High"
              ? "#ff4444"
              : severity === "Medium"
              ? "#ffbb33"
              : "#00C851"
          };">${severity}</span></p>
          <p><strong>Location:</strong> ${location || "Unknown"}</p>
          <p><strong>Coordinates:</strong> [${longitude}, ${latitude}]</p>
          <p><a href="https://www.google.com/maps?q=${latitude},${longitude}" target="_blank" style="color:#33b5e5;">📍 View on Google Maps</a></p>
          <hr style="border: 0; border-top: 1px solid #333; margin: 20px 0;" />
          <p style="font-size: 14px; color: #aaa;">This notification was sent automatically by the <strong>ResQlink Emergency System</strong>.</p>
        </div>
      `,
    });

    return Response.json({ success: true, disaster });
  } catch (error) {
    console.error("❌ Error creating disaster:", error);
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}

// 🧩 FETCH ALL DISASTERS
export async function GET() {
  try {
    await connectDB();
    const disasters = await Disaster.find().sort({ createdAt: -1 });
    return Response.json({ success: true, disasters });
  } catch (error) {
    console.error("❌ Error fetching disasters:", error);
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}
