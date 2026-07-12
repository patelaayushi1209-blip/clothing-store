"use client";

import Link from "next/link";

export default function OrderSuccess() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white">
      <h1 className="text-5xl font-bold text-green-500">
        Order Placed Successfully!
      </h1>

      <p className="mt-6 text-xl">
        Thank you for shopping with us.
      </p>

      <Link href="/">
        <button className="mt-8 bg-green-600 hover:bg-green-700 px-8 py-3 rounded-lg">
          Continue Shopping
        </button>
      </Link>
    </div>
  );
}