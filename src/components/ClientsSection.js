import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Handshake } from "lucide-react";

const clients = [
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

export default function ClientsSection() {
  // Duplicate logos for seamless infinite scrolling
  const carouselClients = [...clients, ...clients];

  return (
    <section className="relative overflow-hidden bg-white py-20 md:py-24">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-[#D6A62E]/10 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-[#8B1E2D]/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">

        {/* Section Heading */}
        <div className="mb-12 text-center">

          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 bg-[#D6A62E]" />

            <span className="text-xs font-extrabold uppercase tracking-[3px] text-[#8B1E2D]">
              Our Valued Clients
            </span>

            <span className="h-[2px] w-10 bg-[#D6A62E]" />
          </div>

          <h2 className="text-3xl font-extrabold leading-tight text-[#252525] sm:text-4xl lg:text-5xl">
            Trusted By Our{" "}
            <span className="text-[#8B1E2D]">
              Clients
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
            We value the trust and relationships we build with our
            customers and business partners. Every partnership
            inspires us to deliver better products and service.
          </p>

        </div>

        {/* Infinite Logo Carousel */}
        <div className="relative">

          {/* Left Fade */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-24" />

          {/* Right Fade */}
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-24" />

          <div className="overflow-hidden py-5">

            <div className="clients-marquee flex w-max">

              {carouselClients.map((logo, index) => (

                <div
                  key={`${logo}-${index}`}
                  className={`group mx-3 flex h-28 w-40 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:mx-4 sm:h-36 sm:w-52 ${
                    index % 2 === 0
                      ? "border-[#8B1E2D]/20 hover:border-[#8B1E2D]"
                      : "border-[#D6A62E]/40 hover:border-[#D6A62E]"
                  }`}
                >

                  <div className="relative h-full w-full">

                    <Image
                      src={logo}
                      alt={`Client logo ${(index % clients.length) + 1}`}
                      fill
                      sizes="208px"
                      className="object-contain transition-transform duration-500 group-hover:scale-110"
                    />

                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>

        {/* Bottom Information */}
        <div className="mt-10 flex flex-col items-center justify-between gap-5 border-t border-gray-100 pt-8 sm:flex-row">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#8B1E2D]/10 text-[#8B1E2D]">
              <Handshake size={23} />
            </div>

            <div>
              <h3 className="text-sm font-extrabold text-[#252525]">
                Building Strong Partnerships
              </h3>

              <p className="mt-1 text-xs text-gray-500">
                Thank you for being part of our journey.
              </p>
            </div>

          </div>

          <Link
            href="/clients"
            className="group inline-flex items-center gap-2 text-sm font-bold text-[#8B1E2D] transition-colors duration-300 hover:text-[#D6A62E]"
          >
            View All Clients

            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>

        </div>

      </div>

      {/* Bottom Brand Line */}
      <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#8B1E2D] via-[#D6A62E] to-[#8B1E2D]" />

    </section>
  );
}