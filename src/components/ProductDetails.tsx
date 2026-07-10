"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import AddToCartButton from "./AddToCartButton";
import { Heart } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
export default function ProductDetails({
  product,
}: {
  product: any;
}) {

  const [selectedSize, setSelectedSize] = useState("M");
  const {
  wishlist,
  addToWishlist,
  removeFromWishlist,
} = useWishlist();

const isWishlisted = wishlist.some(
  (item: any) => item.id === product.id
);

const handleWishlist = () => {
  if (isWishlisted) {
    removeFromWishlist(product.id);
    toast.success("Removed from Wishlist 💔");
  } else {
    addToWishlist(product);
    toast.success("Added to Wishlist ❤️");
  }
};

  return (
    <>
      <div className="flex justify-between items-center">
  <h1 className="text-4xl font-bold">
    {product.name}
  </h1>

  <button
    onClick={handleWishlist}
    className="border rounded-full p-2 hover:scale-110 transition"
  >
    <Heart
      size={28}
      className={
        isWishlisted
          ? "fill-red-500 text-red-500"
          : "text-gray-500"
      }
    />
  </button>
</div>

      <p className="text-3xl text-pink-500 mt-4">
        ₹{product.price}
      </p>

      <p className="mt-4 text-gray-400">
        {product.description}
      </p>

      <div className="mt-6">
        <h3 className="font-bold">
          Select Size
        </h3>

        <div className="flex gap-3 mt-3">

          <button
            onClick={() => setSelectedSize("S")}
            className={`border px-4 py-2 rounded-full ${
              selectedSize === "S"
                ? "bg-pink-500 text-white"
                : ""
            }`}
          >
            S
          </button>

          <button
            onClick={() => setSelectedSize("M")}
            className={`border px-4 py-2 rounded-full ${
              selectedSize === "M"
                ? "bg-pink-500 text-white"
                : ""
            }`}
          >
            M
          </button>

          <button
            onClick={() => setSelectedSize("L")}
            className={`border px-4 py-2 rounded-full ${
              selectedSize === "L"
                ? "bg-pink-500 text-white"
                : ""
            }`}
          >
            L
          </button>

          <button
            onClick={() => setSelectedSize("XL")}
            className={`border px-4 py-2 rounded-full ${
              selectedSize === "XL"
                ? "bg-pink-500 text-white"
                : ""
            }`}
          >
            XL
          </button>

        </div>
      </div>

      <AddToCartButton
        product={{
          ...product,
          size: selectedSize,
        }}
      />
    </>
  );
}