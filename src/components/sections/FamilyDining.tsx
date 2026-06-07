import Image from "next/image";
import { Check } from "lucide-react";
import { Section, Container, Eyebrow } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { img } from "@/lib/images";

const points = [
  "Meja komunal panjang yang muat untuk seluruh keluarga",
  "Menu anak khusus dan high chair selalu tersedia",
  "Ruang lega untuk stroller, kereta bayi, dan si kecil",
  "Ulang tahun dan acara kumpul disambut hangat",
];

export function FamilyDining() {
  const image = img("family-communal-table");

  return (
    <Section tone="linen" spacing="default">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="order-2 lg:order-1">
            <Eyebrow>Pengalaman Mengutamakan Keluarga</Eyebrow>
            <Reveal delay={0.05}>
              <h2 className="mt-4 font-serif text-display-sm font-medium leading-[1.06] text-ink">
                Bersantap untuk kebersamaan
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 text-lg leading-relaxed text-ink-500">
                Dari kakek-nenek hingga si bungsu, semua punya tempat di meja kami. Luas, nyaman, dan
                tanpa terburu-buru — Hummingbird dibangun di atas kebahagiaan sederhana berbagi
                hidangan bersama orang-orang terpenting.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <ul className="mt-8 space-y-3.5">
                {points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-100 text-gold-700">
                      <Check size={14} strokeWidth={3} />
                    </span>
                    <span className="text-ink-600">{point}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-10 flex flex-wrap gap-4">
                <Button href="/playground" variant="primary">
                  Jelajahi Playground
                </Button>
                <Button href="/gallery" variant="ghost">
                  Lihat Galeri →
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal className="order-1 lg:order-2">
            <div className="relative overflow-hidden rounded-[2rem] shadow-card">
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
