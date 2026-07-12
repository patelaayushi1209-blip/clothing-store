import { products } from "@/data/produts";
import ProductDetails from "@/components/ProductDetails";
import Link from "next/link";
export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const product = products.find(
    (p) => p.id === Number(id)
  );

  if (!product) {
    return <h1>Product Not Found</h1>;
  }
  const relatedProducts = products.filter(
  (p) =>
    p.category.toLowerCase() ===
      product.category.toLowerCase() &&
    p.id !== product.id
);
  
  return (
    <div className="max-w-6xl mx-auto p-10">

      {/* Product Section */}
      <div className="grid md:grid-cols-2 gap-10">

        {/* Left Side Image */}
        <div className="flex justify-center">
          <img
            src={product.images}
            alt={product.name}
            className="w-full cover object-cover rounded-lg shadow-lg mt-0"
          />
        </div>

        {/* Right Side Details */}
        <fieldset className="border-2 border-gray-300 rounded-xl p-6 mt-0">

          <legend className="px-3 text-xl font-bold">
            Product Information
          </legend>

          <ProductDetails product={product} />

          {/* Product Details */}
          <div className="mt-10">
            <h2 className="text-2xl font-bold">
              PRODUCT DETAILS
            </h2>

            <p className="mt-4">
              {product.description}
            </p>
          </div>

          {/* Material & Care */}
          <div className="mt-10">
            <h2 className="text-2xl font-bold">
              Material & Care
            </h2>

            <p className="mt-3">
              Premium quality fabric
            </p>

            <p>
              Machine Wash
            </p>
          </div>

          {/* Specifications */}
          <div className="mt-10">

            <h2 className="text-2xl font-bold">
              Specifications
            </h2>

            <div className="grid md:grid-cols-2 gap-6 mt-4">

              <div>
                <p className="text-gray-400">
                  Category
                </p>
                <p>{product.category}</p>
              </div>

              <div>
                <p className="text-gray-400">
                  Fit
                </p>
                <p>Regular Fit</p>
              </div>

              <div>
                <p className="text-gray-400">
                  Neck
                </p>
                <p>Round Neck</p>
              </div>

              <div>
                <p className="text-gray-400">
                  Sleeve
                </p>
                <p>Half Sleeve</p>
              </div>

            </div>

          </div>

        </fieldset>

      </div>

      {/* Ratings */}
      <div className="mt-14">

        <h2 className="text-2xl font-bold">
          Ratings
        </h2>

        <p className="mt-3 text-xl">
          ⭐ 4.2 / 5
        </p>

      </div>

      {/* Similar Products */}
        <div className="mt-14">

  <h2 className="text-3xl font-bold mb-6">
    Similar Products
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

    {relatedProducts.map((item) => (
      <Link
        href={`/product/${item.id}`}
        key={item.id}
      >
        <div className="border rounded-lg p-4 hover:shadow-xl hover:scale-105 transition duration-300 cursor-pointer">

          <img
            src={item.images}
            alt={item.name}
            className="w-full h-60 object-cover rounded"
          />

          <h3 className="font-bold mt-3">
            {item.name}
          </h3>

          <p>₹{item.price}</p>

        </div>
      </Link>
    ))}

  </div>

</div>
    </div>
  );
}