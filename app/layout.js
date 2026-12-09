import "./globals.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingIcons from "@/components/FloatingIcons";
import EnquiryForm from "@/components/ContactSection";

export const metadata = {
  title: "Shivam Packers and Movers",
  description:
    "Professional packing, house shifting, office relocation and transportation services.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />

        {children}

 <Footer />

        <FloatingIcons />
      </body>
    </html>
  );
}