"use client";

import { useState } from "react";

import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  Send,
  MessageCircle,
  CheckCircle2,
  Building2,
} from "lucide-react";
import  { handleSubmit } from "../lib/handleSubmit"
/* =========================================
   CONTACT DETAILS
========================================= */

const contactCards = [
  {
    icon: Phone,
    title: "Call Us",
    subtitle: "Talk to our team",

    details: [
      {
        text: "+91 97913 23127",
        href: "tel:+919791323127",
      },
      {
        text: "+91 91595 67785",
        href: "tel:+919159567785",
      },
    ],

    action: "Call Now",
    link: "tel:+919791323127",
  },

  {
    icon: Mail,
    title: "Email Address",
    subtitle: "Send your enquiry",

    details: [
      {
        text: "srimaruthi.trd@gmail.com",
        href: "mailto:srimaruthi.trd@gmail.com",
      },
      {
        text: "aswinpandi006@gmail.com",
        href: "mailto:aswinpandi006@gmail.com",
      },
    ],

    action: "Send Email",
    link: "mailto:srimaruthi.trd@gmail.com,aswinpandi006@gmail.com",
  },

  {
    icon: MapPin,
    title: "Office Address",
    subtitle: "Visit our office",

    details: [
      {
        text: "No. 17, Sri Visalakshi Nagar,",
      },
      {
        text: "TCL Company Back Side,",
      },
      {
        text: "Polivakkam Village, Tiruvallur.",
      },
      {
        text: "Tamil Nadu, India.",
      },
    ],

    action: "Office Directions",

    link: "https://www.google.com/maps/search/?api=1&query=No+17+Sri+Visalakshi+Nagar+TCL+Company+Back+Side+Polivakkam+Village+Tiruvallur+Tamil+Nadu",
  },

  {
    icon: Building2,
    title: "Factory Address",
    subtitle: "Our manufacturing location",

    details: [
      {
        text: "No. 41, Rajiv Kanthi Nagar,",
      },
      {
        text: "Athigathur Village,",
      },
      {
        text: "Melnalathur Road, Tiruvallur.",
      },
      {
        text: "Tamil Nadu, India.",
      },
    ],

    action: "Factory Directions",

    link: "https://www.google.com/maps/search/?api=1&query=No+41+Rajiv+Kanthi+Nagar+Athigathur+Village+Melnalathur+Road+Tiruvallur+Tamil+Nadu",
  },
];


/* =========================================
   GOOGLE MAPS
========================================= */

const officeMap =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.2531629504997!2d79.8924219!3d13.083135399999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a529124ddbd08dd%3A0x6e396bb43b4337e7!2sSri%20maruthi%20gloves%20house!5e0!3m2!1sen!2sin!4v1797505223368!5m2!1sen!2sin";

export const metadata = {
  title: "Contact Us | Sri Maruthi Traders & Manufacturers",

  description:
    "Contact Sri Maruthi Traders & Manufacturers for industrial safety products, safety gloves, protective equipment and business enquiries.",

  alternates: {
    canonical: "https://srimaruthitrades.com/contact",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Contact Sri Maruthi Traders & Manufacturers",
    description:
      "Get in touch with us for industrial safety products and business enquiries.",
    url: "https://srimaruthitrades.com/contact",
    siteName: "Sri Maruthi Traders & Manufacturers",
    type: "website",
  },
};




/* =========================================
   CONTACT PAGE
========================================= */

