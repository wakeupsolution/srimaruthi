import ProductsPageClient from "./ProductsPageClient";

export const metadata = {
  title: "Industrial Safety Products | Sri Maruthi Traders",
  description:
    "Explore industrial safety products from Sri Maruthi Traders & Manufacturers. Discover safety gloves, protective equipment and workplace safety solutions.",
  alternates: {
    canonical: "https://srimaruthitrades.com/products",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Industrial Safety Products | Sri Maruthi Traders",
    description:
      "Explore our range of industrial safety products and workplace protection solutions.",
    url: "https://srimaruthitrades.com/products",
    siteName: "Sri Maruthi Traders & Manufacturers",
    type: "website",
  },
};

export default function ProductsPage() {
  return <ProductsPageClient />;
}
