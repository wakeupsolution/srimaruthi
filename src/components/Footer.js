"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  Building2,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

/* =====================================
   LINKS & SOCIALS
===================================== */

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Products", href: "/products" },
  { name: "Clients", href: "/clients" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact Us", href: "/contact" },
];

const socials = [
  { Icon: FaFacebookF, href: "https://www.facebook.com/ganesan.muthiaya.9?rdid=u5aJvV9d9Wwd2QUu&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1Ex4NjbEAg%2F#", label: "Facebook" },
  { Icon: FaInstagram, href: "https://www.instagram.com/sri_maruthi_mfs?gwpx=Mmc1N3dibWd1emhz", label: "Instagram" },
  { Icon: FaLinkedinIn, href: "#", label: "LinkedIn" },
  { Icon: FaYoutube, href: "#", label: "YouTube" },
];

export default function Footer() {
  const [logoError, setLogoError] = useState(false);
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const whiteText = { color: "#FFFFFF" };
  const goldText = { color: "#FACC15" };

  return (
    <footer
      style={whiteText}
      className="relative bg-[#0B1018] text-white border-t-[3px] border-primary overflow-hidden"
    >
      {/* =====================================
          BACKGROUND TEXTURE
      ===================================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.65) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="absolute -bottom-32 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-[130px]" />

        <div className="absolute top-10 right-10 w-80 h-80 rounded-full bg-secondary/[0.07] blur-[120px]" />
      </div>

      {/* =====================================
          MAIN FOOTER
      ===================================== */}

      <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-12 lg:pt-14 pb-10">

        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1.55fr] gap-10 lg:gap-12 items-start">

          {/* =====================================
              LEFT COLUMN
              LOGO, DESCRIPTION, HOURS, SOCIALS
          ===================================== */}

          <div className="lg:pr-6">

            {/* LOGO */}

            <Link
              href="/"
              className="inline-flex items-center group mb-6"
            >
              <div className="bg-white px-4 py-2.5 rounded-xs shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5">

                {!logoError ? (
                  <img
                    src="/Logo.webp"
                    alt="Sri Maruthi Traders & Manufacturers"
                    onError={() => setLogoError(true)}
                    className="w-[175px] sm:w-[190px] h-auto object-contain block"
                  />
                ) : (
                  <span
                    className="text-sm font-extrabold tracking-wide block"
                    style={{ color: "#0B1018" }}
                  >
                    SRI MARUTHI TRADERS
                  </span>
                )}

              </div>
            </Link>

            {/* COMPANY NAME */}

            <p
              style={goldText}
              className="text-xs uppercase tracking-[2.4px] font-bold mb-1.5"
            >
              Sri Maruthi Traders &amp; Manufacturers
            </p>

            {/* DESCRIPTION */}

            <p
              style={whiteText}
              className="text-sm leading-relaxed max-w-sm mb-7"
            >
              Industrial safety items and quality knitting gloves built for
              everyday workplace protection.
            </p>

            {/* WORKING HOURS */}

            <div className="max-w-sm">

              <h3
                style={whiteText}
                className="text-base font-bold tracking-wide mb-3"
              >
                Working Hours:
              </h3>

              <div className="flex items-center justify-between gap-3 text-xs sm:text-sm py-2.5 border-y border-white/15">

                <span
                  style={whiteText}
                  className="font-medium"
                >
                  Mon to Sat
                </span>

                <span
                  style={whiteText}
                  className="font-semibold tabular-nums"
                >
                  8:00 AM - 8:00 PM
                </span>

              </div>
            </div>

            {/* SOCIAL MEDIA */}

            <div className="flex items-center gap-3 mt-6">

              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={whiteText}
                  className="w-9 h-9 rounded-full bg-white/[0.08] border border-white/15 flex items-center justify-center hover:bg-primary hover:border-primary hover:-translate-y-1 transition-all duration-300"
                >
                  <Icon size={14} />
                </a>
              ))}

            </div>

          </div>

          {/* =====================================
              RIGHT COLUMN
              QUICK LINKS & CONTACT
          ===================================== */}

          <div className="w-full min-w-0">

            <div className="grid grid-cols-1 md:grid-cols-[0.85fr_1.15fr] gap-9 md:gap-10">

              {/* =====================================
                  QUICK LINKS
              ===================================== */}

              <div className="min-w-0">

                <div className="mb-5">

                  <h3
                    style={whiteText}
                    className="text-sm font-extrabold uppercase tracking-[1.8px]"
                  >
                    Quick Links
                  </h3>

                  <span className="block w-8 h-[2px] bg-primary mt-2" />

                </div>

                <ul className="space-y-3.5">

                  {quickLinks.map((item) => (
                    <li key={item.name}>

                      <Link
                        href={item.href}
                        style={whiteText}
                        className="group inline-flex items-center gap-2.5 text-xs sm:text-[13px] hover:opacity-80 transition-opacity"
                      >

                        <ArrowRight
                          size={13}
                          style={whiteText}
                          className="group-hover:translate-x-1 transition-transform duration-300 shrink-0"
                        />

                        <span style={whiteText}>
                          {item.name}
                        </span>

                      </Link>

                    </li>
                  ))}

                </ul>

              </div>

              {/* =====================================
                  CONTACT US
              ===================================== */}

              <div className="min-w-0">

                <div className="mb-5">

                  <h3
                    style={whiteText}
                    className="text-sm font-extrabold uppercase tracking-[1.8px]"
                  >
                    Contact Us
                  </h3>

                  <span className="block w-8 h-[2px] bg-primary mt-2" />

                </div>

                <ul className="space-y-5 text-xs sm:text-[13px]">

                  {/* COMPANY DETAILS */}

                  <li className="flex items-start gap-3">

                    <span
                      style={whiteText}
                      className="w-8 h-8 rounded-sm bg-white/[0.08] border border-white/15 flex items-center justify-center shrink-0 mt-0.5"
                    >
                      <Building2 size={15} />
                    </span>

                    <div className="min-w-0 pt-1">

                      <p
                        style={whiteText}
                        className="font-semibold leading-relaxed"
                      >
                        Sri Maruthi Traders &amp; Manufacturers
                      </p>

                      <p
                        style={whiteText}
                        className="text-xs mt-1"
                      >
                        M. Ganesan
                      </p>

                    </div>

                  </li>

                  {/* ADDRESS */}

                  <li className="flex items-start gap-3">

                    <span
                      style={whiteText}
                      className="w-8 h-8 rounded-sm bg-white/[0.08] border border-white/15 flex items-center justify-center shrink-0 mt-0.5"
                    >
                      <MapPin size={15} />
                    </span>

                    <p
                      style={whiteText}
                      className="leading-6 min-w-0 pt-1"
                    >
                      No. 17, Sri Visalakshi Nagar,
                      <br />
                      TCL Back Side, Polivakkam Village,
                      <br />
                      Tiruvallur - 602 002.
                    </p>

                  </li>

                  {/* PHONE NUMBERS */}

                  <li className="flex items-start gap-3">

                    <span
                      style={whiteText}
                      className="w-8 h-8 rounded-sm bg-white/[0.08] border border-white/15 flex items-center justify-center shrink-0 mt-0.5"
                    >
                      <Phone size={15} />
                    </span>

                    <div className="flex flex-col gap-2 min-w-0 pt-1">

                      <a
                        href="tel:+919791323127"
                        style={whiteText}
                        className="hover:underline font-medium"
                      >
                        +91 97913 23127
                      </a>

                      <a
                        href="tel:+919159567785"
                        style={whiteText}
                        className="hover:underline font-medium"
                      >
                        +91 91595 67785
                      </a>

                    </div>

                  </li>

                  {/* EMAIL ADDRESSES */}

                  <li className="flex items-start gap-3">

                    <span
                      style={whiteText}
                      className="w-8 h-8 rounded-sm bg-white/[0.08] border border-white/15 flex items-center justify-center shrink-0 mt-0.5"
                    >
                      <Mail size={15} />
                    </span>

                    <div className="flex flex-col gap-2 min-w-0 pt-1">

                      <a
                        href="mailto:srimaruthi.trd@gmail.com"
                        style={whiteText}
                        className="hover:underline break-all leading-relaxed"
                      >
                        srimaruthi.trd@gmail.com
                      </a>

                      <a
                        href="mailto:aswinpandi006@gmail.com"
                        style={whiteText}
                        className="hover:underline break-all leading-relaxed"
                      >
                        aswinpandi006@gmail.com
                      </a>

                    </div>

                  </li>

                </ul>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* =====================================
          COPYRIGHT BAR
      ===================================== */}

      <div className="relative border-t border-white/15 bg-[#070B11]">

        <div className="mx-auto flex max-w-[1440px] flex-col sm:flex-row items-center justify-center sm:justify-between gap-3 px-5 py-5 sm:px-8 lg:px-12 text-center sm:text-left">

          {/* COPYRIGHT */}

          <p
            style={whiteText}
            className="text-[10px] uppercase tracking-[1px] sm:text-[11px] sm:tracking-[1.4px] leading-relaxed"
          >
            Copyright &copy; {year}{" "}

            <span
              style={goldText}
              className="font-bold"
            >
              Sri Maruthi Traders &amp; Manufacturers
            </span>

            . All Rights Reserved.
          </p>

          {/* DESIGNED BY */}

          <div className="flex shrink-0 items-center gap-2">

            <span className="text-[10px] text-white/60 sm:text-xs">
              Designed by
            </span>

            <Image
              src="/wakeup.png"
              alt="WakeUp Solution"
              width={110}
              height={35}
              className="h-7 w-auto object-contain"
            />

          </div>

        </div>

      </div>

    </footer>
  );
}