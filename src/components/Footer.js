"use client";
import { useState, useEffect } from "react";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUp,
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
  { Icon: FaFacebookF, href: "#", label: "Facebook" },
  { Icon: FaInstagram, href: "#", label: "Instagram" },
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
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const whiteText = { color: "#FFFFFF" };
  const goldText = { color: "#FACC15" };

   

  return (
    <footer
      style={whiteText}
      className="relative bg-[#0B1018] text-white border-t-[3px] border-primary"
    >
      {/* Subtle Creative Texture & Glows */}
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

      <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-12 lg:pt-14 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1.55fr] gap-10 lg:gap-12 items-start">
          {/* =====================================
              LEFT COLUMN: LOGO, HOURS & SOCIALS
          ===================================== */}
          <div className="lg:pr-6">
            {/* Brand Logo Badge */}
            <Link href="/" className="inline-flex items-center group mb-6">
              <div className="bg-white px-4 py-2.5 rounded-xs shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5">
                {!logoError ? (
                  <img
                    src="/logo.png"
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

            <p
              style={goldText}
              className="text-xs uppercase tracking-[2.4px] font-bold mb-1.5"
            >
              Sri Maruthi Traders &amp; Manufacturers
            </p>

            <p
              style={whiteText}
              className="text-sm leading-relaxed max-w-sm mb-7"
            >
              Industrial safety items and quality knitting gloves built for
              everyday workplace protection.
            </p>

            {/* Working Hours */}
            <div className="max-w-sm">
              <h3
                style={whiteText}
                className="text-base font-bold tracking-wide mb-3"
              >
                Working Hours:
              </h3>
              <div className="flex items-center justify-between text-xs sm:text-sm py-2.5 border-y border-white/15">
                <span style={whiteText} className="font-medium">
                  Mon to Sat
                </span>
                <span
                  style={whiteText}
                  className="font-semibold tabular-nums"
                >
                  9:00 AM - 6:00 PM
                </span>
              </div>
            </div>

            {/* Social Circles */}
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
              RIGHT COLUMN: QUICK LINKS & CONTACT
          ===================================== */}
          <div className="w-full">
            <div className="grid grid-cols-1 md:grid-cols-[0.85fr_1.15fr] gap-10">
              {/* QUICK LINKS */}
              <div>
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
                        <span style={whiteText}>{item.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CONTACT US */}
              <div>
                <div className="mb-5">
                  <h3
                    style={whiteText}
                    className="text-sm font-extrabold uppercase tracking-[1.8px]"
                  >
                    Contact Us
                  </h3>
                  <span className="block w-8 h-[2px] bg-primary mt-2" />
                </div>

                <ul className="space-y-4 text-xs sm:text-[13px]">
                  <li className="flex items-start gap-3 group">
                    <span
                      style={whiteText}
                      className="w-7 h-7 rounded-sm bg-white/[0.08] border border-white/15 flex items-center justify-center group-hover:bg-primary transition-colors shrink-0 mt-0.5"
                    >
                      <Building2 size={14} />
                    </span>
                    <div>
                      <p style={whiteText} className="font-semibold">
                        Sri Maruthi Traders &amp; Manufacturers
                      </p>
                      <p style={whiteText} className="text-xs mt-0.5">
                        M. Ganesan
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3 group">
                    <span
                      style={whiteText}
                      className="w-7 h-7 rounded-sm bg-white/[0.08] border border-white/15 flex items-center justify-center group-hover:bg-primary transition-colors shrink-0 mt-0.5"
                    >
                      <MapPin size={14} />
                    </span>
                    <p style={whiteText} className="leading-relaxed">
                      No. 17, Sri Visalakshi Nagar,
                      <br />
                      TCL Back Side, Polivakkam Village,
                      <br />
                      Tiruvallur - 602 002.
                    </p>
                  </li>

                  <li className="flex items-center gap-3 group">
                    <span
                      style={whiteText}
                      className="w-7 h-7 rounded-sm bg-white/[0.08] border border-white/15 flex items-center justify-center group-hover:bg-primary transition-colors shrink-0"
                    >
                      <Phone size={14} />
                    </span>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <a
                        href="tel:9791323127"
                        style={whiteText}
                        className="hover:underline font-medium"
                      >
                        +91 97913 23127
                      </a>
                      <span style={whiteText}>/</span>
                      <a
                        href="tel:9361007155"
                        style={whiteText}
                        className="hover:underline font-medium"
                      >
                        +91 93610 07155
                      </a>
                    </div>
                  </li>

                  <li className="flex items-center gap-3 group">
                    <span
                      style={whiteText}
                      className="w-7 h-7 rounded-sm bg-white/[0.08] border border-white/15 flex items-center justify-center group-hover:bg-primary transition-colors shrink-0"
                    >
                      <Mail size={14} />
                    </span>
                    <a
                      href="mailto:srimaruthi.trd@gmail.com"
                      style={whiteText}
                      className="hover:underline break-all"
                    >
                      srimaruthi.trd@gmail.com
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================
          BOTTOM COPYRIGHT BAR
      ===================================== */}
      <div className="relative border-t border-white/15 bg-[#070B11]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-4 flex items-center justify-between gap-4">
          <p
            style={whiteText}
            className="text-[11px] uppercase tracking-[1.4px]"
          >
            Copyright &copy; {year}{" "}
            <span style={goldText} className="font-bold">
              Sri Maruthi Traders
            </span>
            . All Rights Reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            style={whiteText}
            className="w-9 h-9 rounded-full bg-primary hover:opacity-90 flex items-center justify-center shadow-md transition-all duration-300 hover:-translate-y-0.5 cursor-pointer shrink-0"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}