import ContactPageClient from "./ContactPageClient";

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

export default function ContactPage() {
  return <ContactPageClient />;
}
