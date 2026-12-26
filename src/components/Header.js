"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import {
  Phone,
  Mail,
  Clock,
  Menu,
  X,
  Download,
  ArrowUpRight,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

/* =====================================
   NAVIGATION DATA
===================================== */

const navigation = [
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

/* =====================================
   HEADER COMPONENT
===================================== */

export default function Header() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const progressRef = useRef(null);
  const pathname = usePathname();

  /* =====================================
     OPTIMIZED SCROLL HANDLER
  ===================================== */

  useEffect(() => {
    let ticking = false;
    let compact = window.scrollY > 100;

    setIsScrolled(compact);

    const handleScroll = () => {
      if (ticking) return;

      ticking = true;

      window.requestAnimationFrame(() => {
        const currentScroll = window.scrollY;

        // Scroll down: compact header after 100px
        if (!compact && currentScroll > 100) {
          compact = true;
          setIsScrolled(true);
        }

        // Scroll up: restore full header below 30px
        else if (compact && currentScroll < 30) {
          compact = false;
          setIsScrolled(false);
        }

        // Calculate scroll progress
        const docHeight =
          document.documentElement.scrollHeight -
          document.documentElement.clientHeight;

        const progress =
          docHeight > 0
            ? Math.min(currentScroll / docHeight, 1)
            : 0;

        // Update progress directly without React re-render
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${progress})`;
        }

        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* =====================================
     MOBILE BODY SCROLL LOCK
  ===================================== */

  useEffect(() => {
    document.body.style.overflow = mobileMenu ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenu]);

  /* =====================================
     CLOSE MOBILE MENU ON ROUTE CHANGE
  ===================================== */

  useEffect(() => {
    setMobileMenu(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white transition-[background-color,box-shadow] duration-300 ease-in-out ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-[0_10px_35px_-10px_rgba(0,0,0,0.12)]"
          : "shadow-sm"
      }`}
    >
      {/* =====================================
          1. TOP INFORMATION BAR
      ===================================== */}

      <div
        className={`relative hidden overflow-hidden bg-primary text-white transition-[max-height,opacity] duration-300 ease-in-out md:block ${
          isScrolled
            ? "max-h-0 opacity-0 pointer-events-none"
            : "max-h-28 opacity-100"
        }`}
      >
        {/* Diagonal Pattern */}

        <div
          className="absolute inset-0 pointer-events-none opacity-[0.07]"
          style={{
            backgroundImage: `repeating-linear-gradient(
              -45deg,
              #ffffff 0px,
              #ffffff 1px,
              transparent 1px,
              transparent 12px
            )`,
          }}
        />

        {/* Dark Left Wedge */}

        <div className="absolute inset-y-0 left-0 w-[40%] bg-[#1B1C1E] hidden lg:block [clip-path:polygon(0_0,92%_0,85%_100%,0_100%)] border-r-2 border-secondary/40" />

        <div className="relative max-w-[1600px] mx-auto px-5 lg:px-10">
          <div
            className={`flex flex-col lg:flex-row items-center justify-between gap-2 overflow-hidden transition-[padding] duration-300 ${
              isScrolled ? "py-0" : "min-h-[46px] py-2"
            }`}
          >
            {/* Brand Tagline */}

            <div className="flex items-center gap-2.5 text-xs sm:text-[13px]">
              <span className="inline-flex items-center gap-1.5 bg-secondary/15 border border-secondary/30 text-secondary px-2.5 py-0.5 font-extrabold tracking-widest uppercase text-[11px]">
                <ShieldCheck size={13} />
                S.M.T.
              </span>

              <span className="font-medium tracking-wide text-white/95">
                Welcome to Sri Maruthi Traders & Manufacturers
              </span>
            </div>

            {/* Working Hours */}

            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              <div className="flex items-center gap-2 text-xs sm:text-[13px]">
                <Clock
                  size={15}
                  className="text-secondary"
                />

                <span className="text-white/75">
                  Working Hours:
                </span>

                <span className="font-bold text-white whitespace-nowrap">
                  Mon – Sat
                </span>

                <span className="text-secondary font-bold whitespace-nowrap">
                  8:00 AM – 8:00 PM
                </span>
              </div>

              <div className="hidden sm:block w-px h-4 bg-white/25" />

              {/* Social Icons */}

              <div className="flex items-center gap-3.5">
                {socials.map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-secondary hover:text-primary hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <Icon size={13} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================
          2. MAIN HEADER
      ===================================== */}

      <div className="max-w-[1600px] mx-auto px-5 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-[270px_1fr] lg:grid-cols-[315px_1fr]">

          {/* LEFT LOGO SECTION */}

          <div
            className={`relative flex items-center justify-between md:justify-start transition-[min-height] duration-300 ease-in-out ${
              isScrolled
                ? "min-h-[76px] lg:min-h-[84px]"
                : "min-h-[95px] md:min-h-[120px] lg:min-h-[142px]"
            }`}
          >
            {/* Angled Background */}

            <div className="absolute inset-y-0 left-[-80px] right-[-40px] bg-gradient-to-br from-[#F7F5F0] via-[#F2EFE9] to-[#EAE5DC] hidden md:block [clip-path:polygon(0_0,100%_0,85%_100%,0_100%)]" />

            {/* Dot Pattern */}

            <div
              className="absolute inset-y-0 left-[-80px] right-[-40px] opacity-40 hidden md:block [clip-path:polygon(0_0,100%_0,85%_100%,0_100%)]"
              style={{
                backgroundImage:
                  "radial-gradient(#8b1e2d 0.75px, transparent 0.75px)",
                backgroundSize: "14px 14px",
              }}
            />

            {/* Gold Trim */}

            <div className="absolute top-0 right-[1%] h-full w-[3px] bg-secondary -skew-x-[24deg] hidden md:block shadow-sm" />

            {/* Maroon Trim */}

            <div className="absolute top-0 right-[3.5%] h-full w-[1px] bg-primary/25 -skew-x-[24deg] hidden md:block" />

            {/* Logo */}

            <Link
              href="/"
              className="relative z-10 group flex items-center justify-center py-2 px-3"
            >
              <Image
                src="/Logo.png"
                alt="Sri Maruthi Traders & Manufacturers"
                width={500}
                height={180}
                priority
                className={`h-auto max-w-full object-contain transition-[width] duration-300 ease-in-out ${
                  isScrolled
                    ? "w-[230px] md:w-[260px] lg:w-[285px] xl:w-[300px]"
                    : "w-[250px] md:w-[285px] lg:w-[315px] xl:w-[335px]"
                }`}
              />
            </Link>

            {/* Mobile Controls */}

            <div className="flex md:hidden items-center gap-3">
              <a
                href="tel:+919791323127"
                aria-label="Call Now"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-primary/10 text-primary active:scale-95 transition-transform"
              >
                <Phone size={18} />
              </a>

              <button
                onClick={() => setMobileMenu(!mobileMenu)}
                aria-label="Toggle navigation"
                aria-expanded={mobileMenu}
                className="relative w-11 h-11 flex items-center justify-center bg-primary text-white overflow-hidden active:scale-95 transition-all"
              >
                <span className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-secondary" />

                <span className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-secondary" />

                {mobileMenu ? (
                  <X size={22} />
                ) : (
                  <Menu size={22} />
                )}
              </button>
            </div>
          </div>

          {/* RIGHT HEADER CONTENT */}

          <div className="hidden md:flex flex-col justify-center">

            {/* CONTACT INFORMATION */}

            <div
              className={`flex items-center justify-end gap-5 lg:gap-8 border-b border-gray-200/80 overflow-hidden transition-[max-height,min-height,opacity] duration-300 ease-in-out ${
                isScrolled
                  ? "max-h-0 min-h-0 opacity-0 border-transparent"
                  : "max-h-[92px] min-h-[82px] opacity-100"
              }`}
            >
              {/* Primary Phone */}

              <a
                href="tel:+919791323127"
                className="flex items-center gap-3 group"
              >
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#F8F5F2] border border-gray-200/80 group-hover:bg-primary group-hover:border-primary group-hover:scale-105 transition-all duration-300">
                  <Phone
                    size={17}
                    className="text-primary group-hover:text-secondary transition-colors"
                  />
                </div>

                <div>
                  <p className="text-[10px] text-gray-500 uppercase tracking-[1.6px] font-bold">
                    Sales & Support
                  </p>

                  <p className="text-sm font-extrabold text-gray-900 group-hover:text-primary transition-colors">
                    +91 97913 23127
                  </p>
                </div>
              </a>

              {/* Secondary Phone */}

              <a
                href="tel:+919159567785"
                className="hidden xl:flex items-center gap-3 group"
              >
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#F8F5F2] border border-gray-200/80 group-hover:bg-primary group-hover:border-primary group-hover:scale-105 transition-all duration-300">
                  <Phone
                    size={17}
                    className="text-primary group-hover:text-secondary transition-colors"
                  />
                </div>

                <div>
                  <p className="text-[10px] text-gray-500 uppercase tracking-[1.6px] font-bold">
                    Alternate Line
                  </p>

                  <p className="text-sm font-extrabold text-gray-900 group-hover:text-primary transition-colors">
                    +91 91595 67785
                  </p>
                </div>
              </a>

              {/* Email */}

              <a
                href="mailto:srimaruthi.trd@gmail.com"
                className="flex items-center gap-3 group"
              >
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#F8F5F2] border border-gray-200/80 group-hover:bg-primary group-hover:border-primary group-hover:scale-105 transition-all duration-300">
                  <Mail
                    size={17}
                    className="text-primary group-hover:text-secondary transition-colors"
                  />
                </div>

                <div>
                  <p className="text-[10px] text-gray-500 uppercase tracking-[1.6px] font-bold">
                    Email Inquiry
                  </p>

                  <p className="text-sm font-extrabold text-gray-900 group-hover:text-primary transition-colors">
                    srimaruthi.trd@gmail.com
                  </p>
                </div>
              </a>

              {/* Brochure */}

              <a
                href="/brochure.pdf"
                download
                className="relative overflow-hidden group flex items-center gap-2.5 bg-[#1B1C1E] text-white px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider transition-all duration-300 hover:shadow-[0_10px_25px_rgba(0,0,0,0.2)]"
              >
                <span className="absolute inset-0 bg-secondary -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />

                <Download
                  size={16}
                  className="relative z-10 text-secondary group-hover:text-primary transition-colors"
                />

                <span className="relative z-10 whitespace-nowrap group-hover:text-primary transition-colors">
                  Brochure
                </span>
              </a>
            </div>

            {/* NAVIGATION ROW */}

            <div
              className={`flex items-center justify-between pl-6 lg:pl-18 transition-[min-height] duration-300 ease-in-out ${
                isScrolled ? "min-h-[67px]" : "min-h-[65px]"
              }`}
            >
              {/* Navigation */}

              <nav className="flex items-center gap-1 lg:gap-2">
                {navigation.map((item) => {
                  const isActive = pathname === item.href;

                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`relative group flex items-center px-4 lg:px-6 py-4 text-sm lg:text-[15px] font-bold tracking-wide transition-colors duration-300 whitespace-nowrap ${
                        isActive
                          ? "text-primary"
                          : "text-[#2A2A2A] hover:text-primary"
                      }`}
                    >
                      {/* Top Gold Notch */}

                      <span
                        className={`absolute top-0 left-1/2 -translate-x-1/2 h-[3px] bg-secondary transition-all duration-300 ${
                          isActive ? "w-7" : "w-0 group-hover:w-7"
                        }`}
                      />

                      {/* Background Hover */}

                      <span
                        className={`absolute inset-x-1 inset-y-1.5 rounded-sm transition-colors duration-300 ${
                          isActive
                            ? "bg-primary/[0.06]"
                            : "bg-transparent group-hover:bg-primary/[0.04]"
                        }`}
                      />

                      {/* Link Text */}

                      <span className="relative z-10 flex items-center gap-1.5">
                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                        )}

                        {item.name}
                      </span>

                      {/* Bottom Line */}

                      <span
                        className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[2.5px] bg-primary transition-all duration-300 ${
                          isActive ? "w-4/5" : "w-0 group-hover:w-4/5"
                        }`}
                      />
                    </Link>
                  );
                })}
              </nav>

              {/* Get In Touch */}

              <Link
                href="/contact-us"
                className="group relative flex items-center gap-4 overflow-hidden bg-primary px-6 py-3 text-white transition-all duration-300 hover:shadow-[0_12px_28px_rgba(139,30,45,0.32)]"
              >
                {/* Gold Overlay */}

                <span className="absolute inset-0 bg-secondary -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />

                {/* Shimmer */}

                <span className="absolute inset-0 -translate-x-full group-hover:animate-[shimmerSweep_1.2s_ease-in-out] bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />

                {/* Text */}

                <span className="relative z-10 flex flex-col text-left">
                  <span className="text-[10px] uppercase tracking-[2px] font-semibold text-white/75 group-hover:text-primary/80 transition-colors">
                    Request Quote
                  </span>

                  <span className="text-sm font-extrabold tracking-wide group-hover:text-primary transition-colors whitespace-nowrap">
                    Get In Touch
                  </span>
                </span>

                {/* Icon */}

                <span className="relative z-10 flex items-center justify-center w-9 h-9 bg-white/10 border border-white/25 group-hover:bg-primary group-hover:border-primary transition-all duration-300">
                  <ArrowUpRight
                    size={18}
                    className="text-white group-hover:text-secondary transition-transform duration-300 group-hover:rotate-45"
                  />
                </span>

                {/* Corner Brackets */}

                <span className="absolute right-0 top-0 w-2.5 h-2.5 border-t-2 border-r-2 border-secondary group-hover:border-primary transition-colors" />

                <span className="absolute left-0 bottom-0 w-2.5 h-2.5 border-b-2 border-l-2 border-secondary group-hover:border-primary transition-colors" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================
          3. SCROLL PROGRESS BAR
      ===================================== */}

      <div className="relative h-[3px] w-full bg-gray-200 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary/60 to-primary opacity-40" />

        <div
          ref={progressRef}
          className="absolute inset-0 origin-left bg-gradient-to-r from-primary via-secondary to-primary"
          style={{
            transform: "scaleX(0)",
            willChange: "transform",
          }}
        />
      </div>

      {/* =====================================
          4. MOBILE MENU
      ===================================== */}

      {/* Backdrop */}

      <div
        onClick={() => setMobileMenu(false)}
        className={`fixed inset-0 top-[79px] bg-black/50 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300 ${
          mobileMenu
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Drawer */}

      <div
        className={`fixed inset-x-0 top-[79px] z-50 md:hidden bg-white shadow-2xl border-t border-gray-100 transition-all duration-300 ease-in-out overflow-y-auto max-h-[calc(100vh-79px)] ${
          mobileMenu
            ? "translate-y-0 opacity-100"
            : "-translate-y-6 opacity-0 pointer-events-none"
        }`}
      >
        {/* Mobile Navigation */}

        <nav className="px-5 py-3 divide-y divide-gray-100">
          {navigation.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenu(false)}
                className={`flex items-center justify-between py-4 text-[15px] font-bold transition-colors duration-300 ${
                  isActive
                    ? "text-primary"
                    : "text-gray-800 hover:text-primary"
                }`}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={`w-1.5 h-5 ${
                      isActive ? "bg-primary" : "bg-secondary"
                    }`}
                  />

                  {item.name}
                </span>

                <ChevronRight
                  size={18}
                  className={isActive ? "text-primary" : "text-gray-400"}
                />
              </Link>
            );
          })}
        </nav>

        {/* Mobile Contact Card */}

        <div className="bg-[#F7F5F0] px-5 py-6 space-y-4 border-t border-gray-200/70">
          <p className="text-[11px] font-extrabold uppercase tracking-[2px] text-gray-500">
            Quick Connect
          </p>

          <div className="grid grid-cols-1 gap-3">
            <a
              href="tel:+919791323127"
              className="flex items-center gap-3 bg-white p-3 border border-gray-200/80 text-sm font-bold text-gray-900"
            >
              <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                <Phone size={15} />
              </span>

              +91 97913 23127
            </a>

            <a
              href="tel:9361007155"
              className="flex items-center gap-3 bg-white p-3 border border-gray-200/80 text-sm font-bold text-gray-900"
            >
              <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                <Phone size={15} />
              </span>

              +91 91595 67781
            </a>

            <a
              href="mailto:srimaruthi.trd@gmail.com"
              className="flex items-center gap-3 bg-white p-3 border border-gray-200/80 text-sm font-bold text-gray-900"
            >
              <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                <Mail size={15} />
              </span>

              srimaruthi.trd@gmail.com
            </a>
          </div>

          {/* Mobile Buttons */}

          <div className="grid grid-cols-2 gap-3 pt-1">
            <a
              href="/brochure.pdf"
              download
              className="flex items-center justify-center gap-2 bg-[#1B1C1E] text-white py-3.5 px-3 text-xs font-extrabold uppercase tracking-wider"
            >
              <Download size={15} className="text-secondary" />
              Brochure
            </a>

            <Link
              href="/contact-us"
              onClick={() => setMobileMenu(false)}
              className="flex items-center justify-center gap-2 bg-primary text-white py-3.5 px-3 text-xs font-extrabold uppercase tracking-wider"
            >
              Get Quote
              <ArrowUpRight size={15} className="text-secondary" />
            </Link>
          </div>

          {/* Mobile Socials */}

          <div className="flex items-center justify-between pt-4 border-t border-gray-200">
            <span className="text-xs font-semibold text-gray-500">
              Follow S.M.T.
            </span>

            <div className="flex items-center gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* =====================================
          5. ANIMATIONS
      ===================================== */}

      <style jsx global>{`
        @keyframes shimmerSweep {
          0% {
            transform: translateX(-100%);
          }

          100% {
            transform: translateX(100%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          header,
          header *,
          header *::before,
          header *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </header>
  );
}