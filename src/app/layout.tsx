import type { Metadata, Viewport } from "next";
import "./globals.css";
import { fontVariables } from "@/lib/fonts";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/data/site";
import { restaurantSchema, websiteSchema, jsonLdProps } from "@/lib/schema";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Restoran Keluarga Premium di Bandung`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "restoran Bandung",
    "restoran keluarga Bandung",
    "restoran terbaik Bandung",
    "tempat makan keluarga Bandung",
    "restoran ada playground Bandung",
    "tempat makan ada playground anak Bandung",
    "restoran ramah anak Bandung",
    "tempat nongkrong keluarga Bandung",
    "Hummingbird Eatery",
    "Hummingbird Eatery and Space",
    "restaurant Bandung",
    "family restaurant Bandung",
    "playground restaurant Bandung",
    "cafe Bandung",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    alternateLocale: "en_US",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — Restoran Keluarga Premium di Bandung`,
    description: site.description,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${site.name} — ${site.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Restoran Keluarga Premium di Bandung`,
    description: site.description,
    images: ["/og-image.jpg"],
    site: "@hummingbird_eat",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "restaurant",
};

export const viewport: Viewport = {
  themeColor: "#16212b",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={fontVariables} suppressHydrationWarning>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-cream"
        >
          Lewati ke konten
        </a>

        <script {...jsonLdProps(restaurantSchema())} />
        <script {...jsonLdProps(websiteSchema())} />

        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
