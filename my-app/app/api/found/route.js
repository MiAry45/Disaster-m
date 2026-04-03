import { connectDB } from "@/lib/db";
import FoundPerson from "@/models/FoundPerson";
import MissingPerson from "@/models/MissingPerson";
import { sendEmail } from "@/lib/sendEmail";

export async function POST(req) {
  try {
    await connectDB();
    const { name, age, locationFound, description, imageUrl, reporterEmail } = await req.json();

    const found = await FoundPerson.create({
      name,
      age,
      locationFound,
      description,
      imageUrl,
      reporterEmail,
    });

    // ✅ Optional: Notify Admin
    await sendEmail({
      subject: "🧍‍♂️ Found Person Reported - ResQlink",
      html: `
        <h3>New Found Person Report</h3>
        <p><strong>Name:</strong> ${name || "Unknown"}</p>
        <p><strong>Location Found:</strong> ${locationFound}</p>
        <p><a href="${imageUrl}" target="_blank">View Image</a></p>
      `,
    });

    return Response.json({ success: true, found });
  } catch (err) {
    console.error("❌ Error reporting found person:", err);
    return Response.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function GET() {
  await connectDB();
  const foundPeople = await FoundPerson.find().sort({ createdAt: -1 });
  return Response.json({ success: true, foundPeople });
}
