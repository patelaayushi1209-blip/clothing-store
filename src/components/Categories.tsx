import Link from "next/link";

export default function Categories() {
  const categories = [
    { 
      name: "MEN COLLECTION",
      image: "/images/men-banner.jpg",
      link: "/men",
      subtitle: "Premium Fashion For Men",
    },
    {
      name: "WOMEN COLLECTION",
      image: "/images/women-banner.jpg",
      link: "/women",
      subtitle: "Luxury Fashion For Women",
    },
  ];

  return (
    <section 
    id="categories"
    className="bg-black py-10">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <p className="uppercase tracking-[6px] text-[#D4AF37] font-semibold">
            Shop By Collection
          </p>

          <h2 className="text-5xl font-black mt-4">
            Explore Our Categories
          </h2>

        </div>

        <div className="grid md:grid-cols-2 gap-10">

          {categories.map((item) => (
            <Link
              href={item.link}
              key={item.name}
            >
              <div className="relative h-[650px] rounded-3xl overflow-hidden group cursor-pointer shadow-xl">

                <img
                  src={item.image}
                  alt={item.name}
                   className="h-[700px] w-full object-cover hover:scale-110 duration-500"
                />

                <div className="absolute inset-0 bg-black/40" />

                <div className="absolute bottom-10 left-10 text-white">

                  <p className="uppercase tracking-[4px] text-[#D4AF37]">
                    {item.subtitle}
                  </p>

                  <h2 className="text-5xl font-black mt-4">
                    {item.name}
                  </h2>

                  <button className="mt-6 bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-[#D4AF37] transition">
                    Shop Now
                  </button>

                </div>

              </div>
            </Link>
          ))}

        </div>

      </div>

    </section>
  );
}