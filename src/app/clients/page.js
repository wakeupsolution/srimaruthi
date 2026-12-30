"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  X,
  ChevronLeft,
  ChevronRight,
  Users,
  Store,
  ArrowRight,
} from "lucide-react";

/* =========================================
   CLIENT / CUSTOMER LOGOS
========================================= */

const clientLogos = [
  "/clients/client1.webp",
  "/clients/client2.webp",
  "/clients/client3.webp",
  "/clients/client4.webp",
  "/clients/client5.webp",
  "/clients/client6.webp",
  "/clients/client7.webp",
  "/clients/client8.webp",
  "/clients/client9.webp",
  "/clients/client10.webp",
  "/clients/client11.webp",
  "/clients/client12.webp",
  "/clients/client13.webp",
  "/clients/client14.webp",
  "/clients/client15.webp",
  "/clients/client16.webp",
  "/clients/client17.webp",
  "/clients/client18.webp",
  "/clients/client19.webp",
  "/clients/client20.webp",
  "/clients/client21.webp",
  "/clients/client22.webp",
  "/clients/client23.webp",
  "/clients/client24.webp",

];

/* =========================================
   DEALER LOGOS
========================================= */

const dealerLogos = [
  "/deal/deal (1).webp",
  "/deal/deal (2).webp",
  "/deal/deal (3).webp",
  "/deal/deal (4).webp",
  "/deal/deal (5).webp",
  "/deal/deal (6).webp",
  "/deal/deal (7).webp",
  "/deal/deal (8).webp",
  "/deal/deal (9).webp",
  "/deal/deal (10).webp",
];

/* =========================================
   BORDER COLORS
========================================= */

const clientBorderColors = [
  "#8B1E2D",
  "#D6A62E",
  "#8B1E2D",
  "#D6A62E",
];

const dealerBorderColors = [
  "#D6A62E",
  "#8B1E2D",
  "#D6A62E",
  "#8B1E2D",
];


export const metadata = {
  title: "Our Clients | Sri Maruthi Traders",
  description: "Explore our clients and business relationships.",
  alternates: {
    canonical: "https://srimaruthitraders.com/clients",
  },
};

/* =========================================
   MAIN PAGE
========================================= */

