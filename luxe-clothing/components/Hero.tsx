import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative h-[600px] md:h-[700px] flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=80')] bg-cover bg-center opacity-20"></div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="font-playfair text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          Timeless Elegance
        </h1>
        <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
          Discover our curated collection of premium clothing and accessories, designed for the modern individual who values quality and style.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/shop"
            className="px-8 py-3 bg-black text-white text-sm font-medium hover:bg-gray-800 transition-colors"
          >
            Shop Collection
          </Link>
          <Link
            href="/shop?category=Women"
            className="px-8 py-3 border-2 border-black text-black text-sm font-medium hover:bg-black hover:text-white transition-colors"
          >
            Women&apos;s
          </Link>
          <Link
            href="/shop?category=Men"
            className="px-8 py-3 border-2 border-black text-black text-sm font-medium hover:bg-black hover:text-white transition-colors"
          >
            Men&apos;s
          </Link>
        </div>
      </div>
    </section>
  );
}
