
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";

import productsData from "@/data/products.json";

export default function ProductsSection() {
  const categories = productsData.categories || [];

  // 15 Categories to display on homepage
  const selectedCategoryNames = [
    "Knitted Gloves",

    "N95 Mask And All PPE",
   
    "Arm Sleeves",
    "Coverall",
    "ESD Clothes",
    "Eye Wears",
    "Leather Safety Gloves",
    "Leg Protection",
    "Reflective Safety Wear",
    "Industrial Rolls & Sheets",
    "Cutting Wheels & Discs",
    "Hand Tools",
   
  ];

  // Select one unique product image per category
  const usedImages = new Set();

  const displayCategories = selectedCategoryNames
    .map((name) => {
      const category = categories.find(
        (item) =>
          item.name.toLowerCase().trim() ===
          name.toLowerCase().trim()
      );

      if (!category) {
        console.warn(`Category not found: ${name}`);
        return null;
      }

      const product = category.products?.find(
        (item) =>
          item.image &&
          !usedImages.has(item.image)
      );

      if (!product) {
        console.warn(`Unique product image not found: ${name}`);
        return null;
      }

      usedImages.add(product.image);

      return {
        ...category,
        displayProduct: product,
      };
    })
    .filter(Boolean);

  return (
    <section className="relative overflow-hidden bg-[#F8F7F4] py-20 md:py-28">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#D6A62E]/10 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-[#8B1E2D]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">

        {/* Heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">

          <div className="max-w-2xl">

            <div className="mb-5 flex items-center gap-3">

              <span className="h-[2px] w-12 bg-[#D6A62E]" />

              <span className="text-xs font-extrabold uppercase tracking-[3px] text-[#8B1E2D]">
                Our Product Range
              </span>

            </div>

            <h2 className="text-3xl font-extrabold leading-tight text-[#242424] sm:text-4xl lg:text-5xl">

              Safety Solutions

              <span className="block text-[#8B1E2D]">
                For Every Industry
              </span>

            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
              Explore our wide range of industrial safety equipment,
              professional hand tools, power tools, protective gloves
              and workplace safety solutions designed for reliable
              performance across every industry.
            </p>

          </div>

          <Link
            href="/products"
            className="group inline-flex w-fit items-center gap-3 rounded-md border border-[#8B1E2D]/20 bg-white px-6 py-4 text-sm font-bold text-[#8B1E2D] transition-all duration-300 hover:border-[#8B1E2D] hover:bg-[#8B1E2D] hover:text-white"
          >

            Explore All Products

            <ArrowUpRight
              size={19}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />

          </Link>

        </div>

        {/* Product Category Grid */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">

          {displayCategories.map((category, index) => {

            const product = category.displayProduct;

            return (

              <Link
                href="/products"
                key={category.id}
                className={`group relative overflow-hidden rounded-xl border bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${
                  index % 2 === 0
                    ? "border-[#8B1E2D]/20 hover:border-[#8B1E2D]"
                    : "border-[#D6A62E]/30 hover:border-[#D6A62E]"
                }`}
              >

                {/* Product Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F3F2EF] p-4 sm:p-6">

                  {/* Decorative Circle */}
                  <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full border border-[#D6A62E]/20 transition-transform duration-700 group-hover:scale-150" />

                  {/* Bottom Gradient */}
                  <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#8B1E2D] via-[#D6A62E] to-[#8B1E2D] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  {/* Unique Product Image */}
                  <Image
                    src={product.image}
                    alt={product.title || category.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-contain p-4 transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Category Number */}
                  <span className="absolute left-3 top-3 text-xs font-extrabold tracking-widest text-[#8B1E2D]/50">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* Arrow */}
                  <div className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#8B1E2D] shadow-md transition-all duration-300 group-hover:bg-[#8B1E2D] group-hover:text-white">

                    <ArrowUpRight size={18} />

                  </div>

                </div>

                {/* Product Information */}
                <div className="relative p-4 sm:p-5">

                  <div className="mb-3 flex items-center gap-2">

                    <span className="h-1.5 w-1.5 rounded-full bg-[#D6A62E]" />

                    <span className="text-[9px] font-bold uppercase tracking-[2px] text-gray-400 sm:text-[10px]">
                      Industrial Safety
                    </span>

                  </div>

                  <h3 className="line-clamp-2 min-h-[42px] text-sm font-extrabold leading-5 text-[#252525] transition-colors duration-300 group-hover:text-[#8B1E2D] sm:text-base">
                    {category.name}
                  </h3>

                  <p className="mt-2 line-clamp-2 min-h-[40px] text-xs leading-5 text-gray-500 sm:text-sm">
                    {category.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3">

                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B1E2D] sm:text-xs">
                      View Products
                    </span>

                    <ChevronRight
                      size={17}
                      className="text-[#D6A62E] transition-transform duration-300 group-hover:translate-x-1"
                    />

                  </div>

                </div>

              </Link>

            );
          })}

        </div>

        {/* Bottom Trust Banner */}
        <div className="relative mt-12 overflow-hidden rounded-xl bg-[#1B1C1E] p-6 sm:p-8">

          {/* Decorative Circles */}
          <div className="absolute -right-10 -top-20 h-52 w-52 rounded-full border border-[#D6A62E]/20" />

          <div className="absolute -right-2 -top-12 h-36 w-36 rounded-full border border-[#D6A62E]/10" />

          <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">

            {/* Trust Content */}
            <div className="flex items-center gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#D6A62E]/15 text-[#D6A62E]">

                <ShieldCheck size={27} />

              </div>

              <div>

                <h3 className="text-base font-extrabold text-white sm:text-lg">
                  Your Safety Is Our Priority
                </h3>

                <p className="mt-1 text-xs text-white/60 sm:text-sm">
                  Discover reliable industrial safety product solutions.
                </p>

              </div>

            </div>

            {/* Enquiry Button */}
            <Link
              href="/contact"
              className="group inline-flex shrink-0 items-center gap-3 rounded-md bg-[#D6A62E] px-6 py-3.5 text-sm font-bold text-[#651321] transition-all duration-300 hover:bg-[#F1D27B]"
            >

              Get Product Enquiry

              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />

            </Link>

          </div>

          {/* Bottom Gold Gradient */}
          <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#8B1E2D] via-[#D6A62E] to-[#8B1E2D]" />

        </div>

      </div>

    </section>
  );
}