export default function ContactPage() {

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);


  /* =========================================
     FORM INPUT CHANGE
  ========================================= */

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };


  /* =========================================
     WHATSAPP FORM SUBMISSION
  ========================================= */

  


  return (

    <main className="overflow-hidden bg-[#F8F7F5]">


      {/* =========================================
          HERO SECTION
      ========================================= */}

      <section
        className="relative flex min-h-[400px] w-full items-center overflow-hidden bg-[#1B1C1E] bg-cover bg-center bg-no-repeat py-16 sm:py-20"
        style={{
          backgroundImage: "url('/alterimage.webp')",
          backgroundPosition: "center",
        }}
      >

        {/* Dark Overlay */}

        <div className="absolute inset-0 bg-gradient-to-r from-[#1B1C1E]/95 via-[#1B1C1E]/80 to-[#1B1C1E]/30" />


        {/* Bottom Shadow */}

        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10" />


        {/* Maroon Glow */}

        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 animate-pulse rounded-full bg-[#8B1E2D]/15 blur-3xl" />


        {/* Bottom Brand Line */}

        <div className="absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-[#8B1E2D] via-[#D6A62E] to-[#8B1E2D]" />


        {/* Content */}

        <div className="container-custom relative z-10">

          <div className="max-w-3xl animate-[fadeUp_0.8s_ease-out_both]">

            {/* Label */}

            <div className="mb-5 flex items-center gap-3">

              <span className="h-[2px] w-12 bg-[#D6A62E]" />

              <span className="text-xs font-extrabold uppercase tracking-[3px] text-[#D6A62E]">
                Get In Touch
              </span>

            </div>


            {/* Heading */}

            <h1 className="!mb-0 !text-white text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">

              Contact Us

            </h1>


            {/* Description */}

            <p className="mt-5 max-w-2xl text-base leading-8 !text-white/80 sm:text-lg">

              Have questions about our industrial safety products?
              Contact our team for product details, pricing,
              bulk orders and business enquiries.

            </p>


            {/* Highlights */}

            <div className="mt-7 flex flex-wrap gap-3">

              {[
                "Product Enquiries",
                "Bulk Orders",
                "Business Partnerships",
              ].map((item) => (

                <span
                  key={item}
                  className="rounded-full border border-white/20 bg-black/20 px-4 py-2 text-xs font-semibold text-white/80 backdrop-blur-sm transition-all duration-300 hover:border-[#D6A62E]"
                >
                  {item}
                </span>

              ))}

            </div>

          </div>

        </div>

      </section>



      {/* =========================================
          FOUR CONTACT CARDS
      ========================================= */}

      <section className="relative z-20 -mt-8 pb-12 sm:-mt-10 sm:pb-16">

        <div className="container-custom">

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

            {contactCards.map((card, index) => {

              const Icon = card.icon;

              return (

                <div
                  key={card.title}
                  style={{
                    animationDelay: `${index * 120}ms`,
                  }}
                  className="group relative flex flex-col overflow-hidden border border-[#E8E3DE] bg-white p-6 shadow-[0_10px_35px_rgba(0,0,0,0.05)] transition-all duration-500 hover:-translate-y-2 hover:border-[#D6A62E] hover:shadow-[0_20px_45px_rgba(139,30,45,0.12)] sm:p-7 animate-[fadeUp_0.8s_ease-out_both]"
                >

                  {/* Icon and Number */}

                  <div className="flex items-start justify-between">

                    <div className="flex h-14 w-14 items-center justify-center bg-[#8B1E2D]/10 text-[#8B1E2D] transition-all duration-500 group-hover:rotate-6 group-hover:bg-[#8B1E2D] group-hover:text-white">

                      <Icon
                        size={25}
                        strokeWidth={1.8}
                      />

                    </div>

                    <span className="text-3xl font-extrabold text-[#F0ECE7] transition-colors duration-300 group-hover:text-[#D6A62E]/30">

                      0{index + 1}

                    </span>

                  </div>


                  {/* Card Heading */}

                  <h3 className="mt-6 !text-[#252525] text-xl font-extrabold">

                    {card.title}

                  </h3>


                  <p className="mt-1 text-xs !text-[#999]">

                    {card.subtitle}

                  </p>


                  {/* Details */}

                  <div className="mt-5 flex-1 space-y-2">

                    {card.details.map((detail, detailIndex) => (

                      <div key={detailIndex}>

                        {detail.href ? (

                          <a
                            href={detail.href}
                            className="break-all text-sm font-bold text-[#555] transition-colors hover:text-[#8B1E2D]"
                          >

                            {detail.text}

                          </a>

                        ) : (

                          <p className="text-sm font-medium leading-6 !text-[#555]">

                            {detail.text}

                          </p>

                        )}

                      </div>

                    ))}

                  </div>


                  {/* Action */}

             

                </div>

              );

            })}

          </div>

        </div>

      </section>



      {/* =========================================
          CONTACT FORM + GOOGLE MAP
      ========================================= */}

      <section className="container-custom pb-16 sm:pb-24">


        {/* Section Heading */}

        <div className="mb-10">

          <span className="text-xs font-extrabold uppercase tracking-[2px] text-[#8B1E2D]">

            Let's Connect

          </span>

          <h2 className="mt-3 !text-[#252525] text-3xl font-extrabold sm:text-4xl">

            Send Us Your Enquiry

          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 !text-[#777]">

            Tell us what you are looking for. Our team will be happy
            to help you find the right industrial safety products.

          </p>

        </div>



        <div className="grid items-stretch gap-7 lg:grid-cols-2">


          {/* =====================================
              LEFT - CONTACT FORM
          ===================================== */}

          <div className="animate-[fadeUp_0.8s_ease-out_both] border border-[#E8E3DE] bg-white p-6 shadow-sm transition-shadow duration-500 hover:shadow-lg sm:p-9">


            {/* Form Header */}

            <div className="mb-8 flex items-center gap-4">

              <div className="flex h-12 w-12 items-center justify-center bg-[#8B1E2D] text-white">

                <Send size={21} />

              </div>

              <div>

                <h3 className="!text-[#252525] text-xl font-extrabold">

                  Get In Touch

                </h3>

                <p className="mt-1 text-xs !text-[#999]">

                  Fill in your details below

                </p>

              </div>

            </div>



            {/* Success Message */}

            {submitted && (

              <div className="mb-6 flex items-start gap-3 border border-green-200 bg-green-50 p-4">

                <CheckCircle2
                  className="mt-0.5 shrink-0 text-green-600"
                  size={20}
                />

                <p className="text-sm text-green-800">

                  WhatsApp has been opened with your enquiry.
                  Please send the message to complete your enquiry.

                </p>

              </div>

            )}



            {/* Form */}

           <form  onSubmit={(e) => handleSubmit(e, "/api/send-enquiry")}  className="space-y-6" >


              {/* Name and Company */}

              <div className="grid gap-5 sm:grid-cols-2">

                <div>

                  <label className="mb-2 block text-xs font-bold text-[#333]">

                    Full Name *

                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className="contact-input"
                  />

                </div>


                <div>

                  <label className="mb-2 block text-xs font-bold text-[#333]">

                    Company Name

                  </label>

                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Company name"
                    className="contact-input"
                  />

                </div>

              </div>



              {/* Email and Phone */}

              <div className="grid gap-5 sm:grid-cols-2">

                <div>

                  <label className="mb-2 block text-xs font-bold text-[#333]">

                    Email Address *

                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your email"
                    required
                    className="contact-input"
                  />

                </div>


                <div>

                  <label className="mb-2 block text-xs font-bold text-[#333]">

                    Phone Number *

                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Your phone number"
                    required
                    className="contact-input"
                  />

                </div>

              </div>



              {/* Subject */}

              <div>

                <label className="mb-2 block text-xs font-bold text-[#333]">

                  Subject

                </label>

                <input
                  type="text"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  placeholder="Product enquiry / Bulk order"
                  className="contact-input"
                />

              </div>



              {/* Message */}

              <div>

                <label className="mb-2 block text-xs font-bold text-[#333]">

                  Your Message *

                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your requirements..."
                  rows={5}
                  required
                  className="contact-input resize-none"
                />

              </div>



              {/* Submit Button */}

              <button
                type="submit"
                className="group inline-flex w-full items-center justify-center gap-3 bg-[#8B1E2D] px-6 py-4 text-sm font-extrabold uppercase tracking-wider text-white transition-all duration-300 hover:bg-[#651321] hover:shadow-[0_10px_25px_rgba(139,30,45,0.25)] sm:w-auto"
              >

                Send Enquiry

                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-2"
                />

              </button>

            </form>

          </div>



          {/* =====================================
              RIGHT - GOOGLE MAP
          ===================================== */}

          <div
            className="group relative flex min-h-[500px] flex-col overflow-hidden bg-[#191719] animate-[fadeUp_0.8s_ease-out_both]"
            style={{
              animationDelay: "200ms",
            }}
          >


            {/* Map Heading */}

            <div className="relative z-10 flex items-center justify-between gap-4 border-b border-white/10 px-6 py-6 sm:px-8">

              <div>

                <span className="text-[10px] font-extrabold uppercase tracking-[2px] text-[#D6A62E]">

                  Find Our Location

                </span>

                <h3 className="mt-2 text-xl font-extrabold !text-white">

                  Visit Our Office

                </h3>

              </div>


              <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#D6A62E] text-[#252525] transition-transform duration-500 group-hover:rotate-12">

                <MapPin size={23} />

              </div>

            </div>



            {/* Google Map */}

            <div className="relative min-h-[350px] flex-1 overflow-hidden">

              <iframe
                title="Sri Maruthi Traders and Manufacturers Office Location"
                src={officeMap}
                width="100%"
                height="100%"
                className="absolute inset-0 min-h-[350px] border-0 grayscale-[20%] transition-all duration-700 group-hover:grayscale-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />

            </div>



            {/* Address Details */}

            <div className="relative z-10 border-t border-white/10 bg-[#191719] p-6 sm:p-8">


              {/* Office Address */}

              <div className="flex items-start gap-4">

                <MapPin
                  size={22}
                  className="mt-1 shrink-0 text-[#D6A62E]"
                />

                <div>

                  <p className="text-sm font-bold text-white">

                    Office Address

                  </p>

                  <p className="mt-2 text-xs leading-7 !text-white/65">

                    No. 17, Sri Visalakshi Nagar,
                    TCL Company Back Side,
                    Polivakkam Village,
                    Tiruvallur, Tamil Nadu.

                  </p>

                  <a
                    href="https://www.google.com/maps/search/?api=1&query=No+17+Sri+Visalakshi+Nagar+TCL+Company+Back+Side+Polivakkam+Village+Tiruvallur+Tamil+Nadu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-[#D6A62E] hover:text-white"
                  >

                    Office Directions

                    <ArrowRight size={14} />

                  </a>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>



      {/* =========================================
          BOTTOM CTA
      ========================================= */}

      <section className="relative overflow-hidden bg-[#8B1E2D] py-14">


        {/* Background Pattern */}

        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "radial-gradient(#FFFFFF 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />


        {/* CTA Content */}

        <div className="container-custom relative z-10 flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">

          <div>

            <span className="text-xs font-extrabold uppercase tracking-[2px] text-[#F1D27B]">

              Sri Maruthi Traders & Manufacturers

            </span>

            <h2 className="mt-2 !text-white text-2xl font-extrabold sm:text-3xl">

              Looking for Industrial Safety Products?

            </h2>

            <p className="mt-2 text-sm !text-white/75">

              Get in touch with our team for product enquiries and bulk orders.

            </p>

          </div>


          <a
            href="https://wa.me/919791323127"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-3 bg-[#D6A62E] px-7 py-4 text-sm font-extrabold text-[#252525] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
          >

            <MessageCircle size={19} />

            WhatsApp Us

            <ArrowRight size={17} />

          </a>

        </div>

      </section>



      {/* =========================================
          ANIMATION + INPUT STYLES
      ========================================= */}

      <style jsx global>{`

        @keyframes fadeUp {

          from {
            opacity: 0;
            transform: translateY(28px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }

        }


        .contact-input {

          width: 100%;
          border: 1px solid #e8e3de;
          background: #faf9f7;
          padding: 14px 16px;
          font-size: 13px;
          color: #252525;
          outline: none;
          transition: all 0.3s ease;

        }


        .contact-input::placeholder {

          color: #aaa;

        }


        .contact-input:focus {

          border-color: #8b1e2d;
          background: #fff;
          box-shadow: 0 0 0 3px rgba(139, 30, 45, 0.08);

        }


        @media (prefers-reduced-motion: reduce) {

          .contact-input,
          .contact-input:focus {

            transition: none;

          }

          .animate-\\[fadeUp_0\\.8s_ease-out_both\\] {

            animation: none !important;

          }

        }

      `}</style>


    </main>

  );

}