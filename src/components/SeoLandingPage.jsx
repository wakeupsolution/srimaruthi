import Image from "next/image";
import Link from "next/link";
import productsData from "../data/products.json";
import { areas } from "../data/seo-pages";
import EnquiryForm from "./EnquiryForm";

const company = "Sri Maruthi Traders & Manufacturers";

const slugify = (value) =>
  value.toLowerCase().trim().replace(/\s+/g, "-");

export default function SeoLandingPage({ keyword, area }) {
  // All products from JSON
  const products = productsData.categories.flatMap((category) =>
    (category.products || []).map((product) => ({
      ...product,
      category: category.name,
    }))
  );

  // FAQ content
  const faqs = [
    {
      q: `What industrial safety products are available in ${area}?`,
      a: "Our product catalogue includes knitted gloves, PU coated gloves, nitrile gloves, ESD products, protective clothing, masks and safety eyewear. Contact our team to confirm product availability.",
    },
    {
      q: `Can I enquire about bulk requirements in ${area}?`,
      a: "Yes. You can submit your contact details and product requirements through our enquiry form to discuss quantities and product specifications.",
    },
    {
      q: "How can I select the right safety gloves?",
      a: "The suitable safety glove depends on the work environment, handling requirements, material and product specifications. Review our product catalogue to explore available options.",
    },
    {
      q: "How can I request a product quotation?",
      a: "Complete the enquiry form with your name, phone number and email address. Our team can follow up regarding your product requirements.",
    },
  ];

  return (
    <main className="overflow-hidden bg-white text-[#1B1C1E]">

      {/* ==================================================
          HERO SECTION
      ================================================== */}

      {/* ==================================================
    HERO SECTION – INDUSTRIAL LINE PATTERN
================================================== */}

<section className="relative isolate overflow-hidden bg-[#17191C]">

  {/* BACKGROUND PATTERN */}

  <div className="absolute inset-0 -z-20 overflow-hidden bg-[#17191C]">

    {/* Diagonal Technical Lines */}

    <div
      className="absolute inset-0 opacity-[0.13]"
      style={{
        backgroundImage: `
          repeating-linear-gradient(
            135deg,
            transparent 0px,
            transparent 38px,
            rgba(214,166,46,0.35) 39px,
            transparent 40px
          )
        `,
      }}
    />

    {/* Vertical Lines */}

    <div
      className="absolute inset-0 opacity-[0.08]"
      style={{
        backgroundImage: `
          repeating-linear-gradient(
            90deg,
            transparent 0px,
            transparent 119px,
            rgba(255,255,255,0.25) 120px
          )
        `,
      }}
    />

    {/* Technical Grid */}

    <div
      className="absolute inset-0 opacity-[0.05]"
      style={{
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)
        `,
        backgroundSize: "65px 65px",
      }}
    />

    {/* Maroon Glow */}

    <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#8B1E2D]/20 blur-[120px]" />

    {/* Gold Glow */}

    <div className="absolute -bottom-60 left-1/3 h-[450px] w-[450px] rounded-full bg-[#D6A62E]/10 blur-[130px]" />

  </div>


  {/* CONTENT */}

  <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.15fr_.75fr] lg:gap-20 lg:px-14 lg:py-24">

    {/* LEFT CONTENT */}

    <div className="max-w-3xl">

      <div className="mb-7 inline-flex items-center gap-3 border border-[#D6A62E]/40 bg-white/5 px-4 py-2">

        <span className="h-2 w-2 rounded-full bg-[#D6A62E]" />

        <span className="text-[11px] font-bold uppercase tracking-[2.5px] text-[#D6A62E]">
          Industrial Safety Solutions
        </span>

      </div>

      <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[62px]">

        {keyword.label}

        <span className="mt-3 block text-[#D6A62E]">
          in {area}
        </span>

      </h1>

      <p className="mt-7 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
        {keyword.desc} Explore industrial safety products,
        protective gloves and workplace protection solutions
        from Sri Maruthi Traders &amp; Manufacturers.
      </p>

      <div className="mt-9 flex flex-wrap gap-4">

        <a
          href="#products"
          className="inline-flex items-center gap-3 bg-[#D6A62E] px-7 py-4 text-sm font-bold text-[#1B1C1E] transition hover:bg-white"
        >
          Explore Products
          <span className="text-lg">→</span>
        </a>

        <a
          href="#about"
          className="inline-flex items-center border border-white/40 px-7 py-4 text-sm font-bold text-white transition hover:border-[#D6A62E] hover:bg-white/10"
        >
          About Our Products
        </a>

      </div>

      {/* Highlights */}

      <div className="mt-12 grid grid-cols-1 gap-4 border-t border-white/15 pt-7 sm:grid-cols-3">

        {[
          "Industrial Gloves",
          "PPE Products",
          "Protective Workwear",
        ].map((item) => (

          <div key={item} className="flex items-center gap-3">

            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#D6A62E]/15 text-sm text-[#D6A62E]">
              ✓
            </span>

            <span className="text-sm font-medium text-white/85">
              {item}
            </span>

          </div>

        ))}

      </div>

    </div>


    {/* RIGHT ENQUIRY FORM */}

    <div
      id="enquiry"
      className="w-full max-w-[500px] scroll-mt-24 justify-self-center lg:justify-self-end"
    >

      <div className="relative overflow-hidden border-t-4 border-[#8B1E2D] bg-white p-6 shadow-2xl sm:p-8">

        <span className="text-xs font-bold uppercase tracking-[2.5px] text-[#8B1E2D]">
          Quick Enquiry
        </span>

        <h2 className="mt-3 text-2xl font-extrabold leading-tight text-[#1B1C1E] sm:text-3xl">
          Request a Callback
        </h2>

        <p className="mb-7 mt-3 text-sm leading-7 text-gray-500">
          Share your details and our team can contact you
          regarding your industrial safety requirements.
        </p>

        <EnquiryForm
          keyword={keyword.label}
          area={area}
        />

      </div>

    </div>

  </div>

  {/* Bottom Brand Line */}

  <div className="h-1 w-full bg-[#8B1E2D]" />

</section>


      {/* ==================================================
          ABOUT SECTION
      ================================================== */}

      <section
        id="about"
        className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-14 lg:py-28"
      >

        {/* LEFT IMAGE */}

        <div className="relative min-h-[360px] overflow-hidden bg-[#1B1C1E] sm:min-h-[500px]">

          <Image
            src="/aboutimage.webp"
            alt={`Industrial safety products for ${area}`}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#111316]/85 via-transparent to-transparent" />

          <div className="absolute bottom-8 left-8 right-8">

            <div className="mb-4 h-1 w-16 bg-[#D6A62E]" />

            <p className="text-xs font-bold uppercase tracking-[3px] text-[#D6A62E]">
              Workplace Protection
            </p>

            <h3 className="mt-3 max-w-md text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              Supporting Safer Industrial Workplaces
            </h3>

          </div>

        </div>


        {/* RIGHT CONTENT */}

        <div>

          <span className="text-xs font-bold uppercase tracking-[3px] text-[#8B1E2D]">
            About Our Service
          </span>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">

            {keyword.label}

            <span className="mt-2 block text-[#8B1E2D]">
              for {area}
            </span>

          </h2>

          <p className="mt-7 text-base leading-8 text-gray-600">
            {company} offers industrial safety products for
            manufacturing, workplace and industrial applications.
            Businesses in {area} can explore a range of protective
            gloves, PPE products, ESD clothing and other safety
            essentials.
          </p>

          <p className="mt-5 text-base leading-8 text-gray-600">
            Our product catalogue provides information about
            materials, specifications and available product options.
            Contact our team to discuss your requirements and
            confirm product availability.
          </p>

          {/* Features */}

          <div className="mt-8 space-y-5">

            {[
              "Industrial knitted and coated gloves",
              "Protective clothing and ESD products",
              "Workplace safety and PPE essentials",
            ].map((item) => (

              <div key={item} className="flex items-center gap-4">

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#8B1E2D]/10 text-sm font-bold text-[#8B1E2D]">
                  ✓
                </span>

                <span className="text-sm font-semibold text-[#1B1C1E] sm:text-base">
                  {item}
                </span>

              </div>

            ))}

          </div>

          <a
            href="#products"
            className="mt-9 inline-flex items-center gap-3 bg-[#8B1E2D] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#651321]"
          >
            View Product Catalogue
            <span>→</span>
          </a>

        </div>

      </section>


      {/* ==================================================
          FAQ SECTION
      ================================================== */}

      <section className="bg-[#F7F6F3] py-20 lg:py-24">

        <div className="mx-auto max-w-5xl px-5 sm:px-8">

          <div className="mx-auto max-w-2xl text-center">

            <span className="text-xs font-bold uppercase tracking-[3px] text-[#8B1E2D]">
              Frequently Asked Questions
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#1B1C1E] sm:text-4xl">
              Frequently Asked Questions About Our Products
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
              Find useful information about industrial safety
              products and enquiries in {area}.
            </p>

          </div>

          <div className="mt-12 space-y-4">

            {faqs.map((faq, index) => (

              <details
                key={index}
                className="group border border-gray-200 bg-white px-5 py-6 transition hover:border-[#D6A62E] sm:px-7"
              >

                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-sm font-bold text-[#1B1C1E] sm:text-base">

                  <span>{faq.q}</span>

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#8B1E2D]/10 text-xl text-[#8B1E2D] transition group-open:rotate-45">
                    +
                  </span>

                </summary>

                <p className="mt-5 border-t border-gray-100 pt-5 text-sm leading-7 text-gray-600">
                  {faq.a}
                </p>

              </details>

            ))}

          </div>

        </div>

      </section>


      {/* ==================================================
          PRODUCTS SECTION
      ================================================== */}

      <section
        id="products"
        className="bg-white py-20 lg:py-28"
      >

        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">

          {/* Heading */}

          <div className="mb-12">

            <span className="text-xs font-bold uppercase tracking-[3px] text-[#8B1E2D]">
              Our Product Range
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#1B1C1E] sm:text-4xl lg:text-5xl">
              Explore Our Industrial Safety Products
            </h2>

            <p className="mt-4 max-w-2xl text-base leading-7 text-gray-600">
              Browse our product catalogue and discover protective
              gloves, industrial PPE and workplace safety products.
            </p>

            <div className="mt-7 h-1 w-20 bg-[#D6A62E]" />

          </div>


          {/* Product Grid */}

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {products.map((product, index) => (

              <article
                key={`${product.id}-${index}`}
                className="group flex flex-col overflow-hidden border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#D6A62E] hover:shadow-xl"
              >

                {/* Product Image */}

                <div className="relative flex h-[245px] items-center justify-center overflow-hidden bg-[#F8F8F7] p-5">

                  <Image
                    src={product.image || "/images/product-placeholder.webp"}
                    alt={product.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-contain p-6 transition-transform duration-500 group-hover:scale-105"
                  />

                </div>


                {/* Product Details */}

                <div className="flex flex-1 flex-col p-5">

                  <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#8B1E2D]">
                    {product.category}
                  </span>

                  <h3 className="mt-3 min-h-[48px] text-lg font-extrabold leading-6 text-[#1B1C1E]">
                    {product.title}
                  </h3>

                  {product.code && (

                    <p className="mt-2 text-xs font-semibold text-gray-500">
                      Product Code: {product.code}
                    </p>

                  )}

                  <p className="mt-4 line-clamp-3 text-sm leading-6 text-gray-600">
                    {product.description}
                  </p>

                  <a
                    href="#enquiry"
                    className="mt-auto mt-6 flex items-center justify-between border-t border-gray-100 pt-5 text-sm font-bold text-[#8B1E2D] transition hover:text-[#D6A62E]"
                  >

                    Enquire About Product

                    <span className="text-lg transition-transform group-hover:translate-x-1">
                      →
                    </span>

                  </a>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>


      {/* ==================================================
          FIVE LOCATION BUTTONS
      ================================================== */}

      <section className="border-t border-gray-200 bg-[#F7F6F3] py-16">

        <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">

          <span className="text-xs font-bold uppercase tracking-[3px] text-[#8B1E2D]">
            Our Service Locations
          </span>

          <h2 className="mt-4 text-2xl font-extrabold text-[#1B1C1E] sm:text-3xl">
            Explore Our Other Locations
          </h2>

          <p className="mt-4 text-sm leading-7 text-gray-600">
            Explore {keyword.label.toLowerCase()} services
            across our other industrial locations.
          </p>

          {/* Exactly Five Buttons */}

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">

            {areas.map((location) => {

              const active = location === area;

              return (

                <Link
                  key={location}
                  href={`/${keyword.slug}/${slugify(location)}`}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex min-w-[145px] items-center justify-center gap-2 border px-6 py-4 text-sm font-bold transition-all duration-300 ${
                    active
                      ? "border-[#8B1E2D] bg-[#8B1E2D] text-white shadow-md"
                      : "border-gray-300 bg-white text-[#1B1C1E] hover:border-[#8B1E2D] hover:bg-[#8B1E2D] hover:text-white"
                  }`}
                >

                  {location}

                  {active && (
                    <span className="text-[#D6A62E]">✓</span>
                  )}

                </Link>

              );

            })}

          </div>

        </div>

      </section>


      {/* Bottom Brand Finish */}

      <div className="h-1 w-full bg-[#8B1E2D]" />

    </main>
  );
}