import GalleryPageClient from "./GalleryPageClient";

export const metadata = {
  title: "Gallery | Sri Maruthi Traders",
  description: "Explore our company gallery.",
  alternates: {
    canonical: "https://srimaruthitrades.com/gallery",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function GalleryPage() {
  return <GalleryPageClient />;
}
