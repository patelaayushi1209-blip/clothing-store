"use client";

import Link from "next/link";

export default function OrderSuccess() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="bg-zinc-900 border border-zinc-700 rounded-3xl p-10 text-center max-w-md w-full">

        <div className="text-6xl mb-4">
          ✅
        </div>

        <h1 className="text-4xl font-bold text-green-500">
          Order Placed Successfully!
        </h1>

        <p className="mt-4 text-gray-300">
          Thank you for shopping with us.
        </p>

        <p className="mt-2 text-gray-400">
          Your order has been confirmed.
        </p>

        <Link href="/">
          <button className="mt-8 bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg font-semibold">
            Continue Shopping
          </button>
        </Link>

      </div>
    </div>
  );
}