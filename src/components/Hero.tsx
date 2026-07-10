export default function Hero() {
  return (
    <section
      id="hero"
      className="h-screen bg-cover bg-center flex items-center"
      style={{
        backgroundImage:
          "url('/images/bg_img(1).jpg')",
      }}
    >
      <div className="ml-20">
        <div className="inline-block relative mb-8">

  <div className="absolute top-2 left-2 bg-black w-full h-full"></div>

  <div className="relative bg-white px-8 py-4">
    <h2 className="text-black text-2xl md:text-4xl font-black italic uppercase">
      Fashion For Everyone
    </h2>
  </div>

</div>
      <h1
    className="
text-[#FFF8E7]
text-6xl
font-black
leading-tight
drop-shadow-[0_4px_25px_rgba(0,0,0,0.8)]
">
  Discovery the
  <br />
  latest trends
</h1>
      

  <a
  href="#categories"
  className="inline-block mt-8 bg-black text-[#D4AF37] px-10 py-4 rounded-full font-bold text-lg hover:scale-105 transition duration-300 shadow-lg"
>
  Shop Now →
</a>
      </div>
    </section>
  );
}