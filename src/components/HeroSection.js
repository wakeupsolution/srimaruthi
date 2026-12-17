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
    subtitle: "WELCOME TO SRI MARUTHI TRADERS",
    title: (
      <>
        Protecting People.
        <br />
        Empowering Industries.
      </>
    ),
    description:
      "Your trusted partner for industrial safety products. We manufacture quality knitting gloves and supply reliable safety solutions for every workplace.",
    image: "/banner1.png",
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
    image: "/banner2.png",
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
    image: "/banner3.png",
  },
];

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = slides[activeSlide];

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative min-h-[700px] h-[calc(100svh-10px)] max-h-[900px] overflow-hidden bg-[#15191d]">

      {/* Background Image */}
      <div
        key={activeSlide}
        className="absolute inset-0 animate-heroZoom bg-cover bg-center"
        style={{ backgroundImage: `url('${slide.image}')` }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/20" />

      {/* Brand Overlay */}
      <div className="absolute inset-0 bg-[#8B1E2D]/10" />

      {/* Background Pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "radial-gradient(#D6A62E 1px, transparent 1px)",
          backgroundSize: "35px 35px",
        }}
      />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1450px] items-center px-6 py-28 sm:px-10 sm:py-24 lg:px-20">

        {/* Left Content Area - Right Side Kept Empty */}
        <div
          key={`content-${activeSlide}`}
          className="w-full max-w-[680px] animate-heroContent md:w-[65%]"
        >
          {/* Subtitle */}
          <div className="mb-5 flex items-center gap-3 sm:mb-6 sm:gap-4">
            <span className="h-[2px] w-9 shrink-0 bg-[#D6A62E] sm:w-12" />

            <span className="text-[11px] font-bold uppercase tracking-[2px] text-[#D6A62E] sm:text-sm sm:tracking-[3px]">
              {slide.subtitle}
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl font-extrabold leading-[1.2] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[68px]">
            {slide.title}
          </h1>

          {/* Description */}
          <p className="mt-5 max-w-[600px] text-sm leading-7 text-white/85 sm:mt-7 sm:text-lg sm:leading-8 md:text-xl">
            {slide.description}
          </p>

          {/* Buttons */}
          <div className="mt-7 flex flex-wrap gap-3 sm:mt-10 sm:gap-4">
            <Link
              href="/about"
              className="group flex min-h-[52px] items-center gap-3 bg-white px-5 text-xs font-bold uppercase tracking-[1px] text-[#171717] transition-all duration-300 hover:bg-[#D6A62E] sm:min-h-[62px] sm:gap-4 sm:px-8 sm:text-sm sm:tracking-[1.5px]"
            >
              Discover More
              <MoveRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-2"
              />
            </Link>

            <Link
              href="/products"
              className="group flex min-h-[52px] items-center gap-3 border border-white/60 bg-white/5 px-5 text-xs font-bold uppercase tracking-[1px] text-white backdrop-blur-sm transition-all duration-300 hover:border-[#D6A62E] hover:bg-[#8B1E2D] sm:min-h-[62px] sm:gap-4 sm:px-8 sm:text-sm sm:tracking-[1.5px]"
            >
              Our Products
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-2"
              />
            </Link>
          </div>

          {/* Trust Badge */}
          <div className="mt-8 flex items-center gap-3 text-white/80 sm:mt-12">
            <ShieldCheck className="shrink-0 text-[#D6A62E]" size={24} />

            <span className="text-xs font-medium tracking-wide sm:text-sm">
              Industrial Safety Products & Quality Manufacturing
            </span>
          </div>
        </div>
      </div>

      {/* Desktop Slider Navigation */}
      <div className="absolute left-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-5 sm:flex">
        <span className="h-16 w-[2px] bg-[#8B1E2D]" />

        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="flex h-12 w-12 items-center justify-center bg-white text-black transition-all duration-300 hover:bg-[#D6A62E]"
        >
          <ArrowLeft size={20} />
        </button>

        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="flex h-12 w-12 items-center justify-center bg-[#8B1E2D] text-white transition-all duration-300 hover:bg-[#D6A62E] hover:text-black"
        >
          <ArrowRight size={20} />
        </button>

        <span className="h-16 w-[2px] bg-[#8B1E2D]" />
      </div>

      {/* Mobile Slider Navigation */}
      <div className="absolute bottom-8 left-6 z-20 flex items-center gap-3 sm:hidden">
        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="flex h-10 w-10 items-center justify-center bg-white text-black transition-all duration-300 hover:bg-[#D6A62E]"
        >
          <ArrowLeft size={18} />
        </button>

        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="flex h-10 w-10 items-center justify-center bg-[#8B1E2D] text-white transition-all duration-300 hover:bg-[#D6A62E] hover:text-black"
        >
          <ArrowRight size={18} />
        </button>
      </div>

      {/* Slide Counter */}
      <div className="absolute bottom-9 right-6 z-20 flex items-center gap-3 text-white sm:bottom-8 sm:right-8">
        <span className="text-xl font-bold text-[#D6A62E] sm:text-2xl">
          0{activeSlide + 1}
        </span>

        <span className="h-[1px] w-8 bg-white/50 sm:w-10" />

        <span className="text-sm text-white/60">
          0{slides.length}
        </span>
      </div>

      {/* Bottom Brand Line */}
      <div className="absolute bottom-0 left-0 h-[5px] w-full bg-gradient-to-r from-[#8B1E2D] via-[#D6A62E] to-[#8B1E2D]" />
    </section>
  );
}