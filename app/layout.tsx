import type { Metadata } from "next";
import { Caveat, DM_Serif_Display, Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const dmSerifDisplay = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: ["400"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const siteUrl = "https://drabrunaprates.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Bruna Prates | Terapia Ocupacional em Goiânia",
  description:
    "Terapia Ocupacional para desenvolver autonomia, independência e qualidade de vida. Atendimento infantil, adolescente, adulto e idoso em Goiânia - GO.",
  keywords: [
    "terapia ocupacional",
    "terapeuta ocupacional Goiânia",
    "integração sensorial",
    "TEA",
    "desenvolvimento infantil",
    "reabilitação funcional",
  ],
  authors: [{ name: "Bruna Prates" }],
  openGraph: {
    title: "Bruna Prates | Terapia Ocupacional",
    description:
      "Terapia Ocupacional para desenvolver autonomia, independência e qualidade de vida.",
    url: siteUrl,
    siteName: "Bruna Prates - Terapia Ocupacional",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/images/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Bruna Prates - Terapeuta Ocupacional",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bruna Prates | Terapia Ocupacional",
    description:
      "Terapia Ocupacional para desenvolver autonomia, independência e qualidade de vida.",
    images: ["/images/og-cover.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const schemaData = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  name: "Bruna Prates - Terapia Ocupacional",
  description:
    "Terapia Ocupacional para desenvolver autonomia, independência e qualidade de vida. Atendimento infantil, adolescente, adulto e idoso.",
  image: `${siteUrl}/images/og-cover.jpg`,
  url: siteUrl,
  telephone: "+55-62-90000-0000",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. T-2, 471 - St. Bueno, Edifício Focus Business Center",
    addressLocality: "Goiânia",
    addressRegion: "GO",
    postalCode: "74210-005",
    addressCountry: "BR",
  },
  medicalSpecialty: "Terapia Ocupacional",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "300",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${plusJakarta.variable} ${inter.variable} ${dmSerifDisplay.variable} ${caveat.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-navy-dark">
        {children}
      </body>
    </html>
  );
}
