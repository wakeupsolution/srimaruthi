"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Images,
} from "lucide-react";

const galleryImages = [
 "/gallery/gallery (1).webp",
  "/gallery/gallery (2).webp",
  "/gallery/gallery (3).webp",
  "/gallery/gallery (4).webp",
  "/gallery/gallery (5).webp",
  "/gallery/gallery (6).webp",
  "/gallery/gallery (7).webp",

];

const borderColors = [
  "#8B1E2D",
  "#D6A62E",
  "#8B1E2D",
  "#D6A62E",
];
export const metadata = {
  title: "Gallery | Sri Maruthi Traders",
  description: "Explore our company gallery.",
  alternates: {
    canonical: "https://srimaruthitraders.com/gallery",
  },
};


export default function GalleryPage() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const closeLightbox = () => {
    setSelectedIndex(null);
  };

  const showPrevious = () => {
    setSelectedIndex((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1
    );
  };

  const showNext = () => {
    setSelectedIndex((prev) =>
      prev === galleryImages.length - 1 ? 0 : prev + 1
    );
  };

  // Keyboard navigation
  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrevious();
      if (e.key === "ArrowRight") showNext();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedIndex]);

  return (
    <main className="overflow-hidden bg-white">

      {/* ================= HERO SECTION ================= */}

   <section
  className="relative flex min-h-[500px] w-full items-center overflow-hidden bg-[#1B1C1E] bg-cover bg-center bg-no-repeat py-16 sm:py-20"
  style={{
    backgroundImage: "url('/alterimage.webp')",
    backgroundPosition: "center",
  }}
>

  {/* Dark Shadow Overlay */}
  <div className="absolute inset-0 bg-gradient-to-r from-[#1B1C1E]/95 via-[#1B1C1E]/75 to-[#1B1C1E]/20" />

  {/* Additional Bottom Shadow */}
  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10" />

  {/* Bottom Brand Line */}
  <div className="absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-[#8B1E2D] via-[#D6A62E] to-[#8B1E2D]" />

  {/* Content */}
  <div className="container-custom relative z-10">

    <div className="max-w-3xl">

      {/* Label */}
      <div className="mb-5 flex items-center gap-3">
        <span className="h-[2px] w-12 bg-[#D6A62E]" />

        <span className="text-xs font-extrabold uppercase tracking-[3px] text-[#D6A62E]">
          Sri Maruthi Traders & Manufacturers
        </span>
      </div>

      {/* Heading */}
      <h1 className="!mb-0 !text-white text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
        Our Gallery
      </h1>

      {/* Description */}
      <p className="mt-5 max-w-2xl text-base leading-8 !text-white/80 sm:text-lg">
        Explore our gallery showcasing industrial safety products,
        manufacturing activities, product quality and our commitment
        to providing reliable workplace safety solutions.
      </p>

      {/* Gallery Highlights */}
    <div className="mt-8 grid grid-cols-2 gap-4 text-sm text-white/80 md:grid-cols-3">

        {[
          "Our Products",
          "Manufacturing",
          "Quality & Excellence",
        ].map((item) => (
          <span
            key={item}
            className="rounded-full border border-white/20 bg-black/20 px-4 py-2 backdrop-blur-sm transition-all duration-300 hover:border-[#D6A62E] hover:bg-[#8B1E2D]/40"
          >
            {item}
          </span>
        ))}

      </div>

    </div>

  </div>

</section>
      {/* ================= GALLERY SECTION ================= */}

      <section className="relative bg-white px-5 py-16 md:px-8 md:py-24">

        {/* Light Background Decoration */}
        <div className="pointer-events-none absolute right-0 top-20 h-72 w-72 rounded-full bg-[#D6A62E]/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">

          {/* Section Heading */}
          <div className="mb-12 text-center">

            <div className="mb-4 flex items-center justify-center gap-3">

              <span className="h-[2px] w-10 bg-[#D6A62E]" />

              <span className="text-xs font-bold uppercase tracking-[3px] text-[#8B1E2D]">
                Visual Showcase
              </span>

              <span className="h-[2px] w-10 bg-[#D6A62E]" />

            </div>

            <h2 className="text-3xl font-extrabold text-[#252525] md:text-4xl">
              Our Products &{" "}
              <span className="text-[#8B1E2D]">
                Activities
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-500 md:text-base">
              A closer look at our industrial safety products,
              manufacturing and quality commitment.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#8B1E2D]/5 px-5 py-2 text-sm font-semibold text-[#8B1E2D]">
              <Images size={17} />
              {galleryImages.length} Gallery Images
            </div>

          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 gap-4 sm:gap-5 md:gap-6 lg:grid-cols-4">

            {galleryImages.map((image, index) => (

              <button
                key={image}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View gallery image ${index + 1}`}
                className="group relative aspect-square overflow-hidden rounded-xl bg-white p-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                style={{
                  border: `2px solid ${borderColors[index % borderColors.length]}`,
                  animation: "fadeUp 0.6s ease-out both",
                  animationDelay: `${index * 60}ms`,
                }}
              >

                <div className="relative h-full w-full overflow-hidden rounded-lg bg-gray-50">

                  <Image
                    src={image}
                    alt={`Sri Maruthi Traders gallery image ${index + 1}`}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />

                </div>

              </button>

            ))}

          </div>

        </div>
      </section>

      {/* ================= CONTACT CTA ================= */}

      <section className="relative overflow-hidden bg-[#F8F6F2] px-5 py-16 md:px-8">

        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#D6A62E]/10 blur-3xl" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">

          <div>

            <span className="text-xs font-bold uppercase tracking-[3px] text-[#8B1E2D]">
              Sri Maruthi Traders & Manufacturers
            </span>

            <h2 className="mt-3 text-2xl font-extrabold text-[#252525] md:text-4xl">
              Looking for Industrial Safety Products?
            </h2>

            <p className="mt-3 text-sm text-gray-500 md:text-base">
              Contact us for product details and business enquiries.
            </p>

          </div>

          <a
            href="/contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#8B1E2D] px-8 py-4 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#651321] hover:shadow-xl"
          >
            Contact Us
            <ChevronRight size={19} />
          </a>

        </div>

      </section>

      {/* ================= LIGHTBOX ================= */}

      {selectedIndex !== null && (

        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm"
          onClick={closeLightbox}
        >

          {/* Close Button */}
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close lightbox"
            className="absolute right-5 top-5 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#8B1E2D] shadow-lg transition-all duration-300 hover:rotate-90 hover:bg-[#D6A62E]"
          >
            <X size={24} />
          </button>

          {/* Previous Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrevious();
            }}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 z-50 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition-all duration-300 hover:bg-[#8B1E2D] md:left-8 md:h-14 md:w-14"
          >
            <ChevronLeft size={30} />
          </button>

          {/* Main Image */}
          <div
            className="relative h-[75vh] w-full max-w-5xl animate-[fadeUp_0.3s_ease-out]"
            onClick={(e) => e.stopPropagation()}
          >

            <Image
              src={galleryImages[selectedIndex]}
              alt={`Gallery image ${selectedIndex + 1}`}
              fill
              priority
              sizes="100vw"
              className="object-contain"
            />

          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            aria-label="Next image"
            className="absolute right-3 top-1/2 z-50 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition-all duration-300 hover:bg-[#8B1E2D] md:right-8 md:h-14 md:w-14"
          >
            <ChevronRight size={30} />
          </button>

          {/* Image Counter */}
          <div className="absolute bottom-5 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold text-white backdrop-blur-md">
            {selectedIndex + 1} / {galleryImages.length}
          </div>

        </div>

      )}

      {/* ================= ANIMATIONS ================= */}

      <style jsx global>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(25px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

    </main>
  );
}