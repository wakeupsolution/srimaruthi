"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  MoveRight,
} from "lucide-react";

const slides = [
  {
    subtitle: "WELCOME TO",
    title: (
      <>
        SRI MARUTHI
        <br />
        TRADERS &
        <br />
        MANUFACTURERS
      </>
    ),
    description:
      "Your trusted source for quality industrial safety products and reliable workplace protection.",
    desktopImage: "/banner4.png",
    mobileImage: "/mobileban4.png",
  },
  {
    subtitle: "INDUSTRIAL SAFETY SOLUTIONS",
    title: (
      <>
        Protecting People.
        <br />
        Empowering Industries.
      </>
    ),
    description:
      "Your trusted partner for industrial safety products. We manufacture quality knitting gloves and supply reliable safety solutions for every workplace.",
    desktopImage: "/banner1.png",
    mobileImage: "/mobileban1.png",
  },
  {
    subtitle: "QUALITY YOU CAN TRUST",
    title: (
      <>
        Safety First.
        <br />
        Quality Always.
      </>
    ),
    description:
      "From industrial knitting gloves to essential workplace safety products, we deliver dependable protection for your workforce.",
    desktopImage: "/banner2.png",
    mobileImage: "/mobileban2.png",
  },
  {
    subtitle: "YOUR SAFETY IS OUR PRIORITY",
    title: (
      <>
        Reliable Protection.
        <br />
        Stronger Workplaces.
      </>
    ),
    description:
      "Discover dependable industrial safety solutions designed to support workers, improve workplace protection and meet your business needs.",
    desktopImage: "/banner3.png",
    mobileImage: "/mobileban3.png",
  },
];

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  const slide = slides[activeSlide];
  const isFirstSlide = activeSlide === 0;

  const textColor = isFirstSlide
    ? "text-[#1B1C1E]"
    : "text-white";

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setActiveSlide(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  return (
    <section
      className={`relative isolate flex min-h-[100svh] overflow-hidden md:min-h-[700px] md:h-[calc(100svh-10px)] md:max-h-[900px] ${
        isFirstSlide ? "bg-[#FCF978]" : "bg-[#1B1C1E]"
      }`}
    >

      {/* =====================================
          DESKTOP BACKGROUND
          No overlay
      ===================================== */}

      <div
        key={`desktop-${activeSlide}`}
        className="absolute inset-0 z-0 hidden animate-heroZoom bg-cover bg-center bg-no-repeat md:block"
        style={{
          backgroundImage: `url('${slide.desktopImage}')`,
        }}
      />

      {/* =====================================
          MOBILE FULL BACKGROUND IMAGE
          Covers the entire hero section
      ===================================== */}

      <div
        key={`mobile-${activeSlide}`}
        className="absolute inset-0 z-0 animate-heroZoom bg-cover bg-center bg-no-repeat md:hidden"
        style={{
          backgroundImage: `url('${slide.mobileImage}')`,
        }}
      />

      {/* =====================================
          MOBILE ONLY FULL BACKGROUND OVERLAY
      ===================================== */}

      <div
        className={`pointer-events-none absolute inset-0 z-[1] md:hidden ${
          isFirstSlide
            ? "bg-[#FCF978]/30"
            : "bg-[#101820]/60"
        }`}
        aria-hidden="true"
      />

      {/* =====================================
          MOBILE GRADIENT OVERLAY
          Improves text readability
      ===================================== */}

      <div
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-black/10 via-transparent to-black/25 md:hidden"
        aria-hidden="true"
      />

      {/* =====================================
          CONTENT AREA
      ===================================== */}

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1450px] items-center px-6 py-24 sm:px-12 md:min-h-0 md:px-24 md:py-24">

        <div
          key={`content-${activeSlide}`}
          className="w-full max-w-[560px] animate-heroContent"
        >

          {/* Subtitle */}

          <div className="mb-5 flex items-center gap-3 md:mb-6">

            <span
              className={`h-[3px] w-10 shrink-0 ${
                isFirstSlide
                  ? "bg-[#8B1E2D]"
                  : "bg-white"
              }`}
            />

            <span
              className={`text-[10px] font-extrabold uppercase tracking-[2px] sm:text-xs sm:tracking-[2.5px] ${textColor}`}
            >
              {slide.subtitle}
            </span>

          </div>

          {/* Heading */}

          <h1
            className={`max-w-[560px] text-[36px] font-extrabold leading-[1.12] tracking-tight sm:text-5xl md:text-[58px] lg:text-[60px] ${textColor}`}
          >
            {slide.title}
          </h1>

          {/* Description */}

          <p
            className={`mt-5 max-w-[500px] text-sm font-medium leading-7 sm:text-base sm:leading-8 lg:mt-6 lg:text-lg ${textColor}`}
          >
            {slide.description}
          </p>

          {/* Buttons */}

          <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">

            {/* Discover More */}

            <Link
              href="/about"
              className={`group inline-flex min-h-[52px] min-w-[160px] items-center justify-center gap-3 px-5 text-xs font-bold uppercase tracking-[1px] transition-all duration-300 sm:min-h-[56px] sm:min-w-[190px] sm:px-7 sm:text-sm ${
                isFirstSlide
                  ? "bg-[#8B1E2D] text-white hover:bg-[#681421]"
                  : "bg-white text-[#1B1C1E] hover:bg-[#D6A62E]"
              }`}
            >
              Discover More

              <MoveRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-2"
              />
            </Link>

            {/* Our Products */}

            <Link
              href="/products"
              className={`group inline-flex min-h-[52px] min-w-[160px] items-center justify-center gap-3 border-2 px-5 text-xs font-bold uppercase tracking-[1px] transition-all duration-300 sm:min-h-[56px] sm:min-w-[190px] sm:px-7 sm:text-sm ${
                isFirstSlide
                  ? "border-[#1B1C1E] text-[#1B1C1E] hover:bg-[#1B1C1E] hover:text-white"
                  : "border-white text-white hover:bg-white hover:text-[#1B1C1E]"
              }`}
            >
              Our Products

              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-2"
              />
            </Link>

          </div>

          {/* Trust Badge */}

          <div
            className={`mt-7 flex items-center gap-3 md:mt-9 ${textColor}`}
          >

            <ShieldCheck
              className={`shrink-0 ${
                isFirstSlide
                  ? "text-[#8B1E2D]"
                  : "text-white"
              }`}
              size={22}
            />

            <span className="text-[11px] font-semibold tracking-wide sm:text-sm">
              Industrial Safety Products & Quality Manufacturing
            </span>

          </div>

        </div>

      </div>

      {/* =====================================
          DESKTOP NAVIGATION
      ===================================== */}

      <div className="absolute left-5 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-4 md:flex">

        <span
          className={`h-14 w-[2px] ${
            isFirstSlide ? "bg-[#8B1E2D]" : "bg-white"
          }`}
        />

        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="flex h-11 w-11 items-center justify-center bg-[#1B1C1E] text-white transition-all duration-300 hover:bg-[#8B1E2D]"
        >
          <ArrowLeft size={20} />
        </button>

        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="flex h-11 w-11 items-center justify-center bg-[#8B1E2D] text-white transition-all duration-300 hover:bg-[#1B1C1E]"
        >
          <ArrowRight size={20} />
        </button>

        <span
          className={`h-14 w-[2px] ${
            isFirstSlide ? "bg-[#8B1E2D]" : "bg-white"
          }`}
        />

      </div>

      {/* =====================================
          MOBILE NAVIGATION
      ===================================== */}

      <div className="absolute bottom-8 left-6 z-20 flex items-center gap-3 md:hidden">

        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="flex h-10 w-10 items-center justify-center bg-[#1B1C1E] text-white transition-all hover:bg-[#8B1E2D]"
        >
          <ArrowLeft size={18} />
        </button>

        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="flex h-10 w-10 items-center justify-center bg-[#8B1E2D] text-white transition-all hover:bg-[#1B1C1E]"
        >
          <ArrowRight size={18} />
        </button>

      </div>

      {/* =====================================
          SLIDE COUNTER
      ===================================== */}

      <div
        className={`absolute bottom-8 right-6 z-20 flex items-center gap-3 md:right-10 ${textColor}`}
      >

        <span
          className={`text-2xl font-extrabold ${
            isFirstSlide ? "text-[#8B1E2D]" : "text-white"
          }`}
        >
          0{activeSlide + 1}
        </span>

        <span
          className={`h-[1px] w-10 ${
            isFirstSlide
              ? "bg-[#1B1C1E]/40"
              : "bg-white/50"
          }`}
        />

        <span className="text-sm font-semibold">
          0{slides.length}
        </span>

      </div>

      {/* Bottom Brand Line */}

      <div className="absolute bottom-0 left-0 z-30 h-[5px] w-full bg-[#8B1E2D]" />

    </section>
  );
}