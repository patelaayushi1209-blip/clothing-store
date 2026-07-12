"use client";

import Link from "next/link";
import { Heart, Trash2 } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import toast from "react-hot-toast";
export default function WishlistPage() {
  const { wishlist, removeFromWishlist } =
    useWishlist();

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">

      <div className="text-center mb-12">
        <Heart
          size={40}
          className="mx-auto text-pink-500 fill-pink-500 mb-2"
        />

        <h1 className="text-5xl font-black">
          My Wishlist
        </h1>

        <p className="text-gray-500 mt-3 text-lg">
          Save your favorite styles and shop them anytime.
        </p>
      </div>

      {wishlist.length === 0 ? (
        <div className="text-center border rounded-3xl p-16 shadow-sm">

          <Heart
            size={80}
            className="mx-auto text-gray-300"
          />

          <h2 className="text-3xl font-bold mt-6">
            Your Wishlist is Empty
          </h2>

          <p className="text-gray-500 mt-4 max-w-md mx-auto">
            Looks like you haven't added any favorite products yet.
            Start exploring and save the styles you love ❤️
          </p>

          <Link
            href="/"
            className="
              inline-flex items-center gap-2
              mt-8
              bg-green-600
              hover:bg-green-700
              text-white
              font-semibold
              px-8 py-3
              rounded-full
              shadow-lg
              hover:shadow-xl
              hover:scale-105
              transition-all duration-300
            "
          >
            🛍️ Continue Shopping
          </Link>

        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">

          {wishlist.map((item: any) => (
            <Link
              href={`/product/${item.id}`}
              key={item.id}
            >
              <div
                className="
                  border rounded-2xl overflow-hidden
                  shadow-md hover:shadow-2xl
                  hover:-translate-y-2
                  transition duration-300
                  cursor-pointer
                "
              >
                <img
                  src={item.images}
                  alt={item.name}
                  className="w-full h-72 object-cover"
                />

                <div className="p-5">

                  <h2 className="font-bold text-lg">
                    {item.name}
                  </h2>

                  <p className="text-pink-500 font-bold text-xl mt-2">
                    ₹{item.price}
                  </p>

                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      removeFromWishlist(item.id);
                      toast.success("Removed from Wishlist");
                    }}
                    className="
                      w-full mt-4
                      flex items-center justify-center gap-2
                      bg-red-500 text-white
                      py-2 rounded-xl
                      hover:bg-red-600
                      transition
                    "
                  >
                    <Trash2 size={18} />
                    Remove
                  </button>

                </div>
              </div>
            </Link>
          ))}

        </div>
      )}

    </div>
  );
}