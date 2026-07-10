"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { Search, ShoppingBag,Heart } from "lucide-react";

export default function Navbar() {
    const { cartItems } = useCart();

const cartCount = cartItems.reduce(
  (total: number, item: any) =>
    total + item.quantity,
  0
);
  return (
    <header className="sticky top-0 z-50 bg-black/95 backdrop-blur-md border-b border-gray-100">

      <div className="max-w-7xl mx-auto px-6">

        <div className="h-24 flex items-center justify-between">

          {/* Logo */}
          <Link href="/">
                <div className="inline-block mb-1">
            <span className="bg-[#D4AF37] text-black px-5 text-5xl font-black tracking-[8px]">
             STYLEHUB
            </span>
</div>
          </Link>

          {/* Menu */}
          <nav className="hidden lg:flex items-center gap-10 text-sm font-semibold uppercase tracking-[2px]">

            <Link
              href="#hero"
              className="text-white hover:text-[#D4AF37] transition duration-300"
            >
              Home
            </Link>

                <Link
            href="/men"
            className="text-white hover:text-[#D4AF37] transition duration-300"
            >
            Men
            </Link>

            <Link
            href="/women"
            className="text-white hover:text-[#D4AF37] transition duration-300"
            >
            Women
            </Link>

            <Link
              href="/collection"
              className="text-white hover:text-[#D4AF37] transition duration-300"
            >
              Collection
            </Link>

            <Link
              href="#contact"
              className="text-white hover:text-[#D4AF37] transition duration-300"
            >
              Contact
            </Link>

          </nav>

          {/* Icons */}
          <div className="flex items-center gap-6">

        <Link href="/search">
            <Search className="w-6 h-6 text-white hover:text-[#D4AF37] transition duration-300 cursor-pointer" />
        </Link>

            <Link href="/cart">
              <div className="relative">

                <ShoppingBag className="w-6 h-6 text-white hover:text-[#D4AF37] transition duration-300" />

                <span className="absolute -top-2 -right-2 bg-[#D4AF37] text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
                </span>

              </div>
            </Link>
            <Link href="/wishlist">
            <Heart size={24} />
            </Link>
          </div>

        </div>

      </div>

    </header>
  );
}