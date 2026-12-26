import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Factory,
  Award,
} from "lucide-react";

export default function AboutSection() {
 const features = [
 
  "Quality Knitted Gloves",
  "Industrial Safety Products",
  "Packing Materials & Solutions",
  "Industrial Hand Tools",

];  
  return (
    <section className="relative overflow-hidden bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">

        <div className="grid items-center gap-14 lg:grid-cols-2">

          {/* LEFT IMAGE */}
          <div className="relative">

            <div className="absolute -left-4 -top-4 h-32 w-32 rounded-tl-[40px] border-l-4 border-t-4 border-[#D6A62E]" />

            <div className="relative z-10 overflow-hidden rounded-2xl bg-gray-100 shadow-xl">
              <Image
                src="/aboutimage.webp"
                alt="Sri Maruthi Traders and Manufacturers"
                width={700}
                height={650}
                className="h-[380px] w-full object-cover sm:h-[480px]"
              />
            </div>

            {/* Experience / Business Highlight */}
            <div className="absolute -bottom-7 -right-3 z-20 rounded-xl bg-[#8B1E2D] px-7 py-6 text-white shadow-xl sm:-right-6">
              <div className="flex items-center gap-3">
                <Factory size={35} className="text-[#D6A62E]" />
                <div>
                  <p className="text-lg font-extrabold">
                    Manufacturing
                  </p>
                  <p className="text-xs text-white/75">
                    Industrial Safety Products
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-bl-[40px] border-b-4 border-l-4 border-[#8B1E2D]" />

          </div>

          {/* RIGHT CONTENT */}
          <div className="pt-5 lg:pt-0">

            {/* Label */}
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-12 bg-[#D6A62E]" />
              <span className="text-xs font-extrabold uppercase tracking-[3px] text-[#8B1E2D]">
                About Our Company
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl font-extrabold leading-tight text-[#252525] sm:text-4xl lg:text-5xl">
              Your Trusted Partner in{" "}
              <span className="text-[#8B1E2D]">
                Industrial Safety
              </span>
            </h2>

            {/* Description */}
            <p className="mt-6 text-base leading-8 text-gray-600">
              Sri Maruthi Traders & Manufacturers (S.M.T.) is a trusted manufacturer and supplier of industrial safety products, quality knitted gloves, packing materials, and industrial hand tools. Established in 2014, we have been committed to delivering reliable
               products that support workplace safety and meet the diverse requirements of different industries.
            </p>

            <p className="mt-4 text-base leading-8 text-gray-600">
             With our own manufacturing facility and years of industry experience, we focus on maintaining product quality, dependable service, and customer satisfaction. Our goal is to provide businesses with practical, durable,
              and cost-effective solutions for industrial safety, packaging, and everyday operational needs.
            </p>

            {/* Features */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {features.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2
                    size={21}
                    className="mt-0.5 shrink-0 text-[#D6A62E]"
                  />
                  <span className="text-sm font-semibold text-gray-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Bottom Info */}
            <div className="mt-9 flex flex-wrap items-center gap-5 border-t border-gray-200 pt-7">

              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#8B1E2D]/10">
                  <ShieldCheck className="text-[#8B1E2D]" size={25} />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#252525]">
                    Quality Focused
                  </p>
                  <p className="text-xs text-gray-500">
                    Product Commitment
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D6A62E]/15">
                  <Award className="text-[#8B1E2D]" size={25} />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#252525]">
                    Customer First
                  </p>
                  <p className="text-xs text-gray-500">
                    Reliable Service
                  </p>
                </div>
              </div>

            </div>

            {/* Button */}
            <Link
              href="/about"
              className="mt-9 inline-flex items-center gap-3 rounded-md bg-[#8B1E2D] px-8 py-4 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#651321]"
            >
              Discover More
              <ArrowRight size={19} />
            </Link>

          </div>
        </div>
      </div>
    </section>
  );
}