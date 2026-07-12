"use client";

import ProductCard from "@/components/ProductCard";
import { products } from "@/data/produts";
import { useState } from "react";

export default function MenPage() {

  const menProducts = products.filter(
    (product) =>
      product.category.toLowerCase() === "men"
  );

  const [sortBy, setSortBy] = useState("");

  const sortedProducts = [...menProducts];

  if (sortBy === "lowToHigh") {
    sortedProducts.sort(
      (a, b) => a.price - b.price
    );
  }

  if (sortBy === "highToLow") {
    sortedProducts.sort(
      (a, b) => b.price - a.price
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">

      <h1 className="text-5xl font-black mb-12">
        Men Collection
      </h1>

      <div className="flex justify-end mb-8">

        <select
          value={sortBy}
          onChange={(e) =>
            setSortBy(e.target.value)
          }
          className="
            border
            px-4
            py-2
            rounded-lg
            shadow-sm
            cursor-pointer
          "
        >
          <option value="">
            Sort By
          </option>

          <option value="lowToHigh">
            Price Low → High
          </option>

          <option value="highToLow">
            Price High → Low
          </option>

        </select>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">

        {sortedProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}

      </div>

    </div>
  );
}