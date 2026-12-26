import { keywords, areas } from "@/data/seo-pages";

const SITE_URL = "https://srimaruthitrades.com";

const slugify = (value) =>
  value.toLowerCase().trim().replace(/\s+/g, "-");

export default function sitemap() {
  const staticPages = [
    "",
    "/about",
    "/products",
    "/clients",
    "/gallery",
    "/contact",
  ];

  const mainUrls = staticPages.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.8,
  }));

  const seoUrls = keywords.flatMap((keyword) =>
    areas.map((area) => ({
      url: `${SITE_URL}/${keyword.slug}/${slugify(area)}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    }))
  );

  return [...mainUrls, ...seoUrls];
}