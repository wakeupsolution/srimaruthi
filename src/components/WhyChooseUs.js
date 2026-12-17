import {
  ShieldCheck,
  Award,
  Factory,
  Users,
  PackageCheck,
  Handshake,
  ArrowRight,
} from "lucide-react";

import Link from "next/link";

const reasons = [
  {
    number: "01",
    title: "Quality-Focused Products",
    description:
      "We focus on providing industrial safety products with attention to quality, durability and dependable performance.",
    icon: ShieldCheck,
    label: "QUALITY",
    side: "left",
  },
  {
    number: "02",
    title: "Manufacturing Expertise",
    description:
      "Our manufacturing focus includes knitted gloves and protective products designed for different workplace requirements.",
    icon: Factory,
    label: "MANUFACTURING",
    side: "right",
  },
  {
    number: "03",
    title: "Wide Product Range",
    description:
      "From knitted gloves and coated gloves to masks, ESD products and protective workwear, we offer multiple safety product categories.",
    icon: PackageCheck,
    label: "PRODUCT RANGE",
    side: "left",
  },
  {
    number: "04",
    title: "Customer Commitment",
    description:
      "We value long-term business relationships and work towards understanding and meeting our customers' product requirements.",
    icon: Handshake,
    label: "COMMITMENT",
    side: "right",
  },
  {
    number: "05",
    title: "Reliable Service",
    description:
      "We aim to provide responsive communication, product information and dependable support for our customers.",
    icon: Users,
    label: "CUSTOMER SUPPORT",
    side: "left",
  },
  {
    number: "06",
    title: "Continuous Improvement",
    description:
      "We believe in improving our products, processes and customer experience to support changing industrial safety needs.",
    icon: Award,
    label: "EXCELLENCE",
    side: "right",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-[#1B1C1E] py-20 md:py-28">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#8B1E2D]/20 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-[#D6A62E]/10 blur-3xl" />

      {/* Hexagon Background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='52' viewBox='0 0 60 52' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M15 1 L30 9.5 L30 26.5 L15 35 L0 26.5 L0 9.5 Z M45 27 L60 35.5 L60 52.5 L45 61 L30 52.5 L30 35.5 Z' fill='none' stroke='%23D6A62E' stroke-width='1'/%3E%3C/svg%3E")`,
          backgroundSize: "60px 52px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">

        {/* Heading */}
        <div className="mx-auto mb-20 max-w-3xl text-center">

          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 bg-[#D6A62E]" />

            <span className="text-xs font-extrabold uppercase tracking-[3px] text-[#D6A62E]">
              Why Choose S.M.T.
            </span>

            <span className="h-[2px] w-10 bg-[#D6A62E]" />
          </div>

          <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            Why Businesses Choose
            <span className="mt-2 block text-[#D6A62E]">
              Sri Maruthi Traders
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/60 sm:text-base">
            Our commitment to quality, manufacturing and customer
            relationships shapes the way we deliver industrial
            safety products.
          </p>

        </div>

        {/* Timeline */}
        <div className="relative mx-auto max-w-5xl">

          {/* Timeline Base Line */}
          <div className="absolute bottom-0 left-[19px] top-0 w-[2px] bg-white/10 md:left-1/2 md:-translate-x-1/2" />

          {/* Animated Timeline Line */}
          <div className="timeline-progress absolute left-[19px] top-0 w-[2px] origin-top bg-gradient-to-b from-[#8B1E2D] via-[#D6A62E] to-[#8B1E2D] md:left-1/2 md:-translate-x-1/2" />

          {reasons.map((item, index) => {
            const Icon = item.icon;
            const isLeft = item.side === "left";

            return (
              <div
                key={item.number}
                className={`timeline-item relative mb-12 flex w-full items-start md:mb-16 ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                }`}
                style={{
                  animationDelay: `${index * 150}ms`,
                }}
              >

                {/* Timeline Node */}
                <div className="absolute left-0 top-7 z-20 flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-[#1B1C1E] bg-[#D6A62E] shadow-[0_0_0_5px_rgba(214,166,46,0.15)] md:left-1/2 md:-translate-x-1/2">

                  <span className="text-[10px] font-black text-[#651321]">
                    {item.number}
                  </span>

                </div>

                {/* Left / Right Content */}
                <div
                  className={`w-full pl-16 md:w-1/2 md:pl-0 ${
                    isLeft
                      ? "md:pr-16 md:text-right"
                      : "md:pl-16 md:text-left"
                  }`}
                >

                  <div
                    className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-[#D6A62E]/60 hover:bg-white/[0.07] hover:shadow-[0_15px_50px_rgba(0,0,0,0.25)] sm:p-8 ${
                      isLeft ? "md:items-end" : ""
                    }`}
                  >

                    {/* Card Accent */}
                    <div
                      className={`absolute top-0 h-[3px] w-20 bg-gradient-to-r from-[#8B1E2D] to-[#D6A62E] ${
                        isLeft ? "right-0" : "left-0"
                      }`}
                    />

                    {/* Icon */}
                    <div
                      className={`mb-5 flex h-14 w-14 items-center justify-center rounded-xl border border-[#D6A62E]/20 bg-[#D6A62E]/10 text-[#D6A62E] transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 ${
                        isLeft ? "md:ml-auto" : ""
                      }`}
                    >
                      <Icon size={27} strokeWidth={1.8} />
                    </div>

                    {/* Label */}
                    <div
                      className={`mb-3 flex items-center gap-2 ${
                        isLeft ? "md:justify-end" : ""
                      }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#D6A62E]" />

                      <span className="text-[10px] font-extrabold tracking-[2px] text-[#D6A62E]">
                        {item.label}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-extrabold text-white transition-colors duration-300 group-hover:text-[#D6A62E] sm:text-2xl">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-4 text-sm leading-7 text-white/55">
                      {item.description}
                    </p>

                    {/* Number */}
                    <div
                      className={`mt-6 flex items-center gap-2 text-xs font-bold tracking-widest text-white/30 ${
                        isLeft ? "md:justify-end" : ""
                      }`}
                    >
                      <span>WHY S.M.T.</span>
                      <span className="text-[#D6A62E]">
                        / {item.number}
                      </span>
                    </div>

                  </div>

                </div>

              </div>
            );
          })}

        </div>

        {/* Bottom CTA */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-[#D6A62E]/20 bg-gradient-to-r from-[#8B1E2D]/30 to-[#D6A62E]/10 p-7 sm:p-10">

          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">

            <div>
              <h3 className="text-xl font-extrabold text-white sm:text-2xl">
                Looking for Reliable Safety Products?
              </h3>

              <p className="mt-2 text-sm leading-7 text-white/60">
                Connect with our team to discuss your industrial safety requirements.
              </p>
            </div>

            <Link
              href="/contact"
              className="group inline-flex shrink-0 items-center gap-3 rounded-md bg-[#D6A62E] px-7 py-4 text-sm font-extrabold text-[#651321] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F1D27B]"
            >
              Contact Our Team

              <ArrowRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

          </div>

        </div>

      </div>

      {/* Bottom Brand Line */}
      <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#8B1E2D] via-[#D6A62E] to-[#8B1E2D]" />

    </section>
  );
}