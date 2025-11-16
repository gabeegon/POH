"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

interface HeroImage {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
}

const heroImages: HeroImage[] = [
  {
    src: "/hero-1.jpg",
    alt: "Colección de joyería elegante",
    title: "Elegancia Atemporal",
    subtitle: "Descubre nuestra exclusiva colección de joyas artesanales",
  },
  {
    src: "/hero-2.jpg",
    alt: "Anillos de compromiso",
    title: "Momentos Inolvidables",
    subtitle: "Cada pieza cuenta una historia única",
  },
  {
    src: "/hero-3.jpg",
    alt: "Collares y pulseras",
    title: "Arte en Cada Detalle",
    subtitle: "Diseños únicos que reflejan tu personalidad",
  },
];

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % heroImages.length);
  };

  return (
    <section className="relative w-full h-[600px] md:h-[700px] lg:h-[800px] overflow-hidden rounded-b-3xl">
      {/* Carousel Container */}
      <div className="relative w-full h-full">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="relative w-full h-full bg-gradient-to-br from-amber-50 via-white to-rose-50">
              {/* Placeholder para imagen - reemplaza con tus imágenes reales */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center px-4">
                  <h2 className="text-4xl md:text-6xl lg:text-7xl font-light text-gray-800 mb-4 tracking-tight">
                    {image.title}
                  </h2>
                  <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
                    {image.subtitle}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/80 hover:bg-white shadow-lg transition-all duration-200 backdrop-blur-sm"
        aria-label="Imagen anterior"
      >
        <svg
          className="w-6 h-6 text-gray-700"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>

      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/80 hover:bg-white shadow-lg transition-all duration-200 backdrop-blur-sm"
        aria-label="Siguiente imagen"
      >
        <svg
          className="w-6 h-6 text-gray-700"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex space-x-2">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? "w-8 bg-amber-600"
                : "w-2 bg-white/60 hover:bg-white/80"
            }`}
            aria-label={`Ir a slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

