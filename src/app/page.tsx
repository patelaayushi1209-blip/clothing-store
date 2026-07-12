import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import { products } from "@/data/produts";
import Features from "@/components/Features";
import Link from "next/link";
export default function Home() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Men & Women Collections */}
      <Categories />

      {/* New Arrivals */}
      <section
        id="new-arrivals"
        className="max-w-7xl mx-auto px-6 py-20"
        >

        <div className="text-center mb-14">

          <p className="uppercase tracking-[6px] text-[#D4AF37] font-semibold">
            New Collection
          </p>

          <h2 className="text-5xl font-black mt-4">
            New Arrivals
          </h2>
          
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {products.slice(0, 8).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

      </section>

      {/* Trending Banner */}
      <section className="bg-black text-white py-24 my-20">

        <div className="max-w-7xl mx-auto px-6 text-center">

          <p className="uppercase tracking-[6px] text-[#D4AF37]">
            Trending Collection
          </p>

          <h2 className="text-6xl font-black mt-6">
            Summer 2026
          </h2>

          <p className="text-gray-300 mt-6 max-w-2xl mx-auto">
            Discover premium fashion crafted
            for modern Men & Women.
          </p>

          <Link
            href="/collection"
            className="inline-block mt-10 bg-[#D4AF37] text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition duration-300"
            >
            Explore Collection
            </Link>

        </div>

      </section>

      {/* Best Sellers */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="text-center mb-14">

          <p className="uppercase tracking-[6px] text-[#D4AF37] font-semibold">
            Best Sellers
          </p>

          <h2 className="text-5xl font-black mt-4">
            Trending Products
          </h2>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {products.slice(13, 21).map((product) => (
            <ProductCard
              key={`best-${product.id}`}
              product={product}
            />
          ))}

        </div>

      </section>
          <Features />
      <Footer />
    </>
  );
}