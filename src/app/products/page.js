"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

import productsData from "@/data/products.json";

import {
  ArrowRight,
  Check,
  Search,
  ShieldCheck,
  X,
  ChevronRight,
  Package,
} from "lucide-react";

/* =====================================
   PRODUCT DATA
===================================== */

const categories = productsData.categories || [];

const allProducts = categories.flatMap((category) =>
  (category.products || []).map((product) => ({
    ...product,
    categoryId: category.id,
    categoryName: category.name,
    specifications: product.specifications || [],
  }))
);

/* =====================================
   PRODUCT IMAGE COMPONENT
===================================== */

function ProductImage({ src, title, className = "" }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F8F5F0] to-[#EEE8DF] text-[#8B1E2D] ${className}`}
      >
        <ShieldCheck size={48} strokeWidth={1.2} />

        <span className="mt-3 text-xs font-bold uppercase tracking-[2px]">
          Product Image
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={title}
      className={`h-full w-full object-contain ${className}`}
      onError={() => setFailed(true)}
    />
  );
}

/* =====================================
   CATEGORY ITEM COMPONENT
===================================== */

function CategoryButton({
  category,
  active,
  onClick,
  count,
}) {
  return (
    <button
      onClick={onClick}
      className={`group flex w-full items-center justify-between gap-2 border-l-[3px] px-4 py-2.5 text-left transition-all duration-300 ${
        active
          ? "border-[#8B1E2D] bg-[#F8F3F0] text-[#8B1E2D]"
          : "border-transparent text-[#555] hover:border-[#D6A62E] hover:bg-[#FAF9F7] hover:text-[#8B1E2D]"
      }`}
    >
      <span className="flex items-center gap-3 text-[13px] font-semibold">
        <span
          className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
            active ? "bg-[#8B1E2D]" : "bg-[#D6A62E]"
          }`}
        />

        {category.name}
      </span>

      <span
        className={`shrink-0 text-xs font-bold ${
          active ? "text-[#8B1E2D]" : "text-[#999]"
        }`}
      >
        {count}
      </span>
    </button>
  );
}

export const metadata = {
  title: "Industrial Safety Products | Sri Maruthi Traders",

  description:
    "Explore industrial safety products from Sri Maruthi Traders & Manufacturers. Discover safety gloves, protective equipment and workplace safety solutions.",

  alternates: {
    canonical: "https://srimaruthitrades.com/products",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Industrial Safety Products | Sri Maruthi Traders",
    description:
      "Explore our range of industrial safety products and workplace protection solutions.",
    url: "https://srimaruthitrades.com/products",
    siteName: "Sri Maruthi Traders & Manufacturers",
    type: "website",
  },
};





/* =====================================
   MAIN PRODUCT PAGE
===================================== */

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  /* =====================================
     FILTER PRODUCTS
  ===================================== */

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return allProducts.filter((product) => {
      const matchesCategory =
        activeCategory === "all" ||
        product.categoryId === activeCategory;

      const matchesSearch =
        !query ||
        (product.title || "").toLowerCase().includes(query) ||
        (product.code || "").toLowerCase().includes(query) ||
        (product.categoryName || "").toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  /* =====================================
     CATEGORY SELECTION
  ===================================== */

  const chooseCategory = (id) => {
    setActiveCategory(id);
  };

  /* =====================================
     PRODUCT MODAL
  ===================================== */

  useEffect(() => {
    if (!selectedProduct) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedProduct(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedProduct]);

  /* =====================================
     GET CATEGORY COUNT
  ===================================== */

  const activeCategoryName =
    activeCategory === "all"
      ? "All Product Categories"
      : categories.find((category) => category.id === activeCategory)
          ?.name || "Products";

  /* =====================================
     RENDER
  ===================================== */

  return (
    <main className="min-h-screen bg-[#F8F7F5]">

      {/* =====================================
          1. PAGE HERO
      ===================================== */}

 <section
  className="relative flex min-h-[500px] w-full items-center overflow-hidden bg-[#1B1C1E] bg-cover bg-center bg-no-repeat py-16 sm:py-20"
  style={{
    backgroundImage: "url('/alterimage.webp')",
    backgroundPosition: "center",
  }}
>
  {/* Dark Shadow Overlay */}
  <div className="absolute inset-0 bg-gradient-to-r from-[#1B1C1E]/95 via-[#1B1C1E]/80 to-[#1B1C1E]/30" />

  {/* Bottom Shadow */}
  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10" />

  {/* Maroon Glow */}
  <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-[#8B1E2D]/15 blur-3xl" />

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
        Our Products
      </h1>

      {/* Description */}
      <p className="mt-5 max-w-2xl text-base leading-8 !text-white/80 sm:text-lg">
        Explore our range of industrial safety products, knitted
        gloves, protective workwear, ESD products and safety
        eyewear.
      </p>

      {/* Statistics */}
      <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-white/80">

        <span className="rounded-full border border-white/20 bg-black/20 px-4 py-2 backdrop-blur-sm transition-all duration-300 hover:border-[#D6A62E] hover:bg-[#8B1E2D]/40">
          {categories.length} Categories
        </span>

        <span className="rounded-full border border-white/20 bg-black/20 px-4 py-2 backdrop-blur-sm transition-all duration-300 hover:border-[#D6A62E] hover:bg-[#8B1E2D]/40">
          {allProducts.length} Products
        </span>

      </div>

    </div>

  </div>
</section>

      {/* =====================================
          2. PRODUCTS SECTION
      ===================================== */}

      <section className="container-custom relative !overflow-visible py-12 sm:py-16">

        {/* SECTION HEADING */}

        <div className="mb-9">

          <span className="text-xs font-extrabold uppercase tracking-[2px] text-[#8B1E2D]">
            Browse Collection
          </span>

          <h2 className="mt-2 !text-[#252525] text-2xl font-extrabold sm:text-3xl">
            Find the Right Product
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 !text-[#777]">
            Explore our complete range of industrial safety products.
            Select a category to find the right protective equipment
            for your workplace.
          </p>

        </div>

        {/* =====================================
            3. MOBILE CATEGORY NAVIGATION
        ===================================== */}

        <div className="mb-7 lg:hidden">

          <div className="mb-3 flex items-center justify-between">

            <h3 className="text-sm font-extrabold uppercase tracking-wider !text-[#252525]">
              Product Categories
            </h3>

            <span className="text-xs text-[#888]">
              {categories.length} Categories
            </span>

          </div>

          <div className="flex gap-2 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

            {/* All Products */}

            <button
              onClick={() => chooseCategory("all")}
              className={`shrink-0 whitespace-nowrap border px-4 py-3 text-xs font-bold transition-all duration-300 ${
                activeCategory === "all"
                  ? "border-[#8B1E2D] bg-[#8B1E2D] text-white"
                  : "border-[#E8E3DE] bg-white text-[#555] hover:border-[#8B1E2D]"
              }`}
            >
              All Products

              <span className="ml-2 opacity-70">
                {allProducts.length}
              </span>
            </button>

            {/* Categories */}

            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => chooseCategory(category.id)}
                className={`shrink-0 whitespace-nowrap border px-4 py-3 text-xs font-bold transition-all duration-300 ${
                  activeCategory === category.id
                    ? "border-[#8B1E2D] bg-[#8B1E2D] text-white"
                    : "border-[#E8E3DE] bg-white text-[#555] hover:border-[#8B1E2D]"
                }`}
              >
                {category.name}

                <span className="ml-2 opacity-70">
                  {category.products.length}
                </span>
              </button>
            ))}

          </div>

        </div>

        {/* =====================================
            4. MAIN TWO COLUMN LAYOUT
        ===================================== */}

        <div className="grid grid-cols-1 gap-8 lg:h-[calc(100vh-9rem)] lg:min-h-[460px] lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-8 lg:overflow-hidden xl:grid-cols-[285px_minmax(0,1fr)]">

          {/* =====================================
              LEFT CATEGORY SIDEBAR
          ===================================== */}

          <aside className="hidden h-full min-h-0 lg:block">
            {/* Fixed sidebar frame: it does not scroll with the product list. */}
            <div className="h-full min-h-0">
              <div className="flex h-full min-h-0 flex-col overflow-hidden border border-[#E8E3DE] bg-white">
                {/* Sidebar Heading */}
                <div className="shrink-0 border-b border-[#E8E3DE] bg-[#F8F5F0] px-5 py-5">
                  <div className="flex items-center gap-2">
                    <span className="h-5 w-1 bg-[#8B1E2D]" />
                    <h3 className="text-sm font-extrabold uppercase tracking-wider !text-[#252525]">
                      Categories
                    </h3>
                  </div>
                  <p className="mt-2 text-xs !text-[#888]">
                    Explore our product range
                  </p>
                </div>

                {/* Only ten category rows are visible; scroll inside this list for the rest. */}
                <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-3 [scrollbar-color:#D6A62E_#F8F5F0] [scrollbar-width:thin]">
                  {/* All Products */}
                  <button
                    onClick={() => chooseCategory("all")}
                    className={`flex w-full items-center justify-between px-4 py-3.5 text-left text-sm transition-all duration-300 ${
                      activeCategory === "all"
                        ? "bg-[#8B1E2D] text-white shadow-md"
                        : "text-[#555] hover:bg-[#F8F5F0] hover:text-[#8B1E2D]"
                    }`}
                  >
                    <span className="flex items-center gap-3 font-bold">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          activeCategory === "all"
                            ? "bg-[#D6A62E]"
                            : "bg-[#D6A62E]/70"
                        }`}
                      />
                      All Products
                    </span>
                    <span className="text-xs font-bold">{allProducts.length}</span>
                  </button>

                  {/* Scrollable category names */}
                  <div className="mt-2 space-y-1">
                    {categories.map((category) => (
                      <CategoryButton
                        key={category.id}
                        category={category}
                        active={activeCategory === category.id}
                        count={category.products.length}
                        onClick={() => chooseCategory(category.id)}
                      />
                    ))}
                  </div>
                </div>

                {/* Sidebar Bottom */}
                <div className="shrink-0 border-t border-[#E8E3DE] bg-[#FAF9F7] p-4">
                  <div className="flex items-center gap-3">
                    <ShieldCheck size={25} className="shrink-0 text-[#8B1E2D]" />
                    <div>
                      <p className="text-xs font-bold !text-[#252525]">
                        Quality Products
                      </p>
                      <p className="mt-1 text-[11px] !text-[#888]">
                        Industrial safety solutions
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* =====================================
              RIGHT PRODUCT CONTENT
          ===================================== */}

          <div className="min-w-0 lg:flex lg:h-full lg:min-h-0 lg:flex-col lg:overflow-hidden lg:pr-2">

            {/* PRODUCT TOOLBAR */}

            <div className="mb-6 shrink-0 border-b border-[#E8E3DE] bg-[#F8F7F5] pb-5">

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                {/* Product Count */}

                <div>

                  <p className="text-sm !text-[#777]">

                    Showing{" "}

                    <strong className="!text-[#252525]">
                      {filteredProducts.length}
                    </strong>

                    {" "}products

                  </p>

                  <p className="mt-1 text-xs !text-[#999]">
                    {activeCategoryName}
                  </p>

                </div>

                {/* Search */}

                <div className="relative w-full sm:max-w-[310px]">

                  <Search
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#999]"
                  />

                  <input
                    type="search"
                    value={searchTerm}
                    onChange={(event) =>
                      setSearchTerm(event.target.value)
                    }
                    placeholder="Search products or code..."
                    className="w-full border border-[#E8E3DE] bg-white py-3 pl-11 pr-4 text-sm text-[#333] outline-none transition placeholder:text-[#999] focus:border-[#8B1E2D]"
                  />

                </div>

              </div>

            </div>

            {/* =====================================
                PRODUCT CARDS
            ===================================== */}

            <div className="min-h-0 flex-1 lg:overflow-y-auto lg:overscroll-contain lg:pr-2 lg:[scrollbar-color:#D6A62E_#F8F5F0] lg:[scrollbar-width:thin]">
            {filteredProducts.length > 0 ? (

              <div className="grid grid-cols-1 gap-5 pb-2 sm:grid-cols-2 xl:grid-cols-3">

                {filteredProducts.map((product) => (

                  <article
                    key={product.id}
                    className="group flex flex-col overflow-hidden border border-[#E8E3DE] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#D6A62E] hover:shadow-[0_15px_40px_rgba(0,0,0,0.08)]"
                  >

                    {/* Product Image */}

                    <button
                      onClick={() => setSelectedProduct(product)}
                      className="relative block h-[245px] overflow-hidden bg-[#F8F5F0] text-left"
                      aria-label={`View ${product.title} details`}
                    >

                      <ProductImage
                        src={product.image}
                        title={product.title}
                        className="p-5 transition-transform duration-500 group-hover:scale-105"
                      />

                      {/* Category Label */}

                      <span className="absolute left-4 top-4 bg-[#8B1E2D] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                        {product.categoryName}
                      </span>

                      {/* Product Code */}

                      {product.code && (
                        <span className="absolute bottom-4 right-4 bg-white/90 px-3 py-1.5 text-[10px] font-bold text-[#555]">
                          {product.code}
                        </span>
                      )}

                    </button>

                    {/* Product Information */}

                    <div className="flex flex-1 flex-col p-5">

                      <span className="text-[10px] font-extrabold uppercase tracking-[1.5px] text-[#B88919]">
                        Industrial Safety Product
                      </span>

                      <h3 className="mt-2 !text-[#252525] text-lg font-extrabold leading-snug">
                        {product.title}
                      </h3>

                      {/* Specifications */}

                      <div className="mt-4 flex-1 space-y-2">

                        {product.specifications
                          .slice(0, 3)
                          .map((spec, index) => (

                            <div
                              key={`${product.id}-${index}`}
                              className="flex items-start gap-2 text-xs leading-5 text-[#777]"
                            >

                              <Check
                                size={14}
                                className="mt-0.5 shrink-0 text-[#8B1E2D]"
                              />

                              <span>{spec}</span>

                            </div>

                          ))}

                      </div>

                      {/* View Details */}

                      <button
                        onClick={() => setSelectedProduct(product)}
                        className="mt-5 flex w-full items-center justify-between border-t border-[#EEEAE5] pt-4 text-sm font-extrabold text-[#8B1E2D] transition-colors hover:text-[#D6A62E]"
                      >

                        View Product Details

                        <ArrowRight
                          size={17}
                          className="transition-transform group-hover:translate-x-1"
                        />

                      </button>

                    </div>

                  </article>

                ))}

              </div>

            ) : (

              /* NO PRODUCTS FOUND */

              <div className="border border-dashed border-[#D8D0C7] bg-white px-6 py-16 text-center">

                <Search
                  size={34}
                  className="mx-auto text-[#B88919]"
                />

                <h3 className="mt-4 !text-[#252525] text-xl font-bold">
                  No Products Found
                </h3>

                <p className="mt-2 text-sm !text-[#777]">
                  Try another product name or category.
                </p>

                <button
                  onClick={() => {
                    setSearchTerm("");
                    chooseCategory("all");
                  }}
                  className="mt-5 bg-[#8B1E2D] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#651321]"
                >
                  Clear Filters
                </button>

              </div>

            )}
            </div>

          </div>

        </div>

      </section>

      {/* =====================================
          5. PRODUCT DETAILS POPUP
      ===================================== */}

      {selectedProduct && (

        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedProduct(null);
            }
          }}
        >

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
            className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto bg-white shadow-2xl"
          >

            {/* Close Button */}

            <button
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product details"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center bg-[#1B1C1E] text-white transition hover:bg-[#8B1E2D]"
            >
              <X size={20} />
            </button>

            <div className="grid md:grid-cols-2">

              {/* LARGE PRODUCT IMAGE */}

              <div className="relative min-h-[300px] bg-[#F8F5F0] sm:min-h-[480px]">

                <ProductImage
                  src={selectedProduct.image}
                  title={selectedProduct.title}
                  className="p-8 sm:p-12"
                />

                <span className="absolute bottom-5 left-5 bg-[#8B1E2D] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white">
                  {selectedProduct.categoryName}
                </span>

              </div>

              {/* PRODUCT DETAILS */}

              <div className="p-6 sm:p-10">

                <span className="text-xs font-extrabold uppercase tracking-[2px] text-[#B88919]">
                  Product Information
                </span>

                <h2
                  id="product-modal-title"
                  className="mt-3 !text-[#252525] text-2xl font-extrabold leading-tight sm:text-3xl"
                >
                  {selectedProduct.title}
                </h2>

                {/* Product Code */}

                {selectedProduct.code && (

                  <div className="mt-5 inline-flex items-center gap-2 border border-[#E8E3DE] bg-[#F8F7F5] px-4 py-2 text-sm">

                    <span className="font-semibold text-[#777]">
                      Product Code:
                    </span>

                    <span className="font-extrabold text-[#8B1E2D]">
                      {selectedProduct.code}
                    </span>

                  </div>

                )}

                {/* Code Note */}

                {selectedProduct.codeNote && (

                  <p className="mt-2 text-xs !text-amber-700">
                    Note: {selectedProduct.codeNote}
                  </p>

                )}

                {/* Description */}

                <div className="mt-7">

                  <h3 className="!text-[#252525] text-base font-extrabold">
                    Product Description
                  </h3>

                  <p className="mt-3 text-sm leading-7 !text-[#777]">
                    {selectedProduct.description ||
                      "Please contact us for more information about this product."}
                  </p>

                </div>

                {/* Specifications */}

                <div className="mt-7">

                  <h3 className="!text-[#252525] text-base font-extrabold">
                    Specifications
                  </h3>

                  {selectedProduct.specifications?.length > 0 ? (

                    <div className="mt-3 divide-y divide-[#EEEAE5] border-y border-[#EEEAE5]">

                      {selectedProduct.specifications.map(
                        (spec, index) => {

                          const separator = spec.indexOf(":");
                          const hasLabel = separator > 0;

                          return (

                            <div
                              key={index}
                              className="flex gap-4 py-3 text-sm"
                            >

                              <Check
                                size={16}
                                className="mt-0.5 shrink-0 text-[#8B1E2D]"
                              />

                              <span className="leading-6 text-[#666]">

                                {hasLabel ? (
                                  <>
                                    <strong className="font-bold text-[#333]">
                                      {spec.slice(0, separator)}:
                                    </strong>

                                    {spec.slice(separator + 1)}
                                  </>
                                ) : (
                                  spec
                                )}

                              </span>

                            </div>

                          );
                        }
                      )}

                    </div>

                  ) : (

                    <p className="mt-3 text-sm !text-[#777]">
                      Please contact us for product specifications.
                    </p>

                  )}

                </div>

                {/* Enquiry Button */}

                <div className="mt-8">

                  <Link
                    href={`/contact?product=${encodeURIComponent(
                      selectedProduct.title
                    )}&code=${encodeURIComponent(
                      selectedProduct.code || ""
                    )}`}
                    onClick={() => setSelectedProduct(null)}
                    className="inline-flex w-full items-center justify-center gap-3 bg-[#8B1E2D] px-6 py-4 text-sm font-extrabold uppercase tracking-wider text-white transition hover:bg-[#651321]"
                  >

                    Enquire About This Product

                    <ArrowRight size={18} />

                  </Link>

                </div>

              </div>

            </div>

          </div>

        </div>

      )}

    </main>
  );
}