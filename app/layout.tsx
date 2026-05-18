import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Kayra Living — Luxury Furniture & Interior Design Studio, Bhopal",
    template: "%s — Kayra Living",
  },
  description:
    "Kayra Living Pvt. Ltd. is a luxury furniture and interior design studio based in Bhopal, India. Bespoke furniture, considered sourcing, and full interior direction for premium residences and architects.",
  applicationName: "Kayra Living",
  authors: [{ name: "Kayra Living Pvt. Ltd." }],
  creator: "Kayra Living Pvt. Ltd.",
  publisher: "Kayra Living Pvt. Ltd.",
  keywords: [
    "luxury furniture Bhopal",
    "interior design Bhopal",
    "bespoke furniture India",
    "luxury interior studio India",
    "Kayra Living",
    "premium furniture Madhya Pradesh",
    "China sourcing furniture India",
  ],
  metadataBase: new URL("https://kayraliving.com"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Kayra Living",
    title: "Kayra Living — Luxury Furniture & Interior Design Studio",
    description:
      "A luxury furniture and interior design studio based in Bhopal, India. Bespoke furniture, considered sourcing, and full interior direction.",
    url: "https://kayraliving.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kayra Living — Luxury Furniture & Interior Design",
    description:
      "Luxury furniture and interior design studio based in Bhopal, India.",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "InteriorDesignBusiness",
  name: "Kayra Living Pvt. Ltd.",
  alternateName: "Kayra Living",
  url: "https://kayraliving.com",
  description:
    "Luxury furniture and interior design studio based in Bhopal, India.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bhopal",
    addressRegion: "Madhya Pradesh",
    addressCountry: "IN",
  },
  telephone: "+91-9111239992",
  founder: [
    { "@type": "Person", name: "Kunal Sambhani" },
    { "@type": "Person", name: "Avinash Sambhani" },
  ],
  areaServed: { "@type": "Country", name: "India" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--color-ivory)] text-[var(--color-charcoal)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
