"use client";

import Link from "next/link";
import { useCart } from "@/lib/CartContext";
import { useState } from "react";

export default function Header() {
  const { cartCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="font-playfair text-2xl font-bold tracking-wider">
            LUXE
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-sm font-medium text-gray-700 hover:text-black transition-colors"
            >
              Home
            </Link>
            <Link
              href="/shop"
              className="text-sm font-medium text-gray-700 hover:text-black transition-colors"
            >
              Shop
            </Link>
            <Link
              href="/shop?category=Men"
              className="text-sm font-medium text-gray-700 hover:text-black transition-colors"
            >
              Men
            </Link>
            <Link
              href="/shop?category=Women"
              className="text-sm font-medium text-gray-700 hover:text-black transition-colors"
            >
              Women
            </Link>
            <Link
              href="/shop?category=Accessories"
              className="text-sm font-medium text-gray-700 hover:text-black transition-colors"
            >
              Accessories
            </Link>
          </div>

          {/* Cart & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <Link
              href="/cart"
              className="relative text-sm font-medium text-gray-700 hover:text-black transition-colors"
            >
              Cart
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-black text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Mobile menu button */}
            <button
              className="md:hidden text-gray-700"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className="text-sm font-medium">Menu</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-3 border-t border-gray-200">
            <Link
              href="/"
              className="block text-sm font-medium text-gray-700 hover:text-black transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/shop"
              className="block text-sm font-medium text-gray-700 hover:text-black transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Shop
            </Link>
            <Link
              href="/shop?category=Men"
              className="block text-sm font-medium text-gray-700 hover:text-black transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Men
            </Link>
            <Link
              href="/shop?category=Women"
              className="block text-sm font-medium text-gray-700 hover:text-black transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Women
            </Link>
            <Link
              href="/shop?category=Accessories"
              className="block text-sm font-medium text-gray-700 hover:text-black transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Accessories
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
