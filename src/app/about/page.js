import AboutPageClient from "./AboutPageClient";

export const metadata = {
  title: "About Us | Sri Maruthi Traders",
  description: "Learn about Sri Maruthi Traders and Manufacturers.",
  alternates: {
    canonical: "https://srimaruthitrades.com/about",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function AboutPage() {
  return <AboutPageClient />;
}
