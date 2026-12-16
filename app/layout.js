import "./globals.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingIcons from "@/components/FloatingIcons";
import PhoneCallTracking from "@/components/PhoneCallTracking";

import { GoogleTagManager } from "@next/third-parties/google";

export const metadata = {
  title: {
    default: "Shivam Packers and Movers Chennai | All India Shifting",
    template: "%s | Shivam Packers and Movers Chennai",
  },

  description:
    "Shivam Packers and Movers Chennai offers home shifting, office relocation, packing, bike and car transport across India. Call 90031 07804 for a free quote.",

  metadataBase: new URL("https://www.shivampackers.com/"),

  openGraph: {
    siteName: "Shivam Packers and Movers Chennai",
    locale: "en_IN",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: "/favicon.webp",
    shortcut: "/favicon.webp",
    apple: "/favicon.webp",
  },
};

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "MovingCompany",
  name: "Shivam Packers and Movers Chennai",
  telephone: ["+919003107804", "+917358191109"],
  description:
    "Professional house shifting, office relocation, packing and transportation services in Chennai.",
  areaServed: {
    "@type": "City",
    name: "Chennai",
  },
  url: "https://www.shivampackers.com/",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">

      {/* Google Tag Manager */}
      <GoogleTagManager gtmId="GTM-MMJHFZPT" />

      <body>
        <PhoneCallTracking />

        <Header />

        {children}

        <Footer />

        <FloatingIcons />

        {/* Business Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(businessSchema),
          }}
        />
      </body>
    </html>
  );
}