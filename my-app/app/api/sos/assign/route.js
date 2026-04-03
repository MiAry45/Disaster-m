import { connectDB } from "@/lib/db";
import SOS from "@/models/SOS";
import { sendEmail } from "@/lib/sendEmail";

export async function POST(req) {
  try {
    await connectDB();

    const { sosId, responder } = await req.json();

    if (!sosId || !responder) {
      return Response.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Find SOS
    const sos = await SOS.findById(sosId);
    if (!sos) {
      return Response.json(
        { success: false, error: "SOS not found" },
        { status: 404 }
      );
    }

    // Update SOS with responder
    sos.responder = responder;
    sos.status = "assigned";
    await sos.save();

    // EMAIL TO USER
    await sendEmail({
      to: sos.userEmail,
      subject: "🚑 Responder Assigned – ResQLink",
      html: `
        <h2>🚑 Help Is On The Way</h2>
        <p>A responder has been assigned to your SOS.</p>
        
        <p><strong>Name:</strong> ${responder.name}</p>
        <p><strong>Contact:</strong> ${responder.contact}</p>
        <p><strong>ETA:</strong> ${responder.etaMinutes} minutes</p>

        <p>Your safety is our priority.</p>
      `,
    });

    // EMAIL TO TEAM
    await sendEmail({
      to: process.env.TEAM_EMAIL,
      subject: "🚨 Responder Assigned to SOS",
      html: `
        <h2>Responder Assigned</h2>
        <p><strong>Responder:</strong> ${responder.name}</p>
        <p><strong>Contact:</strong> ${responder.contact}</p>
        <p><strong>ETA:</strong> ${responder.etaMinutes} minutes</p>

        <p>SOS ID: ${sosId}</p>
      `,
    });

    return Response.json({
      success: true,
      message: "Responder assigned successfully",
      sos,
    });
  } catch (err) {
    console.error("❌ Error in assign route:", err);
    return Response.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}
