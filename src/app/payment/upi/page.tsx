"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

export default function UPIPage() {
  const router = useRouter();
  const { cartItems, clearCart } = useCart();

  const [upiId, setUpiId] = useState("");

  const totalPrice = cartItems.reduce(
    (total: number, item: any) =>
      total + item.price * item.quantity,
    0
  );

  const shipping = totalPrice > 0 ? 50 : 0;
  const tax=Math.round(totalPrice*0.05);
  const grandTotal = totalPrice + shipping+tax;

  const handlePayment = () => {
  const upiRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9]+$/;

  if (!upiId.trim()) {
    alert("Please enter UPI ID");
    return;
  }

  if (!upiRegex.test(upiId)) {
    alert("Please enter a valid UPI ID");
    return;
  }

  clearCart();
  router.push("/order-success");
};

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6">
      <div className="bg-zinc-900 border border-zinc-700 rounded-3xl p-8 w-full max-w-lg">

        <h1 className="text-4xl font-bold text-white text-center mb-8">
          UPI Payment
        </h1>

        {/* Grand Total */}
        <div className="bg-zinc-800 p-5 rounded-xl mb-6">
          <p className="text-gray-400 text-sm">
            Grand Total Amount
          </p>

          <h2 className="text-4xl font-bold text-green-400">
            ₹{grandTotal}
          </h2>
        </div>

        {/* UPI ID */}
        <label className="block text-white mb-2">
          Enter UPI ID
        </label>

        <input
          type="text"
          placeholder="example@paytm"
          value={upiId}
          onChange={(e) => setUpiId(e.target.value)}
          className="w-full p-3 rounded-lg bg-zinc-800 border border-zinc-700 text-white mb-6"
        />

        {/* Proceed to Pay */}
        <button
          onClick={handlePayment}
          className="w-full bg-yellow-600 hover:bg-green-700 text-white py-3 rounded-lg text-lg font-semibold"
        >
          Proceed To Pay ₹{grandTotal}
        </button>

      </div>
    </div>
  );
}