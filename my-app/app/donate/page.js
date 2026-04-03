"use client";
import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";

// LOAD RAZORPAY SCRIPT
function loadRazorpayScript() {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function DonatePage() {
  const [donations, setDonations] = useState([]);
  const [formData, setFormData] = useState({});
  const [amount, setAmount] = useState("");
  const [qrData, setQrData] = useState(null);

  const fetchDonations = async () => {
    const res = await fetch("/api/donations");
    const data = await res.json();
    setDonations(data.donations || []);
  };

  useEffect(() => {
    fetchDonations();
  }, []);

  const handleChange = (donationId, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [donationId]: { ...prev[donationId], [field]: value },
    }));
  };

  const generateQR = () => {
    if (!amount || Number(amount) <= 0) return alert("Enter valid amount!");

    const upiString = `upi://pay?pa=aryan@okaxis&pn=ResQLink&am=${amount}&cu=INR`;
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(
      upiString
    )}`;

    setQrData(qrUrl);
  };

  const handleRazorpay = async () => {
    if (!amount || amount <= 0) return alert("Enter a valid amount!");

    const loaded = await loadRazorpayScript();
    if (!loaded) return alert("Razorpay failed to load");

    const options = {
      key: "rzp_test_Rh2VRBa6lLv6jZ",
      amount: amount * 100,
      currency: "INR",
      name: "ResQLink Donation",
      description: "Helping communities",
      handler: function () {
        alert("🎉 Thank you for donating!");
      },
      prefill: {
        name: "ResQLink User",
        email: "sample@example.com",
        contact: "9999999999",
      },
      theme: { color: "#000000" },
    };

    const payment = new window.Razorpay(options);
    payment.open();
  };

  const handleFulfill = async (e, donation) => {
    e.preventDefault();
    const form = formData[donation._id];

    if (!form?.quantityDonated)
      return alert("Enter quantity to donate");

    const remaining = donation.quantityNeeded - donation.quantityFulfilled;

    if (form.quantityDonated > remaining)
      return alert(`Only ${remaining} remaining.`);

    const res = await fetch("/api/donations/fulfill", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        donationId: donation._id,
        donorName: form.donorName || "Anonymous",
        contact: form.contact || "N/A",
        quantityDonated: Number(form.quantityDonated),
      }),
    });

    const data = await res.json();

    if (data.success) {
      alert("🙏 Thank you for donating!");
      fetchDonations();
      setFormData((p) => ({ ...p, [donation._id]: {} }));
    }
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-y-auto">
      <Navbar />

      {/* FIXED: min-h-screen + scroll + overlay pointer events */}
      <div
        className="relative bg-cover bg-center min-h-screen"
        style={{ backgroundImage: "url('/image/DonatePage.png')" }}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm pointer-events-none" />

        <main className="relative z-10 max-w-6xl mx-auto px-4 py-16 pb-32 overflow-visible">

          <h1 className="text-4xl font-bold text-center mb-6">
            🤝 Support With Donations
          </h1>
          <p className="text-center text-gray-300 max-w-xl mx-auto mb-10">
            Choose item donations or contribute through quick online payment.
          </p>

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-[0_8px_50px_rgba(255,255,255,0.2)]">

            {/* ================= UPI + Razorpay ================= */}
            <div className="bg-white/20 backdrop-blur-2xl border border-white/30 rounded-2xl p-7 shadow-[0_4px_40px_rgba(255,255,255,0.18)] mb-10">
              <h2 className="text-2xl font-semibold mb-4">💳 Monetary Donation</h2>

              <div className="flex flex-col md:flex-row gap-6 items-center">
                <div className="flex-1">
                  <input
                    type="number"
                    placeholder="Enter amount (₹)"
                    className="w-full p-3 rounded-xl bg-white/70 text-black"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />

                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={generateQR}
                      className="flex-1 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition"
                    >
                      UPI QR
                    </button>

                    <button
                      onClick={handleRazorpay}
                      className="flex-1 py-3 rounded-xl bg-green-400 text-black font-semibold hover:bg-green-300 transition"
                    >
                      Razorpay
                    </button>
                  </div>
                </div>

                <div className="w-64 h-64 bg-white rounded-xl shadow-xl flex items-center justify-center">
                  {qrData ? (
                    <img src={qrData} className="w-full h-full" />
                  ) : (
                    <p className="text-black/60 text-sm">Enter amount to generate QR</p>
                  )}
                </div>
              </div>
            </div>

            {/* ================= ITEM DONATIONS ================= */}
            <h2 className="text-2xl font-semibold mb-6">📦 Item Donations</h2>

            {donations.map((d) => {
              const progress = (d.quantityFulfilled / d.quantityNeeded) * 100;
              const remaining = d.quantityNeeded - d.quantityFulfilled;

              return (
                <div
                  key={d._id}
                  className="bg-white/20 backdrop-blur-lg border border-white/30 rounded-xl p-6 mb-6 shadow-[0_4px_25px_rgba(255,255,255,0.15)]"
                >
                  <div className="flex flex-col md:flex-row justify-between gap-6">

                    <div className="flex-1">
                      <h3 className="text-xl font-semibold">{d.item}</h3>
                      <p className="text-gray-200 text-sm mb-3">
                        Needed: {d.quantityNeeded} • Fulfilled:{" "}
                        <strong>{d.quantityFulfilled}</strong>
                      </p>

                      <div className="bg-white/40 h-3 rounded-full">
                        <div
                          className="bg-white h-3 rounded-full"
                          style={{ width: `${progress}%` }}
                        />
                      </div>

                      <p className="text-xs text-gray-300 mt-2">
                        {remaining > 0 ? `${remaining} more needed` : "Completed ✓"}
                      </p>
                    </div>

                    <div className="w-72">
                      {remaining > 0 ? (
                        <form onSubmit={(e) => handleFulfill(e, d)} className="space-y-2">
                          <input
                            type="text"
                            placeholder="Your Name"
                            className="w-full p-2 rounded-lg bg-white/80 text-black"
                            value={formData[d._id]?.donorName || ""}
                            onChange={(e) => handleChange(d._id, "donorName", e.target.value)}
                          />
                          <input
                            type="text"
                            placeholder="Contact"
                            className="w-full p-2 rounded-lg bg-white/80 text-black"
                            value={formData[d._id]?.contact || ""}
                            onChange={(e) => handleChange(d._id, "contact", e.target.value)}
                          />
                          <input
                            type="number"
                            placeholder="Quantity"
                            className="w-full p-2 rounded-lg bg-white/80 text-black"
                            value={formData[d._id]?.quantityDonated || ""}
                            onChange={(e) => handleChange(d._id, "quantityDonated", e.target.value)}
                          />
                          <button className="w-full py-2 rounded-lg bg-white text-black font-semibold hover:bg-gray-200">
                            Donate Item
                          </button>
                        </form>
                      ) : (
                        <p className="text-green-400 text-sm font-semibold">Completed ✓</p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
}
