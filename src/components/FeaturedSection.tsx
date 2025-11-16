"use client";

import Image from "next/image";
import Link from "next/link";

interface FeaturedProduct {
  id: string;
  name: string;
  price: number;
  comparePrice?: number;
  image: string;
  slug: string;
}

// Datos de ejemplo - reemplazar con datos reales de la base de datos
const featuredProducts: FeaturedProduct[] = [
  {
    id: "1",
    name: "Anillo de Diamante Solitario",
    price: 2500,
    comparePrice: 3000,
    image: "/product-1.jpg",
    slug: "anillo-diamante-solitario",
  },
  {
    id: "2",
    name: "Collar de Perlas Clásico",
    price: 850,
    image: "/product-2.jpg",
    slug: "collar-perlas-clasico",
  },
  {
    id: "3",
    name: "Pulsera de Oro 18k",
    price: 1800,
    comparePrice: 2200,
    image: "/product-3.jpg",
    slug: "pulsera-oro-18k",
  },
  {
    id: "4",
    name: "Aretes de Esmeralda",
    price: 1200,
    image: "/product-4.jpg",
    slug: "aretes-esmeralda",
  },
];

export default function FeaturedSection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-800 mb-4 tracking-tight">
            Productos Destacados
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Piezas seleccionadas que destacan por su elegancia y calidad excepcional
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {featuredProducts.map((product) => (
            <Link
              key={product.id}
              href={`/producto/${product.slug}`}
              className="group"
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
                {/* Product Image */}
                <div className="relative aspect-square bg-gradient-to-br from-amber-50 to-rose-50 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-amber-200 to-rose-200 opacity-50"></div>
                      <p className="text-sm text-gray-500">Imagen del producto</p>
                    </div>
                  </div>
                  {/* Badge de descuento */}
                  {product.comparePrice && (
                    <div className="absolute top-4 right-4 bg-amber-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      -{Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)}%
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <h3 className="text-lg font-medium text-gray-800 mb-2 group-hover:text-amber-600 transition-colors line-clamp-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-light text-gray-900">
                      ${product.price.toLocaleString()}
                    </span>
                    {product.comparePrice && (
                      <span className="text-sm text-gray-400 line-through">
                        ${product.comparePrice.toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link
            href="/catalogo"
            className="inline-flex items-center px-8 py-3 rounded-full bg-gray-900 text-white hover:bg-amber-600 transition-colors duration-200 font-medium text-sm uppercase tracking-wide"
          >
            Ver Todo el Catálogo
          </Link>
        </div>
      </div>
    </section>
  );
}

