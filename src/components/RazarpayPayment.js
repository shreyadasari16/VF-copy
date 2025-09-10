import React, { useState } from "react";
import Razorpay from "razorpay";

function RazorpayPayment({ amount, onSuccess, onFailure }) {
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    setLoading(true);

    const options = {
      key: "your-razorpay-key",  // Your Razorpay API key
      amount: amount * 100,  // Amount in smallest currency unit (e.g., paise)
      currency: "INR",
      name: "VF Copy",
      description: "Payment for document services",
      handler: function (response) {
        // On successful payment
        onSuccess(response);
        setLoading(false);
      },
      prefill: {
        name: "Customer Name",
        email: "customer@example.com",
      },
      theme: {
        color: "#ff6f61",  // Customize button color
      },
    };

    const rzp = new Razorpay(options);
    rzp.open();
  };

  return (
    <div className="razorpay-payment">
      <button onClick={handlePayment} disabled={loading}>
        {loading ? "Processing..." : `Pay ₹${amount}`}
      </button>
    </div>
  );
}

export default RazorpayPayment;
