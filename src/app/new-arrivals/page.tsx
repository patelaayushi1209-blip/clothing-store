import ProductCard from "@/components/ProductCard";
import { products } from "@/data/produts";

export default function NewArrivalsPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20">

      <h1 className="text-5xl font-black mb-4">
        New Arrivals
      </h1>

      <p className="text-gray-500 mb-12">
        Discover our latest fashion collection.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">

        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}

      </div>

    </div>
  );
}