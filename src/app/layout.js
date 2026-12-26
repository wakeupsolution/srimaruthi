import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";

export const metadata = {
  metadataBase: new URL("https://srimaruthitrades.com"),

  title: {
    default:
      "Sri Maruthi Traders & Manufacturers | Industrial Safety Products",
    template: "%s | Sri Maruthi Traders",
  },

  description:
    "Sri Maruthi Traders & Manufacturers is an industrial safety products manufacturer and supplier offering knitted gloves, coated gloves, PPE and workplace safety products.",

  keywords: [
    "Industrial Safety Products Manufacturer",
    "Industrial Safety Products Supplier",
    "Safety Gloves Manufacturer",
    "Safety Gloves Supplier",
    "Knitted Gloves Manufacturer",
    "Industrial PPE Products",
    "Safety Products Supplier in Tamil Nadu",
  ],

  alternates: {
    canonical: "https://srimaruthitrades.com/",
  },

  openGraph: {
    title: "Sri Maruthi Traders & Manufacturers",
    description:
      "Explore industrial safety products, knitted gloves, coated gloves and PPE solutions from Sri Maruthi Traders & Manufacturers.",
    url: "https://srimaruthitrades.com/",
    siteName: "Sri Maruthi Traders & Manufacturers",
    locale: "en_IN",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Header />

        {children}

        <FloatingContact />

        <Footer />
      </body>
    </html>
  );
}