import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { VisitCTA } from "@/components/sections/VisitCTA";
import { breadcrumbSchema, jsonLdProps } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Galeri — Interior, Hidangan & Ruang",
  description:
    "Jelajah visual Hummingbird Eatery & Space di Bandung — interior penuh cahaya, teras taman, hidangan cantik, momen keluarga, dan ruang acara privat.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Galeri — Hummingbird Eatery & Space",
    description:
      "Interior penuh cahaya, teras taman yang asri, sajian cantik, dan ruang privat — lihat Hummingbird dalam gambar.",
    url: "/gallery",
  },
};

export default function GalleryPage() {
  return (
    <>
      <script
        {...jsonLdProps(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Gallery", path: "/gallery" },
          ])
        )}
      />

      <PageHero
        eyebrow="Galeri"
        title="Intip suasana Hummingbird"
        subtitle="Interior yang hangat, taman yang asri, sajian cantik, dan ruang tempat keluarga berkumpul — jelajahi dunia kami."
        image="interior-corner-stories"
        objectPosition="center 45%"
        crumbs={[{ name: "Beranda", href: "/" }, { name: "Galeri" }]}
      />

      <div className="bg-cream">
        <GalleryGrid />
      </div>

      <VisitCTA />
    </>
  );
}