export default function ClientsPage() {
  const [selectedLogo, setSelectedLogo] = useState(null);

  /* =========================================
     LIGHTBOX FUNCTIONS
  ========================================= */

  const allLogos = selectedLogo
    ? selectedLogo.type === "client"
      ? clientLogos
      : dealerLogos
    : [];

  const closeLightbox = () => {
    setSelectedLogo(null);
  };

  const showPrevious = () => {
    setSelectedLogo((prev) => ({
      ...prev,
      index:
        prev.index === 0
          ? (prev.type === "client"
              ? clientLogos.length
              : dealerLogos.length) - 1
          : prev.index - 1,
    }));
  };

  const showNext = () => {
    setSelectedLogo((prev) => {
      const length =
        prev.type === "client"
          ? clientLogos.length
          : dealerLogos.length;

      return {
        ...prev,
        index: prev.index === length - 1 ? 0 : prev.index + 1,
      };
    });
  };

  /* =========================================
     KEYBOARD NAVIGATION
  ========================================= */

  useEffect(() => {
    if (!selectedLogo) return;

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
  }, [selectedLogo]);

  /* =========================================
     REUSABLE LOGO GRID
  ========================================= */

  const renderLogoGrid = (logos, type, borderColors) => {
    return (
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 lg:gap-6">

        {logos.map((logo, index) => (
          <button
            key={logo}
            type="button"
            onClick={() =>
              setSelectedLogo({
                type,
                index,
              })
            }
            aria-label={`View ${type} logo ${index + 1}`}
            className="group relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7"
            style={{
              border: `2px solid ${
                borderColors[index % borderColors.length]
              }`,
              animation: "fadeUp 0.6s ease-out both",
              animationDelay: `${index * 40}ms`,
            }}
          >
            <div className="relative h-full w-full">

              <Image
                src={logo}
                alt={`${type} logo ${index + 1}`}
                fill
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-contain transition-transform duration-500 group-hover:scale-105"
              />

            </div>
          </button>
        ))}

      </div>
    );
  };

  /* =========================================
     PAGE CONTENT
  ========================================= */

  return (
    <main className="overflow-hidden bg-white">

      {/* =====================================
          HERO SECTION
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

        {/* Background Decoration */}

        <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-[#8B1E2D]/15 blur-3xl" />

        {/* Bottom Brand Line */}

        <div className="absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-[#8B1E2D] via-[#D6A62E] to-[#8B1E2D]" />

        {/* Hero Content */}

        <div className="container-custom relative z-10">

          <div className="max-w-3xl">

            <div className="mb-5 flex items-center gap-3">

              <span className="h-[2px] w-12 bg-[#D6A62E]" />

              <span className="text-xs font-extrabold uppercase tracking-[3px] text-[#D6A62E]">
                Sri Maruthi Traders & Manufacturers
              </span>

            </div>

            <h1 className="!mb-0 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">

              Our Business

              <span className="block text-[#D6A62E]">
                Network
              </span>

            </h1>

            <p className="mt-5 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">

              Building strong business relationships through
              trusted customers, reliable dealers and lasting
              partnerships.

            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-white/80">

              {[
                "Our Clients",
                "Our Dealers",
                "Trusted Partnerships",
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


      {/* =====================================
          CLIENT / CUSTOMER SECTION
      ===================================== */}

      <section className="relative overflow-hidden bg-white px-5 py-16 md:px-8 md:py-24">

        {/* Background Decoration */}

        <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[#D6A62E]/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">

          {/* Section Heading */}

          <div className="mb-12 text-center">

            <div className="mb-5 flex items-center justify-center gap-3">

              <span className="h-[2px] w-10 bg-[#D6A62E]" />

              <span className="text-xs font-extrabold uppercase tracking-[3px] text-[#8B1E2D]">
                Our Business Network
              </span>

              <span className="h-[2px] w-10 bg-[#D6A62E]" />

            </div>

            <h2 className="text-3xl font-extrabold text-[#252525] sm:text-4xl">

              Our Trusted{" "}

              <span className="text-[#8B1E2D]">
                Clients
              </span>

            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-500">

              We appreciate the trust and support of every customer
              and organization who has been part of our business journey.

            </p>

            {/* Client Count */}

            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#8B1E2D]/5 px-5 py-2 text-sm font-semibold text-[#8B1E2D]">

              <Users size={17} />

              {clientLogos.length} Client Logos

            </div>

          </div>

          {/* Client Logo Grid */}

          {renderLogoGrid(
            clientLogos,
            "client",
            clientBorderColors
          )}

        </div>

      </section>


      {/* =====================================
          DEALER SECTION
      ===================================== */}

      <section className="relative overflow-hidden bg-[#F8F7F5] px-5 py-16 md:px-8 md:py-24">

        {/* Background Decoration */}

        <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#8B1E2D]/5 blur-3xl" />

        <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#D6A62E]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">

          {/* Section Heading */}

          <div className="mb-12 text-center">

            <div className="mb-5 flex items-center justify-center gap-3">

              <span className="h-[2px] w-10 bg-[#D6A62E]" />

              <span className="text-xs font-extrabold uppercase tracking-[3px] text-[#8B1E2D]">
                Our Distribution Network
              </span>

              <span className="h-[2px] w-10 bg-[#D6A62E]" />

            </div>

            <h2 className="text-3xl font-extrabold text-[#252525] sm:text-4xl">

              Our Authorized{" "}

              <span className="text-[#8B1E2D]">
                Dealers
              </span>

            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-500">

              Our trusted dealer network plays an important role
              in delivering quality industrial safety products
              and solutions.

            </p>

            {/* Dealer Count */}

            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#D6A62E]/15 px-5 py-2 text-sm font-semibold text-[#8B1E2D]">

              <Store size={17} />

              {dealerLogos.length} Dealer Logos

            </div>

          </div>

          {/* Dealer Logo Grid */}

          {renderLogoGrid(
            dealerLogos,
            "dealer",
            dealerBorderColors
          )}

        </div>

      </section>


      {/* =====================================
          CTA SECTION
      ===================================== */}

      <section className="relative overflow-hidden bg-[#1B1C1E] px-5 py-16 md:px-8">

        {/* Hexagon Background */}

        <div
          className="pointer-events-none absolute inset-0 opacity-[0.10]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='52' viewBox='0 0 60 52' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M15 1 L30 9.5 L30 26.5 L15 35 L0 26.5 L0 9.5 Z M45 27 L60 35.5 L60 52.5 L45 61 L30 52.5 L30 35.5 Z' fill='none' stroke='%23D6A62E' stroke-width='1'/%3E%3C/svg%3E")`,
            backgroundSize: "60px 52px",
          }}
        />

        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#8B1E2D]/25 blur-3xl" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">

          <div>

            <span className="text-xs font-extrabold uppercase tracking-[3px] text-[#D6A62E]">
              Build a Partnership With Us
            </span>

            <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl md:text-4xl">
              Become Our Valued Business Partner
            </h2>

            <p className="mt-3 text-sm leading-7 text-white/60 md:text-base">

              Contact us to discuss your industrial safety product requirements.

            </p>

          </div>

          <Link
            href="/contact-"us
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#D6A62E] px-8 py-4 text-sm font-bold text-[#651321] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#F1D27B] hover:shadow-xl"
          >

            Contact Us

            <ArrowRight size={19} />

          </Link>

        </div>

        {/* Bottom Line */}

        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#8B1E2D] via-[#D6A62E] to-[#8B1E2D]" />

      </section>


      {/* =====================================
          LIGHTBOX
      ===================================== */}

      {selectedLogo !== null && (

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
            aria-label="Previous logo"
            className="absolute left-3 top-1/2 z-50 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition-all duration-300 hover:bg-[#8B1E2D] md:left-8 md:h-14 md:w-14"
          >

            <ChevronLeft size={30} />

          </button>


          {/* Selected Logo */}

          <div
            className="relative h-[65vh] w-full max-w-4xl animate-[fadeUp_0.3s_ease-out]"
            onClick={(e) => e.stopPropagation()}
          >

            <Image
              src={allLogos[selectedLogo.index]}
              alt={`${selectedLogo.type} logo ${selectedLogo.index + 1}`}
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
            aria-label="Next logo"
            className="absolute right-3 top-1/2 z-50 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition-all duration-300 hover:bg-[#8B1E2D] md:right-8 md:h-14 md:w-14"
          >

            <ChevronRight size={30} />

          </button>


          {/* Image Counter */}

          <div className="absolute bottom-5 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold text-white backdrop-blur-md">

            {selectedLogo.index + 1} / {allLogos.length}

          </div>

        </div>

      )}


      {/* =====================================
          ANIMATIONS
      ===================================== */}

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