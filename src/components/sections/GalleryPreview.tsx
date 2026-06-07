import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section, Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { img, type ImageSlug } from "@/lib/images";

const tiles: { slug: ImageSlug; label: string; span?: boolean }[] = [
  { slug: "interior-magic-ambience", label: "Suasana", span: true },
  { slug: "food-salmon", label: "Hidangan" },
  { slug: "exterior-garden-patio-2", label: "Taman" },
  { slug: "food-cakes", label: "Manisan" },
  { slug: "space-vip-2", label: "Ruang Privat", span: true },
];

export function GalleryPreview() {
  return (
    <Section tone="white" spacing="default">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="Suasana"
            title="Intip suasana Hummingbird"
            description="Ruang yang dipenuhi cahaya, kayu yang hangat, tanaman hijau yang rimbun, dan sajian cantik — sekilas yang menanti Anda."
            className="md:max-w-xl"
          />
          <Reveal>
            <Button href="/gallery" variant="outline">
              Lihat Galeri Lengkap
            </Button>
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-12 grid auto-rows-[200px] grid-cols-2 gap-4 md:grid-cols-4 md:auto-rows-[230px]">
            {tiles.map((tile) => {
              const image = img(tile.slug);
              return (
                <Link
                  key={tile.slug}
                  href="/gallery"
                  className={`group relative overflow-hidden rounded-2xl ${
                    tile.span ? "col-span-2" : "col-span-1"
                  }`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-[1.2s] ease-smooth group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />
                  <div className="absolute inset-x-4 bottom-4 flex items-center justify-between">
                    <span className="font-display text-xs uppercase tracking-widest text-cream">
                      {tile.label}
                    </span>
                    <ArrowUpRight
                      size={18}
                      className="text-cream opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:-translate-y-0.5"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
