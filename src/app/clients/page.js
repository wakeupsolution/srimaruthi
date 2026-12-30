import ClientsPageClient from "./ClientsPageClient";

export const metadata = {
  title: "Our Clients | Sri Maruthi Traders",
  description: "Explore our clients and business relationships.",
  alternates: {
    canonical: "https://srimaruthitrades.com/clients",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ClientsPage() {
  return <ClientsPageClient />;
}
