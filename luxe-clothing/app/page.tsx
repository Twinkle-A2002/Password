import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";
import Link from "next/link";

export default function Home() {
  const featuredProducts = products.filter((p) => p.featured);

  return (
    <>
      <Header />
      <main>
        <Hero />

        {/* Featured Products */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-4">
              Featured Collection
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Handpicked pieces that embody our commitment to quality, craftsmanship, and timeless style.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/shop"
              className="inline-block px-8 py-3 border-2 border-black text-black text-sm font-medium hover:bg-black hover:text-white transition-colors"
            >
              View All Products
            </Link>
          </div>
        </section>

        {/* Categories */}
        <section className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-4">
                Shop by Category
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Link
                href="/shop?category=Women"
                className="group relative h-96 overflow-hidden bg-gray-200"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80')",
                  }}
                ></div>
                <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="font-playfair text-4xl font-bold text-white">
                    Women
                  </h3>
                </div>
              </Link>

              <Link
                href="/shop?category=Men"
                className="group relative h-96 overflow-hidden bg-gray-200"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800&q=80')",
                  }}
                ></div>
                <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="font-playfair text-4xl font-bold text-white">
                    Men
                  </h3>
                </div>
              </Link>

              <Link
                href="/shop?category=Accessories"
                className="group relative h-96 overflow-hidden bg-gray-200"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=800&q=80')",
                  }}
                ></div>
                <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="font-playfair text-4xl font-bold text-white">
                    Accessories
                  </h3>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Brand Story */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-6">
              The LUXE Philosophy
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              At LUXE, we believe that true style is timeless. Our carefully curated collections blend classic elegance with contemporary design, creating pieces that transcend fleeting trends.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Each item is selected for its exceptional quality, craftsmanship, and ability to elevate your wardrobe. We&apos;re committed to sustainable practices and ethical sourcing, ensuring that luxury and responsibility go hand in hand.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
