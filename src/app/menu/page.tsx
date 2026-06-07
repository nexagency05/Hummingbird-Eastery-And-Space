import type { Metadata } from "next";
import { Download, Bike } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { MenuExplorer } from "@/components/menu/MenuExplorer";
import { Section, Container } from "@/components/ui/primitives";
import { Button } from "@/components/ui/Button";
import { VisitCTA } from "@/components/sections/VisitCTA";
import { breadcrumbSchema, jsonLdProps } from "@/lib/schema";
import { menuNote } from "@/data/menu";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Menu — Sajian Indonesia & Western Sepanjang Hari",
  description:
    "Jelajahi menu Hummingbird Eatery & Space: sarapan, favorit Indonesia, hidangan Western, pasta, pizza, menu anak, dessert, kopi, teh, dan signature mocktail. Cari dan saring berdasarkan kategori.",
  alternates: { canonical: "/menu" },
  openGraph: {
    title: "Menu — Hummingbird Eatery & Space",
    description:
      "Menu lengkap sepanjang hari berisi favorit Indonesia dan internasional, plus menu anak khusus dan minuman signature.",
    url: "/menu",
  },
};

export default function MenuPage() {
  return (
    <>
      <script
        {...jsonLdProps(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Menu", path: "/menu" },
          ])
        )}
      />

      <PageHero
        eyebrow="Sajian Sepanjang Hari"
        title="Menu Kami"
        subtitle="Sajian lengkap sepanjang hari — dari sarapan dan klasik Indonesia hingga pasta, pizza, menu anak, dessert, dan minuman signature."
        image="food-signature-plate"
        size="default"
        objectPosition="center 55%"
        crumbs={[{ name: "Beranda", href: "/" }, { name: "Menu" }]}
      >
        <Button href="/menu/hummingbird-menu.pdf" variant="gold" external>
          <Download size={16} /> Unduh Menu PDF
        </Button>
        <Button href={site.ordering.gofood} variant="light" external>
          <Bike size={16} /> Pesan Antar
        </Button>
      </PageHero>

      <MenuExplorer />

      {/* Note + ordering */}
      <Section tone="cream" spacing="tight">
        <Container>
          <div className="rounded-3xl border border-ink-100 bg-white p-8 text-center shadow-soft">
            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-ink-500">{menuNote}</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Button href="/reservation" variant="primary">
                Reservasi Meja
              </Button>
              <Button href={site.ordering.gofood} variant="outline" external>
                Pesan via GoFood
              </Button>
              <Button href={site.ordering.grabfood} variant="outline" external>
                Pesan via GrabFood
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      <VisitCTA />
    </>
  );
}
