import Razorpay from "razorpay";

export async function POST(req) {
  try {
    const { amount, itemName } = await req.json();

    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const order = await razorpay.orders.create({
      amount: amount * 100,
      currency: "INR",
      receipt: "rcpt_" + Date.now(),
      notes: { itemName },
    });

    return Response.json({ success: true, order });
  } catch (err) {
    console.error("Razorpay Error:", err);
    return Response.json({ success: false, error: err.message }, { status: 500 });
  }
}
