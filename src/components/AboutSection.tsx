"use client";

import Link from "next/link";

export default function AboutSection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-800 mb-6 tracking-tight">
            Arte y Tradición en Cada Pieza
          </h2>
          <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
            Con más de una década de experiencia, creamos joyería artesanal que combina
            técnicas tradicionales con diseños contemporáneos. Cada pieza es cuidadosamente
            elaborada por nuestros maestros joyeros, garantizando calidad excepcional y
            durabilidad.
          </p>
          <p className="text-lg text-gray-600 mb-10 leading-relaxed">
            Nuestro compromiso es ofrecerte piezas únicas que reflejen tu personalidad y
            acompañen tus momentos más especiales.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center px-8 py-3 rounded-full bg-gray-900 text-white hover:bg-amber-600 transition-colors duration-200 font-medium text-sm uppercase tracking-wide"
          >
            Conoce Nuestra Historia
          </Link>
        </div>
      </div>
    </section>
  );
}

