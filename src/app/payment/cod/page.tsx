"use client";

import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";

export default function CODPage() {
  const router = useRouter();

  const { cartItems,clearCart } = useCart();

  const totalPrice = cartItems.reduce(
    (total: number, item: any) =>
      total + item.price * item.quantity,
    0
  );
  const shippingCharge =totalPrice> 0 ? 50 : 0;
  const tax=Math.round(totalPrice*0.05);
  const grandTotal =totalPrice + shippingCharge+tax;

  const confirmOrder = () => {
    clearCart();
    router.push("/order-success");
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6">

      <div className="bg-zinc-900 border border-zinc-700 rounded-3xl p-8 w-full max-w-md text-center">

        <h1 className="text-3xl font-bold text-white mb-6">
          Cash On Delivery
        </h1>

        <div className="bg-zinc-800 p-4 rounded-xl mb-6">
          <p className="text-gray-400">
            Total Amount
          </p>

          <h2 className="text-3xl font-bold text-green-400">
            ₹{grandTotal}
          </h2>
        </div>

        <p className="text-gray-400 mb-6">
          Pay when your order is delivered.
        </p>

        <button
          onClick={confirmOrder}
          className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-lg"
        >
          Confirm Order
        </button>

      </div>

    </div>
  );
}