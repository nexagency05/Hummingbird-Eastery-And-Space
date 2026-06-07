import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { img, type ImageSlug } from "@/lib/images";
import { cn } from "@/lib/utils";

export type Crumb = { name: string; href?: string };

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  crumbs,
  size = "default",
  objectPosition,
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image: ImageSlug;
  crumbs?: Crumb[];
  size?: "default" | "tall";
  objectPosition?: string;
  children?: React.ReactNode;
}) {
  const hero = img(image);
  return (
    <section
      className={cn(
        "relative flex items-end overflow-hidden bg-ink text-cream",
        size === "tall" ? "min-h-[78vh]" : "min-h-[62vh]"
      )}
    >
      <Image
        src={hero.src}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
        style={{ objectPosition: objectPosition ?? "center 35%" }}
      />
      <div className="absolute inset-0 bg-ink-veil" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/20 to-ink-950/40" aria-hidden="true" />

      <Container className="relative z-10 pb-16 pt-[calc(var(--header-h)+3rem)]">
        <Reveal className="max-w-3xl">
          {eyebrow ? <Eyebrow light>{eyebrow}</Eyebrow> : null}
          <h1 className="mt-4 font-serif text-display-sm md:text-display font-medium leading-[1.04] text-cream">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-5 max-w-xl text-base md:text-lg leading-relaxed text-cream/80">
              {subtitle}
            </p>
          ) : null}
          {children ? <div className="mt-8 flex flex-wrap gap-3">{children}</div> : null}
        </Reveal>

        {crumbs && crumbs.length ? (
          <nav aria-label="Navigasi halaman" className="mt-10">
            <ol className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-cream/60">
              {crumbs.map((c, i) => (
                <li key={c.name} className="flex items-center gap-2">
                  {i > 0 ? <ChevronRight size={12} className="text-gold-500/70" /> : null}
                  {c.href ? (
                    <Link href={c.href} className="hover:text-gold-300">
                      {c.name}
                    </Link>
                  ) : (
                    <span className="text-cream/90">{c.name}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
      </Container>
    </section>
  );
}
