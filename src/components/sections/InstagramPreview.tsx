import Image from "next/image";
import { Instagram } from "lucide-react";
import { Section, Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { img, type ImageSlug } from "@/lib/images";
import { site } from "@/data/site";

const posts: ImageSlug[] = [
  "food-cakes",
  "interior-corner-stories",
  "food-philly-sandwich",
  "exterior-garden-patio-1",
  "food-celebration-dessert",
  "interior-semi-private-1",
];

export function InstagramPreview() {
  return (
    <Section tone="cream" spacing="default">
      <Container>
        <SectionHeading
          eyebrow="Ikuti Kami"
          title="@hummingbirdeateryandspace"
          description="Dosis harian interior yang hangat, sajian cantik, dan momen keluarga yang bahagia. Sapa kami di Instagram."
        />

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {posts.map((slug, i) => {
            const image = img(slug);
            return (
              <Reveal key={slug} delay={(i % 6) * 0.05}>
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Lihat di Instagram"
                  className="group relative block aspect-square overflow-hidden rounded-xl"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                    className="object-cover transition-transform duration-700 ease-smooth group-hover:scale-110"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-ink-950/0 transition-colors duration-300 group-hover:bg-ink-950/45">
                    <Instagram
                      size={24}
                      className="text-cream opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Button href={site.social.instagram} variant="outline">
            <Instagram size={16} /> Ikuti di Instagram
          </Button>
        </div>
      </Container>
    </Section>
  );
}
