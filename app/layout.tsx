import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SITE, CONTACT } from "@/lib/constants";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Turismo Bova | Transporte de personal, paseos y servicios especiales en el Perú",
    template: "%s | Turismo Bova",
  },
  description:
    "Empresa de transporte con buses propios en Trujillo, Cajamarca y Lima. Transporte de personal para minería y agroindustria, paseos, full day, transporte escolar y servicios especiales. Cotiza por WhatsApp.",
  keywords: [
    "transporte de personal",
    "transporte de trabajadores",
    "empresa de transporte",
    "transporte especial",
    "paseos en bus",
    "paseos promoción",
    "full day Trujillo",
    "transporte minero Cajamarca",
    "transporte agroindustria",
    "alquiler de buses Perú",
    "Turismo Bova",
    "buses Trujillo Lima",
  ],
  authors: [{ name: "Turismo Bova" }],
  creator: "Turismo Bova",
  publisher: "Turismo Bova",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: SITE.url,
    siteName: SITE.name,
    title: "Turismo Bova — Transporte de personal, paseos y servicios especiales",
    description:
      "Buses propios en Trujillo con cobertura en Cajamarca, Lima y todo el norte. Transporte para minería, agroindustria, colegios y eventos.",
    images: [
      {
        url: "/logos/logo-color-bg.png",
        width: 1200,
        height: 630,
        alt: "Turismo Bova — Empresa de transporte",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Turismo Bova — Transporte de personal, paseos y servicios especiales",
    description:
      "Buses propios en Trujillo con cobertura nacional. Transporte para minería, agroindustria, colegios y eventos.",
    images: ["/logos/logo-color-bg.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/logos/logo-color.png" },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#3399CC",
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE.url}/#business`,
  name: SITE.name,
  url: SITE.url,
  email: CONTACT.email,
  telephone: CONTACT.phoneDisplayPrimary,
  image: `${SITE.url}/logos/logo-color-bg.png`,
  logo: `${SITE.url}/logos/logo-color.png`,
  description:
    "Empresa peruana de transporte con buses propios. Servicios de transporte de personal para minería y agroindustria, paseos turísticos, full day, transporte escolar y servicios especiales.",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Trujillo",
    addressRegion: "La Libertad",
    addressCountry: "PE",
  },
  areaServed: [
    { "@type": "City", name: "Trujillo" },
    { "@type": "City", name: "Cajamarca" },
    { "@type": "City", name: "Lima" },
    { "@type": "Country", name: "Perú" },
  ],
  serviceType: [
    "Transporte de personal",
    "Transporte de trabajadores",
    "Paseos y full day",
    "Transporte especial",
    "Transporte escolar",
    "Transporte interprovincial",
  ],
  foundingDate: `${SITE.foundedYear}`,
  sameAs: [],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE.url}/#website`,
  url: SITE.url,
  name: SITE.name,
  inLanguage: "es-PE",
  publisher: { "@id": `${SITE.url}/#business` },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-PE" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:rounded-md focus:shadow-lg"
        >
          Saltar al contenido
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </body>
    </html>
  );
}
