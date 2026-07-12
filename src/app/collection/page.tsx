import ProductCard from "@/components/ProductCard";
import { products } from "@/data/produts";

export default function CollectionPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20">

      <h1 className="text-5xl font-black mb-4">
        Collection
      </h1>

      <p className="text-white-5xl mb-12 text-12xl">
        Explore our complete fashion collection.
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