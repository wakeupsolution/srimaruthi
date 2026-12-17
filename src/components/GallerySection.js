import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Images } from "lucide-react";

const galleryImages = [
 "/gallery/gallery (1).jpeg",
  "/gallery/gallery (2).jpeg",
  "/gallery/gallery (3).jpeg",
  "/gallery/gallery (4).jpeg",
  "/gallery/gallery (5).jpeg",
  "/gallery/gallery (6).jpeg",
  "/gallery/gallery (7).jpeg",
  "/gallery/gallery (8).jpeg",
  "/gallery/gallery (9).jpeg",
  "/gallery/gallery (10).jpeg",
  "/gallery/gallery (11).jpeg",
];

export default function GallerySection() {
  const images = [...galleryImages, ...galleryImages];

  return (
    <section className="relative overflow-hidden bg-[#F8F7F4] py-20 md:py-28">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-[#D6A62E]/10 blur-3xl" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-[#8B1E2D]/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">

        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">

          <div className="max-w-2xl">

            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-12 bg-[#D6A62E]" />

              <span className="text-xs font-extrabold uppercase tracking-[3px] text-[#8B1E2D]">
                Explore Our Gallery
              </span>
            </div>

            <h2 className="text-3xl font-extrabold leading-tight text-[#252525] sm:text-4xl lg:text-5xl">
              A Glimpse Into
              <span className="block text-[#8B1E2D]">
                Our Work & Products
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-8 text-gray-600 sm:text-base">
              Discover our products, manufacturing activities and
              commitment to quality through our gallery.
            </p>

          </div>

          <Link
            href="/gallery"
            className="group inline-flex w-fit items-center gap-3 rounded-md bg-[#8B1E2D] px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#651321]"
          >
            View All Gallery

            <ArrowUpRight
              size={19}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>

        </div>

        {/* Gallery Carousel */}
        <div className="relative">

          {/* Side Fade */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#F8F7F4] to-transparent sm:w-24" />

          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#F8F7F4] to-transparent sm:w-24" />

          <div className="overflow-hidden py-5">

            <div className="gallery-marquee flex w-max">

              {images.map((image, index) => (

                <Link
                  href="/gallery"
                  key={`${image}-${index}`}
                  className={`group relative mx-3 block h-56 w-64 shrink-0 overflow-hidden rounded-xl border-2 bg-white shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-xl sm:mx-4 sm:h-72 sm:w-80 ${
                    index % 2 === 0
                      ? "border-[#8B1E2D]/70"
                      : "border-[#D6A62E]/80"
                  }`}
                >

                  <Image
                    src={image}
                    alt={`Sri Maruthi Traders gallery image ${(index % galleryImages.length) + 1}`}
                    fill
                    sizes="320px"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Image Number */}
                  <div className="absolute bottom-3 left-3 rounded-md bg-[#1B1C1E]/80 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-sm">
                    {String((index % galleryImages.length) + 1).padStart(2, "0")}
                  </div>

                  {/* Hover Icon */}
                  <div className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#D6A62E] text-[#651321] opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <ArrowUpRight size={20} />
                  </div>

                </Link>

              ))}

            </div>

          </div>

        </div>

        {/* Bottom Information */}
        <div className="mt-8 flex flex-col items-center justify-between gap-5 border-t border-gray-200 pt-8 sm:flex-row">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#8B1E2D]/10 text-[#8B1E2D]">
              <Images size={23} />
            </div>

            <div>
              <h3 className="text-sm font-extrabold text-[#252525]">
                Quality in Every Detail
              </h3>

              <p className="mt-1 text-xs text-gray-500">
                Explore our products and manufacturing journey.
              </p>
            </div>

          </div>

          <span className="text-xs font-bold uppercase tracking-[2px] text-[#8B1E2D]">
            Sri Maruthi Traders & Manufacturers
          </span>

        </div>

      </div>

      {/* Brand Line */}
      <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#8B1E2D] via-[#D6A62E] to-[#8B1E2D]" />

    </section>
  );
}