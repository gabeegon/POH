"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiShoppingCart, FiMenu, FiX } from "react-icons/fi";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Left - Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <Image
                src="/logo.png"
                alt="Logo"
                width={120}
                height={40}
                className="h-auto w-auto"
                priority
              />
            </Link>
          </div>

          {/* Center - Navigation Desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/catalogo"
              className="text-gray-700 hover:text-amber-600 transition-colors duration-200 font-medium text-sm uppercase tracking-wide"
            >
              Catálogo
            </Link>
            <Link
              href="/about"
              className="text-gray-700 hover:text-amber-600 transition-colors duration-200 font-medium text-sm uppercase tracking-wide"
            >
              About Us
            </Link>
            <Link
              href="/contacto"
              className="text-gray-700 hover:text-amber-600 transition-colors duration-200 font-medium text-sm uppercase tracking-wide"
            >
              Contacto
            </Link>
          </nav>

          {/* Right - Cart and Mobile Menu */}
          <div className="flex items-center gap-4">
            <Link
              href="/carrito"
              className="relative flex items-center justify-center w-10 h-10 rounded-full bg-gray-50 hover:bg-amber-50 transition-colors duration-200 group"
              aria-label="Carrito de compras"
            >
              <FiShoppingCart className="w-5 h-5 text-gray-700 group-hover:text-amber-600 transition-colors" />
              <span className="absolute -top-1 -right-1 flex items-center justify-center w-5 h-5 bg-amber-600 text-white text-xs font-semibold rounded-full">
                0
              </span>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-gray-50 hover:bg-amber-50 transition-colors duration-200"
              aria-label="Menú"
            >
              {isMenuOpen ? (
                <FiX className="w-5 h-5 text-gray-700" />
              ) : (
                <FiMenu className="w-5 h-5 text-gray-700" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col space-y-4">
              <Link
                href="/catalogo"
                onClick={() => setIsMenuOpen(false)}
                className="text-gray-700 hover:text-amber-600 transition-colors duration-200 font-medium text-sm uppercase tracking-wide py-2"
              >
                Catálogo
              </Link>
              <Link
                href="/about"
                onClick={() => setIsMenuOpen(false)}
                className="text-gray-700 hover:text-amber-600 transition-colors duration-200 font-medium text-sm uppercase tracking-wide py-2"
              >
                About Us
              </Link>
              <Link
                href="/contacto"
                onClick={() => setIsMenuOpen(false)}
                className="text-gray-700 hover:text-amber-600 transition-colors duration-200 font-medium text-sm uppercase tracking-wide py-2"
              >
                Contacto
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

