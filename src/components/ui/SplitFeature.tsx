import Image from "next/image";
import { Check } from "lucide-react";
import { Section, Container, Eyebrow } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { img, type ImageSlug } from "@/lib/images";

type Tone = "cream" | "white" | "sand" | "linen";

export function SplitFeature({
  eyebrow,
  title,
  children,
  image,
  reverse = false,
  tone = "cream",
  bullets,
  cta,
  objectPosition,
}: {
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
  image: ImageSlug;
  reverse?: boolean;
  tone?: Tone;
  bullets?: string[];
  cta?: { label: string; href: string };
  objectPosition?: string;
}) {
  const picture = img(image);

  return (
    <Section tone={tone} spacing="default">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className={reverse ? "lg:order-2" : "lg:order-1"}>
            {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
            <Reveal delay={0.05}>
              <h2 className="mt-4 font-serif text-display-sm font-medium leading-[1.08] text-ink">
                {title}
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-500">{children}</div>
            </Reveal>

            {bullets?.length ? (
              <Reveal delay={0.18}>
                <ul className="mt-7 space-y-3">
                  {bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-100 text-gold-700">
                        <Check size={14} strokeWidth={3} />
                      </span>
                      <span className="text-ink-600">{b}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ) : null}

            {cta ? (
              <Reveal delay={0.24}>
                <div className="mt-9">
                  <Button href={cta.href} variant="primary">
                    {cta.label}
                  </Button>
                </div>
              </Reveal>
            ) : null}
          </div>

          <Reveal className={reverse ? "lg:order-1" : "lg:order-2"}>
            <div className="relative overflow-hidden rounded-[2rem] shadow-card">
              <Image
                src={picture.src}
                alt={picture.alt}
                width={picture.width}
                height={picture.height}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-full w-full object-cover"
                style={objectPosition ? { objectPosition } : undefined}
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
