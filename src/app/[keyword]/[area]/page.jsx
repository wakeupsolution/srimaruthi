import SeoLandingPage from "../../../components/SeoLandingPage";
import { keywords, areas } from "../../../data/seo-pages";
import { notFound } from "next/navigation";
export const instant = false;
const slugify = (value) =>
  value.toLowerCase().trim().replace(/\s+/g, "-");

const getKeyword = (slug) =>
  keywords.find((keyword) => keyword.slug === slug);

const getArea = (slug) =>
  areas.find((area) => slugify(area) === slug);

// Generate all 15 SEO landing pages
export function generateStaticParams() {
  return keywords.flatMap((keyword) =>
    areas.map((area) => ({
      keyword: keyword.slug,
      area: slugify(area),
    }))
  );
}

// Generate unique SEO metadata for each page
export async function generateMetadata({ params }) {
  const { keyword: keywordSlug, area: areaSlug } = await params;

  const keyword = getKeyword(keywordSlug);
  const area = getArea(areaSlug);
console.log("keyword",keyword);
console.log("area",area);
  if (!keyword || !area) {
    return {};
  }

  const pageTitle = `${keyword.label} in ${area}`;

  const description = `${keyword.label} in ${area}. Explore industrial safety gloves, PPE products and workplace protection solutions from Sri Maruthi Traders & Manufacturers. Contact us for product information and enquiries.`;

  // const canonicalUrl = `https://srimaruthitrades.com/${keywordSlug}/${areaSlug}`;
 const canonicalUrl = `http://localhost:3000/${keywordSlug}/${areaSlug}`;
console.log(canonicalUrl);
  return {
    title: pageTitle,

    description,

    alternates: {
      canonical: canonicalUrl,
    },

    openGraph: {
      title: pageTitle,
      description,
      url: canonicalUrl,
      siteName: "Sri Maruthi Traders & Manufacturers",
      locale: "en_IN",
      type: "website",
    },

    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
    },

    robots: {
      index: true,
      follow: true,
    },
  };
}

// SEO Landing Page
export default async function Page({ params }) {
  const { keyword: keywordSlug, area: areaSlug } = await params;

  const keyword = getKeyword(keywordSlug);
  const area = getArea(areaSlug);

  // Return 404 for invalid keyword or location
  if (!keyword || !area) {
    notFound();
  }

  return (
    <SeoLandingPage
      keyword={keyword}
      area={area}
    />
  );
}