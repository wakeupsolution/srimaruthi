import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
                <Header />
        {children}
           <FloatingContact />
        <Footer />
      </body>
    </html>
  );
}