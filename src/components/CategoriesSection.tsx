"use client";

import Link from "next/link";

interface Category {
  id: string;
  name: string;
  slug: string;
  image?: string;
}

// Datos de ejemplo - reemplazar con datos reales
const categories: Category[] = [
  { id: "1", name: "Anillos", slug: "anillos" },
  { id: "2", name: "Collares", slug: "collares" },
  { id: "3", name: "Aretes", slug: "aretes" },
  { id: "4", name: "Pulseras", slug: "pulseras" },
];

export default function CategoriesSection() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-800 mb-4 tracking-tight">
            Explora Nuestras Colecciones
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Encuentra la pieza perfecta para cada ocasión
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/catalogo?categoria=${category.slug}`}
              className="group"
            >
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-amber-100 via-rose-100 to-amber-50 hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <h3 className="text-xl md:text-2xl font-light text-gray-800 group-hover:text-amber-600 transition-colors">
                      {category.name}
                    </h3>
                  </div>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

