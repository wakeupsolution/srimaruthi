"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Factory,
  ShieldCheck,
  Award,
  Users,
  Target,
  Eye,
  CheckCircle2,
  ArrowRight,
  Handshake,
  Settings,
  BadgeCheck,
} from "lucide-react";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Quality Products",
    description:
      "We focus on providing reliable industrial safety products that support workplace protection and everyday industrial requirements.",
  },
  {
    icon: Award,
    title: "Industry Experience",
    description:
      "Our knowledge of industrial safety products helps us understand customer requirements and deliver suitable solutions.",
  },
  {
    icon: Settings,
    title: "Manufacturing Focus",
    description:
      "With a focus on knitted gloves manufacturing, we work towards maintaining product consistency and quality.",
  },
  {
    icon: Handshake,
    title: "Customer Commitment",
    description:
      "We believe in building long-term business relationships through dependable service and customer satisfaction.",
  },
];

export const metadata = {
  title: "About Us | Sri Maruthi Traders",
  description: "Learn about Sri Maruthi Traders and Manufacturers.",

  alternates: {
    canonical: "https://srimaruthitrades.com/about",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function AboutPage() {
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
  <div className="absolute inset-0 bg-gradient-to-r from-[#1B1C1E]/95 via-[#1B1C1E]/80 to-[#1B1C1E]/30" />

  {/* Bottom Shadow */}
  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10" />

  {/* Maroon Background Glow */}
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
        About Our
        <span className="block text-[#D6A62E]">
          Company
        </span>
      </h1>

      {/* Description */}
      <p className="mt-5 max-w-2xl text-base leading-8 !text-white/80 sm:text-lg">
        Committed to providing industrial safety products and
        dependable protective solutions for workplaces and
        industries.
      </p>

      {/* Highlights */}
      <div className="mt-8 flex flex-wrap gap-3 text-sm text-white/80">

        {[
          "Industrial Safety",
          "Knitted Gloves Manufacturing",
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

      {/* ================= ABOUT COMPANY ================= */}

      <section className="relative overflow-hidden bg-white px-5 py-20 md:px-8 md:py-24">

        <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[#D6A62E]/5 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* LEFT COMPANY IMAGE */}

          <div className="relative">

            {/* Decorative Border */}
            <div className="absolute -left-4 -top-4 h-32 w-32 rounded-tl-3xl border-l-4 border-t-4 border-[#D6A62E]" />

            <div className="absolute -bottom-4 -right-4 h-32 w-32 rounded-br-3xl border-b-4 border-r-4 border-[#8B1E2D]" />

            {/* Image */}
            <div className="relative aspect-[5/4] overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 shadow-xl">

              <Image
                src="/aboutimage.webp"
                alt="Sri Maruthi Traders and Manufacturers"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />

            </div>

            {/* Image Bottom Badge */}
            <div className="absolute -bottom-6 left-5 right-5 rounded-xl border border-[#D6A62E]/30 bg-[#1B1C1E] p-5 shadow-xl sm:left-8 sm:right-8">

              <div className="flex items-center gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#D6A62E] text-[#651321]">
                  <Factory size={25} />
                </div>

                <div>
                  <h3 className="font-bold text-white">
                    Industrial Safety Solutions
                  </h3>

                  <p className="mt-1 text-xs text-white/60">
                    Quality-focused products for workplace protection
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* RIGHT COMPANY INFORMATION */}

          <div className="pt-6 lg:pt-0">

            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#D6A62E]" />

              <span className="text-xs font-extrabold uppercase tracking-[3px] text-[#8B1E2D]">
                Who We Are
              </span>
            </div>

            <h2 className="text-3xl font-extrabold leading-tight text-[#252525] sm:text-4xl">
              Your Trusted Partner in
              <span className="block text-[#8B1E2D]">
                Industrial Safety
              </span>
            </h2>

   <p className="mt-6 text-base leading-8 text-gray-600">
  Established in 2014, Sri Maruthi Traders & Manufacturers (S.M.T.)
  specializes in supplying industrial safety products, packaging
  materials, hand tools and essential workplace equipment.
  We are committed to delivering reliable products that support
  diverse industrial and business requirements.
</p>

<p className="mt-4 text-base leading-8 text-gray-600">
  With a strong focus on product quality, dependable supply
  and customer satisfaction, we strive to build lasting
  relationships with businesses and industries by providing
  practical solutions they can trust.
</p>

            {/* Highlights */}
            <div className="mt-7 space-y-4">

              {[
                "Industrial safety products",
                "Knitted gloves manufacturing",
                "Customer-focused service",
                "Commitment to product quality",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">

                  <CheckCircle2
                    size={20}
                    className="shrink-0 text-[#8B1E2D]"
                  />

                  <span className="text-sm font-semibold text-gray-700">
                    {item}
                  </span>

                </div>
              ))}

            </div>

            {/* Founder Information */}
            <div className="mt-9 border-t border-gray-200 pt-7">

              <div className="flex items-center gap-4">

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#8B1E2D] text-white">
                  <Users size={26} />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-[2px] text-[#B88919]">
                    Founder
                  </p>

                  <h3 className="mt-1 text-xl font-extrabold text-[#252525]">
                    M. Ganesan
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Sri Maruthi Traders & Manufacturers
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}

      <section className="relative overflow-hidden bg-[#F8F6F2] px-5 py-20 md:px-8 md:py-24">

        {/* Background Pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='52' viewBox='0 0 60 52' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M15 1 L30 9.5 L30 26.5 L15 35 L0 26.5 L0 9.5 Z M45 27 L60 35.5 L60 52.5 L45 61 L30 52.5 L30 35.5 Z' fill='none' stroke='%238B1E2D' stroke-width='1'/%3E%3C/svg%3E")`,
            backgroundSize: "60px 52px",
          }}
        />

        <div className="relative mx-auto max-w-7xl">

          {/* Heading */}
          <div className="mx-auto mb-14 max-w-2xl text-center">

            <div className="mb-5 flex items-center justify-center gap-3">
              <span className="h-[2px] w-10 bg-[#D6A62E]" />

              <span className="text-xs font-extrabold uppercase tracking-[3px] text-[#8B1E2D]">
                Our Strengths
              </span>

              <span className="h-[2px] w-10 bg-[#D6A62E]" />
            </div>

            <h2 className="text-3xl font-extrabold text-[#252525] sm:text-4xl">
              Why Choose{" "}
              <span className="text-[#8B1E2D]">
                Our Company?
              </span>
            </h2>

            <p className="mt-5 text-base leading-8 text-gray-500">
              We focus on quality, dependable products and
              customer satisfaction to support industrial
              workplace safety requirements.
            </p>

          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {reasons.map((reason, index) => {
              const Icon = reason.icon;

              return (
                <div
                  key={reason.title}
                  className="group rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#D6A62E] hover:shadow-xl"
                  style={{
                    animation: "fadeUp 0.6s ease-out both",
                    animationDelay: `${index * 100}ms`,
                  }}
                >

                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#8B1E2D]/10 text-[#8B1E2D] transition-all duration-300 group-hover:bg-[#8B1E2D] group-hover:text-white">
                    <Icon size={27} />
                  </div>

                  <h3 className="text-xl font-extrabold text-[#252525]">
                    {reason.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-500">
                    {reason.description}
                  </p>

                  <div className="mt-6 h-[3px] w-10 rounded-full bg-[#D6A62E] transition-all duration-300 group-hover:w-20" />

                </div>
              );
            })}

          </div>

        </div>
      </section>

      {/* ================= VISION & MISSION ================= */}

      <section className="relative overflow-hidden bg-[#1B1C1E] px-5 py-20 md:px-8 md:py-24">

        {/* Hexagon Background */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.10]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='52' viewBox='0 0 60 52' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M15 1 L30 9.5 L30 26.5 L15 35 L0 26.5 L0 9.5 Z M45 27 L60 35.5 L60 52.5 L45 61 L30 52.5 L30 35.5 Z' fill='none' stroke='%23D6A62E' stroke-width='1'/%3E%3C/svg%3E")`,
            backgroundSize: "60px 52px",
          }}
        />

        <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full bg-[#8B1E2D]/25 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">

          {/* Heading */}
          <div className="mb-14 text-center">

            <div className="mb-5 flex items-center justify-center gap-3">

              <span className="h-[2px] w-10 bg-[#D6A62E]" />

              <span className="text-xs font-extrabold uppercase tracking-[3px] text-[#D6A62E]">
                Our Purpose
              </span>

              <span className="h-[2px] w-10 bg-[#D6A62E]" />

            </div>

            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Vision & Mission
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/60">
              The principles that guide our commitment to industrial
              safety and customer satisfaction.
            </p>

          </div>

          {/* Vision & Mission Cards */}
          <div className="grid gap-8 md:grid-cols-2">

            {/* Vision */}
            <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#D6A62E]/60 hover:bg-white/[0.08] md:p-10">

              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#D6A62E]/10 blur-3xl transition-all duration-500 group-hover:bg-[#D6A62E]/20" />

              <div className="relative">

                <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D6A62E] text-[#651321]">
                  <Eye size={32} />
                </div>

                <h3 className="text-2xl font-extrabold text-white">
                  Our Vision
                </h3>

                <div className="mt-4 h-1 w-14 rounded-full bg-[#D6A62E]" />

                <p className="mt-6 text-base leading-8 text-white/70">
                  To become a trusted name in industrial safety
                  products by continuously focusing on product
                  quality, customer trust and reliable workplace
                  protection solutions.
                </p>

              </div>

            </div>

            {/* Mission */}
            <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#8B1E2D] hover:bg-white/[0.08] md:p-10">

              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#8B1E2D]/20 blur-3xl transition-all duration-500 group-hover:bg-[#8B1E2D]/35" />

              <div className="relative">

                <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#8B1E2D] text-white">
                  <Target size={32} />
                </div>

                <h3 className="text-2xl font-extrabold text-white">
                  Our Mission
                </h3>

                <div className="mt-4 h-1 w-14 rounded-full bg-[#D6A62E]" />

                <p className="mt-6 text-base leading-8 text-white/70">
                  To provide dependable industrial safety products
                  and quality-focused manufacturing solutions while
                  building lasting relationships with our customers
                  through commitment and service.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ================= CONTACT CTA ================= */}

      <section className="relative overflow-hidden bg-[#F8F6F2] px-5 py-16 md:px-8">

        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#D6A62E]/10 blur-3xl" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">

          <div>

            <span className="text-xs font-extrabold uppercase tracking-[3px] text-[#8B1E2D]">
              Let's Work Together
            </span>

            <h2 className="mt-3 text-2xl font-extrabold text-[#252525] sm:text-3xl md:text-4xl">
              Looking for Reliable Safety Products?
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-500 md:text-base">
              Get in touch with our team for product details and enquiries.
            </p>

          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#8B1E2D] px-8 py-4 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#651321] hover:shadow-xl"
          >
            Contact Us
            <ArrowRight size={19} />
          </Link>

        </div>

      </section>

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