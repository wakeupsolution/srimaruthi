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
    desktopImage: "/banner4.webp",
    mobileImage: "/mobileban4.webp",
    theme: "light",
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
    desktopImage: "/banner1.webp",
    mobileImage: "/mobileban1.webp",
    theme: "dark",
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
    desktopImage: "/banner2.webp",
    mobileImage: "/mobileban2.webp",
    theme: "dark",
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
    desktopImage: "/banner3.webp",
    mobileImage: "/mobileban3.webp",
    theme: "dark",
  },
];

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  const slide = slides[activeSlide];

  const isFirstSlide = activeSlide === 0;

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
      className="relative isolate w-full overflow-hidden bg-[#1B1C1E]
      min-h-[100svh] md:h-[calc(100svh-10px)]
      md:min-h-[700px] md:max-h-[900px]"
    >

      {/* DESKTOP BACKGROUND */}

      <div
        key={`desktop-${activeSlide}`}
        className="absolute inset-0 hidden bg-cover bg-center
        bg-no-repeat md:block animate-heroZoom"
        style={{
          backgroundImage: `url('${slide.desktopImage}')`,
        }}
      />

      {/* MOBILE BACKGROUND */}

      <div
        key={`mobile-${activeSlide}`}
        className="absolute inset-0 bg-cover bg-center
        bg-no-repeat md:hidden animate-heroZoom"
        style={{
          backgroundImage: `url('${slide.mobileImage}')`,
          backgroundPosition: "center center",
        }}
      />

      {/* MOBILE PREMIUM DARK OVERLAY */}

      <div
        className="absolute inset-0 z-[1] md:hidden"
        style={{
          background: `
            linear-gradient(
              180deg,
              rgba(12, 18, 24, 0.82) 0%,
              rgba(12, 18, 24, 0.68) 42%,
              rgba(12, 18, 24, 0.58) 70%,
              rgba(12, 18, 24, 0.82) 100%
            )
          `,
        }}
      />

      {/* DESKTOP CONTENT */}

      <div
        className="relative z-10 mx-auto hidden h-full w-full
        max-w-[1450px] items-center px-16 py-20 md:flex lg:px-24"
      >

        <div
          key={`desktop-content-${activeSlide}`}
          className="w-full max-w-[560px] animate-heroContent"
        >

          <div className="mb-6 flex items-center gap-3">

            <span
              className={`h-[3px] w-10 ${
                isFirstSlide
                  ? "bg-[#8B1E2D]"
                  : "bg-white"
              }`}
            />

            <span
              className={`text-xs font-extrabold uppercase
              tracking-[2.5px] ${
                isFirstSlide
                  ? "text-[#1B1C1E]"
                  : "text-white"
              }`}
            >
              {slide.subtitle}
            </span>

          </div>

          <h1
            className={`text-[58px] font-extrabold
            leading-[1.12] tracking-tight ${
              isFirstSlide
                ? "text-[#1B1C1E]"
                : "text-white"
            }`}
          >
            {slide.title}
          </h1>

          <p
            className={`mt-6 max-w-[500px] text-lg
            font-medium leading-8 ${
              isFirstSlide
                ? "text-[#1B1C1E]"
                : "text-white"
            }`}
          >
            {slide.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">

            <Link
              href="/about"
              className={`group flex h-[56px] min-w-[190px]
              items-center justify-center gap-3 px-7
              text-sm font-bold uppercase tracking-wide
              transition-all duration-300 ${
                isFirstSlide
                  ? "bg-[#8B1E2D] text-white hover:bg-[#681421]"
                  : "bg-white text-[#1B1C1E] hover:bg-[#D6A62E]"
              }`}
            >
              Discover More
              <MoveRight size={19} />
            </Link>

            <Link
              href="/products"
              className={`group flex h-[56px] min-w-[190px]
              items-center justify-center gap-3 border-2
              px-7 text-sm font-bold uppercase tracking-wide
              transition-all duration-300 ${
                isFirstSlide
                  ? "border-[#1B1C1E] text-[#1B1C1E] hover:bg-[#1B1C1E] hover:text-white"
                  : "border-white text-white hover:bg-white hover:text-[#1B1C1E]"
              }`}
            >
              Our Products
              <ArrowRight size={19} />
            </Link>

          </div>

          <div
            className={`mt-9 flex items-center gap-3 ${
              isFirstSlide
                ? "text-[#1B1C1E]"
                : "text-white"
            }`}
          >
            <ShieldCheck
              size={22}
              className="text-[#8B1E2D]"
            />

            <span className="text-sm font-semibold">
              Industrial Safety Products & Quality Manufacturing
            </span>
          </div>

        </div>

      </div>

      {/* MOBILE PROFESSIONAL CONTENT */}

      <div
  className="relative z-10 flex min-h-[100svh] w-full
  items-start px-6 pt-8 pb-24
  sm:px-10 md:hidden"
>

        <div
          key={`mobile-content-${activeSlide}`}
          className="w-full max-w-[520px] animate-heroContent"
        >

          {/* SMALL LABEL */}

          <div className="mb-5 flex items-center gap-3">

            <span className="h-[2px] w-9 bg-[#D6A62E]" />

            <span
              className="text-[10px] font-bold uppercase
              tracking-[2.5px] text-[#D6A62E]"
            >
              {slide.subtitle}
            </span>

          </div>

          {/* MAIN HEADING */}

          <h1
            className="max-w-[500px] text-[38px]
            font-extrabold leading-[1.13]
            tracking-[-1.5px] text-white
            sm:text-[46px]"
          >
            {slide.title}
          </h1>

          {/* GOLD DIVIDER */}

          <div className="mt-6 h-[3px] w-14 bg-[#D6A62E]" />

          {/* DESCRIPTION */}

          <p
            className="mt-6 max-w-[430px]
            text-[14px] font-medium leading-[1.9]
            text-white/90 sm:text-base"
          >
            {slide.description}
          </p>

          {/* ACTION BUTTONS */}

          <div className="mt-8 flex w-full max-w-[320px]
          flex-col gap-3">

            <Link
              href="/about"
              className="group flex min-h-[55px]
              items-center justify-between
              bg-[#8B1E2D] px-6
              text-[12px] font-bold uppercase
              tracking-[1.2px] text-white
              transition-all duration-300
              hover:bg-[#681421]"
            >
              Discover More

              <MoveRight
                size={20}
                className="transition-transform
                group-hover:translate-x-2"
              />

            </Link>

            <Link
              href="/products"
              className="group flex min-h-[55px]
              items-center justify-between
              border border-white/70
              bg-white/10 px-6
              text-[12px] font-bold uppercase
              tracking-[1.2px] text-white
              backdrop-blur-sm transition-all
              duration-300 hover:bg-white
              hover:text-[#1B1C1E]"
            >
              Our Products

              <ArrowRight
                size={20}
                className="transition-transform
                group-hover:translate-x-2"
              />

            </Link>

          </div>

          {/* TRUST INDICATOR */}

          <div
            className="mt-9 flex max-w-[320px]
            items-center gap-3 border-t
            border-white/20 pt-5"
          >

            <ShieldCheck
              size={23}
              className="shrink-0 text-[#D6A62E]"
            />

            <span
              className="text-[10px] font-semibold
              leading-5 tracking-[0.5px]
              text-white/90"
            >
              INDUSTRIAL SAFETY PRODUCTS
              <br />
              & QUALITY MANUFACTURING
            </span>

          </div>

        </div>

      </div>

      {/* DESKTOP SLIDE NAVIGATION */}

      <div
        className="absolute left-5 top-1/2 z-20
        hidden -translate-y-1/2 flex-col
        items-center gap-4 md:flex"
      >

        <span
          className={`h-14 w-[2px] ${
            isFirstSlide
              ? "bg-[#8B1E2D]"
              : "bg-white"
          }`}
        />

        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="flex h-11 w-11 items-center
          justify-center bg-[#1B1C1E] text-white
          transition-all hover:bg-[#8B1E2D]"
        >
          <ArrowLeft size={20} />
        </button>

        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="flex h-11 w-11 items-center
          justify-center bg-[#8B1E2D] text-white
          transition-all hover:bg-[#1B1C1E]"
        >
          <ArrowRight size={20} />
        </button>

        <span
          className={`h-14 w-[2px] ${
            isFirstSlide
              ? "bg-[#8B1E2D]"
              : "bg-white"
          }`}
        />

      </div>

      {/* MOBILE BOTTOM NAVIGATION */}

      <div
        className="absolute bottom-5 left-7
        z-20 flex items-center gap-2 md:hidden"
      >

        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="flex h-10 w-10 items-center
          justify-center border border-white/30
          bg-[#1B1C1E]/80 text-white
          backdrop-blur-md transition-all
          hover:bg-[#8B1E2D]"
        >
          <ArrowLeft size={18} />
        </button>

        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="flex h-10 w-10 items-center
          justify-center bg-[#8B1E2D] text-white
          transition-all hover:bg-[#681421]"
        >
          <ArrowRight size={18} />
        </button>

      </div>

      {/* SLIDE COUNTER */}

      <div
        className="absolute bottom-6 right-7 z-20
        flex items-center gap-3 text-white md:right-10"
      >

        <span className="text-2xl font-extrabold">
          0{activeSlide + 1}
        </span>

        <span className="h-[1px] w-9 bg-white/50" />

        <span className="text-sm font-semibold text-white/70">
          0{slides.length}
        </span>

      </div>

      {/* BOTTOM BRAND LINE */}

      <div
        className="absolute bottom-0 left-0 z-30
        h-[4px] w-full bg-[#8B1E2D]"
      />

    </section>
  );
}