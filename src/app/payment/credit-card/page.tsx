"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";

export default function CreditCardPage() {
  const router = useRouter();

  const { cartItems,clearCart } = useCart();

  const totalPrice = cartItems.reduce(
    (total: number, item: any) =>
      total + item.price * item.quantity,
    0
  );
  const shippingCharge =totalPrice> 0 ? 50 : 0;
  const tax=Math.round(totalPrice*0.05);
  const grandTotal =
  totalPrice + shippingCharge+tax;

  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const handlePayment = () => {
    if (
      !cardNumber ||
      !cardName ||
      !expiry ||
      !cvv
    ) {
      alert("Please fill all fields");
      return;
    }

    if (!/^\d{16}$/.test(cardNumber)) {
      alert(
        "Card Number must contain exactly 16 digits"
      );
      return;
    }

    if (!/^[A-Za-z ]+$/.test(cardName.trim())) {
      alert(
        "Card Holder Name must contain only letters"
      );
      return;
    }

    if (!/^\d{2}\/\d{2}$/.test(expiry)) {
      alert(
        "Expiry date format must be MM/YY"
      );
      return;
    }

    const [month, year] = expiry.split("/");

    const expiryMonth = Number(month);
    const expiryYear = Number(year);

    if (expiryMonth < 1 ||expiryMonth > 12) {
      alert("Invalid expiry month");
      return;
    }

    const currentDate = new Date();
    const currentYear =
      currentDate.getFullYear() % 100;
    const currentMonth =
      currentDate.getMonth() + 1;

    if (
      expiryYear < currentYear ||
      (
        expiryYear === currentYear &&
        expiryMonth < currentMonth
      )
    ) {
      alert("Card has expired");
      return;
    }

    if (!/^\d{3}$/.test(cvv)) {
      alert(
        "CVV must contain exactly 3 digits"
      );
      return;
    }

    alert(`₹${grandTotal} Payment Successful ✅`);
    clearCart();
    router.push("/order-success");
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6">

      <div className="bg-zinc-900 border border-zinc-700 rounded-3xl p-8 w-full max-w-md">

        <h1 className="text-3xl font-bold text-white mb-6">
          Credit Card Payment
        </h1>

        {/* Total Amount */}
        <div className="bg-zinc-800 p-4 rounded-xl mb-6">

          <p className="text-gray-400">
            Total Amount
          </p>

          <h2 className="text-3xl font-bold text-green-400">
            ₹{grandTotal}
          </h2>

        </div>

        <input
          type="text"
          placeholder="Card Number"
          value={cardNumber}
          onChange={(e) =>
            setCardNumber(e.target.value)
          }
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white border border-zinc-700"
        />

        <input
          type="text"
          placeholder="Card Holder Name"
          value={cardName}
          onChange={(e) =>
            setCardName(e.target.value)
          }
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white border border-zinc-700"
        />

        <input
          type="text"
          placeholder="MM/YY"
          value={expiry}
          onChange={(e) =>
            setExpiry(e.target.value)
          }
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white border border-zinc-700"
        />

        <input
          type="password"
          placeholder="CVV"
          value={cvv}
          onChange={(e) =>
            setCvv(e.target.value)
          }
          className="w-full p-3 mb-6 rounded bg-zinc-800 text-white border border-zinc-700"
        />

        <button
          onClick={handlePayment}
          className="w-full bg-green-600 hover:bg-green-700 text-white p-3 rounded-lg transition"
        >
          Pay ₹{grandTotal}
        </button>

      </div>

    </div>
  );
}