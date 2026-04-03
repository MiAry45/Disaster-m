import { sendEmail } from "@/lib/sendEmail";

export async function GET() {
  await sendEmail({
    to: process.env.SMTP_USER,
    subject: "Test Email ✔",
    html: "<h1>Email system working!</h1>"
  });

  return Response.json({ ok: true });
}
