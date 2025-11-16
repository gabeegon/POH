"use client";

import Image from "next/image";
import Link from "next/link";
import { FiInstagram, FiFacebook, FiYoutube } from "react-icons/fi";
import { FaTiktok } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Logo Section */}
          <div className="flex flex-col items-center md:items-start">
            <Link href="/" className="mb-6">
              <Image
                src="/logo.png"
                alt="Logo"
                width={140}
                height={50}
                className="h-auto w-auto brightness-0 invert"
              />
            </Link>
            <p className="text-sm text-gray-400 text-center md:text-left max-w-xs">
              Joyería artesanal de alta calidad. Cada pieza es una obra de arte única.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-white font-semibold mb-4 uppercase tracking-wide text-sm">
              Enlaces Rápidos
            </h3>
            <nav className="flex flex-col space-y-3">
              <Link
                href="/catalogo"
                className="text-gray-400 hover:text-amber-400 transition-colors duration-200 text-sm"
              >
                Catálogo
              </Link>
              <Link
                href="/about"
                className="text-gray-400 hover:text-amber-400 transition-colors duration-200 text-sm"
              >
                About Us
              </Link>
              <Link
                href="/contacto"
                className="text-gray-400 hover:text-amber-400 transition-colors duration-200 text-sm"
              >
                Contacto
              </Link>
              <Link
                href="/carrito"
                className="text-gray-400 hover:text-amber-400 transition-colors duration-200 text-sm"
              >
                Carrito
              </Link>
            </nav>
          </div>

          {/* Social Media */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-white font-semibold mb-4 uppercase tracking-wide text-sm">
              Síguenos
            </h3>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-amber-600 flex items-center justify-center transition-colors duration-200"
                aria-label="Instagram"
              >
                <FiInstagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-amber-600 flex items-center justify-center transition-colors duration-200"
                aria-label="Facebook"
              >
                <FiFacebook className="w-5 h-5" />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-amber-600 flex items-center justify-center transition-colors duration-200"
                aria-label="TikTok"
              >
                <FaTiktok className="w-5 h-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-amber-600 flex items-center justify-center transition-colors duration-200"
                aria-label="YouTube"
              >
                <FiYoutube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

