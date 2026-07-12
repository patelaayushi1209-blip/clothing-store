"use client";
import {
  Plus,
  Minus,
  Trash2,
  CreditCard,
  Wallet,
  Truck,
  MapPin,
  Pencil,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";
import { useState,useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  useEffect(() => {
  const savedAddress =
    localStorage.getItem("shippingAddress");

  if (savedAddress) {
    const data = JSON.parse(savedAddress);

    setName(data.name || "");
    setAddress(data.address || "");
  }
}, []);
  const { cartItems, increaseQuantity, decreaseQuantity ,clearCart,removeFromCart,} =useCart();

  const router = useRouter();

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");

  const [paymentMethod, setPaymentMethod] =
    useState("UPI");

  const totalPrice = cartItems.reduce(
    (total: number, item: any) =>
      total + item.price * item.quantity,
    0
  );

  const shippingCharge =
    totalPrice > 999 ? 0 : 50;

  const tax = Math.round(totalPrice * 0.05);

  const grandTotal =
  totalPrice +
  shippingCharge +
  tax;

  const handlePayment = () => {
  if (!name || !address) {
    alert("Please add shipping address");
    return;
  }

  if (paymentMethod === "UPI") {
    router.push("/payment/upi");
  } else if (paymentMethod === "Credit Card") {
    router.push("/payment/credit-card");
  } else if (paymentMethod === "Debit Card") {
    router.push("/payment/debit-card");
  } else {
    router.push("/payment/cod");
  }
};
if (cartItems.length === 0) {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-center">

        <ShoppingBag
          size={70}
          className="mx-auto text-white"
        />

        <h1 className="text-4xl font-bold text-white mt-5">
          Your Cart Is Empty
        </h1>

        <button
          onClick={() => router.push("/")}
          className="mt-6 bg-white text-black px-6 py-3 rounded-xl"
        >
          Continue Shopping
        </button>

      </div>
    </div>
  );
}
  return (
  <div className="min-h-screen bg-black px-4 py-10">
    <div className="max-w-7xl mx-auto">
  <div className="grid lg:grid-cols-[2fr_1fr] gap-8">
  {/* LEFT SIDE */}
  <div className="bg-zinc-950 rounded-3xl p-6 border border-zinc-100">

    <div className="flex items-center gap-4 mb-8">

  <div className="
    w-16 h-16
    rounded-3xl
    bg-white
    flex items-center
    justify-center
    shadow-lg
  ">
    <ShoppingBag
      size={32}
      className="text-black"
    />
  </div>

  <div>
    <h1 className="
      text-4xl
      md:text-5xl
      font-extrabold
      text-white
      tracking-tight
    ">
      Shopping Cart
    </h1>

    <p className="text-zinc-400 mt-1">
      Premium fashion • Fast delivery • Secure payment
    </p>
  </div>

</div>

    {cartItems.map((item: any) => (
      <div
        key={`${item.id}-${item.size}`}
        className="bg-black border border-zinc-400 rounded-3xl p-5 mb-5"
      >
        <div className="flex flex-col md:flex-row gap-5">

          {/* IMAGE */}
          <img
            src={item.images}
            alt={item.name}
            className="w-32 h-40 object-cover rounded-2xl"
          />

          {/* DETAILS */}
          <div className="flex-1 flex flex-col justify-between">

            <div className="flex justify-between">
              <div>
                <h3 className="text-xl font-bold text-white">
                  {item.name}
                </h3>

                <p className="text-zinc-400 mt-2">
                  Size: {item.size}
                </p>
              </div>

              <h3 className="text-2xl font-bold text-white">
                ₹{item.price}
              </h3>
            </div>

            <div className="flex items-center justify-between mt-6">

              <div className="flex items-center gap-3">

                <button
                  onClick={() =>
                    decreaseQuantity(
                      item.id,
                      item.size
                    )
                  }
                  className="w-10 h-10 px-3 rounded-xl bg-zinc-800 text-white"
                >
                  <Minus size={18} />
                </button>

                <span className="text-white font-bold">
                  {item.quantity}
                </span>

                <button
                  onClick={() =>
                    increaseQuantity(
                      item.id,
                      item.size
                    )
                  }
                  className="w-10 h-10 px-2.5 rounded-xl bg-zinc-800 text-white"
                >
                  <Plus size={18} />
                </button>

              </div>

              <button
                onClick={() =>
                  removeFromCart(
                    item.id,
                    item.size
                  )
                }
                className="flex items-center gap-2 text-red-500"
              >
                <Trash2 size={18} />
                Remove
              </button>

            </div>

          </div>

        </div>
      </div>
    ))}

    <div className="flex gap-4 mt-6">

      <button
        onClick={clearCart}
        className="bg-red-600 text-white px-6 py-3 rounded-xl font-bold"
      >
        Clear Cart
      </button>

    </div>

  </div>

  {/* RIGHT SIDE */}
  <div className="bg-zinc-950 rounded-3xl p-6 border border-zinc-200 sticky top-5 h-fit">

    <h2 className="text-3xl font-bold text-white mb-6">
      Order Summary
    </h2>

    <div className="space-y-3 text-white">

      <div className="flex justify-between">
        <span>Subtotal</span>
        <span>₹{totalPrice}</span>
      </div>

      <div className="flex justify-between">
        <span>Shipping</span>
        <span>
          {shippingCharge === 0
            ? "Free"
            : `₹${shippingCharge}`}
        </span>
      </div>

      <div className="flex justify-between">
        <span>Tax</span>
        <span>₹{tax}</span>
      </div>

      <div className="border-t border-zinc-700 pt-4 flex justify-between text-xl font-bold">
        <span>Total</span>
        <span>₹{grandTotal}</span>
      </div>

    </div>

    {/* ADDRESS */}
  <div className="border-t border-zinc-700 mt-8 pt-6">

  <div className="flex items-center justify-between">

    <div className="flex items-center gap-2 text-white">
      <MapPin size={18} />
      <span className="font-semibold">
        Shipping Address
      </span>
    </div>

    <button
      onClick={() => router.push("/shipping-address")}
      className="text-blue-400 flex items-center gap-1"
    >
      <Pencil size={15} />
      Edit
    </button>

  </div>

  <div className="mt-4 text-zinc-300">
    <p className="font-semibold">
      {name || "No Name Added"}
    </p>

    <p>
      {address || "No Address Added"}
    </p>
  </div>

</div>

    {/* PAYMENT */}

    <div className="border-t border-zinc-700 mt-8 pt-6">

      <h3 className="text-white font-bold mb-4">
        Payment Method
      </h3>

      <div className="grid grid-cols-2 gap-3">

        {[
          { name: "UPI", icon: <Wallet size={18} /> },
          { name: "Credit Card", icon: <CreditCard size={18} /> },
          { name: "Debit Card", icon: <CreditCard size={18} /> },
          { name: "COD", icon: <Truck size={18} /> },
        ].map((method) => (
          <button
            key={method.name}
            onClick={() =>
              setPaymentMethod(method.name)
            }
            className={`rounded-2xl p-4 border flex items-center justify-center gap-2 ${
              paymentMethod === method.name
                ? "bg-white text-black"
                : "bg-black text-white border-zinc-700"
            }`}
          >
            {method.icon}
            {method.name}
          </button>
        ))}

      </div>

      <button
        onClick={handlePayment}
        className="w-full mt-6 bg-white text-black py-4 rounded-2xl font-bold flex items-center justify-center gap-2"
      >
        Checkout
        <ArrowRight size={20} />
      </button>

    </div>
      </div>
  </div>
</div>
</div>
  );
}