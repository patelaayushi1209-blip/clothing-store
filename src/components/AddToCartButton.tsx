"use client";

import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import toast from "react-hot-toast";
export default function AddToCartButton({
  product,
}: {
  product: any;
}) {
  const router = useRouter();
  const { addToCart } = useCart();

  const handleClick = () => {
    addToCart(product);
    toast.success("Added to Cart 🛒");
    router.push("/cart");
  };

  return (
    <button
      onClick={handleClick}
      className="bg-pink-500 text-white px-6 py-3 mt-6 rounded"
    >
      Add To Cart
    </button>
  );
}