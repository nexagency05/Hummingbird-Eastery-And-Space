import Image from "next/image";
import { Star, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/primitives";
import { img } from "@/lib/images";
import { site } from "@/data/site";

export function Hero() {
  const hero = img("interior-corner-stories");
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink text-cream">
      {/* Background image with subtle ken-burns */}
      <div className="absolute inset-0 animate-ken-burns">
        <Image
          src={hero.src}
          alt="The warm, light-filled dining room at Hummingbird Eatery & Space in Bandung"
          fill
          priority
          sizes="100vw"
          quality={82}
          className="object-cover"
          style={{ objectPosition: "center 40%" }}
        />
      </div>
      {/* Scrims for legibility — strong on the left where the headline sits */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-ink-950/90 via-ink-950/55 to-ink-950/15"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-ink-950/45"
        aria-hidden="true"
      />

      <Container className="relative z-10 pt-[var(--header-h)]">
        <div className="max-w-2xl">
          <div
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium backdrop-blur-sm animate-fade-in"
            style={{ animationDelay: "0.1s" }}
          >
            <Star size={14} className="fill-gold-400 text-gold-400" />
            <span className="tabular-nums font-semibold">{site.ratings.google.value}</span>
            <span className="text-cream/70">
              · {site.ratings.google.count.toLocaleString("id-ID")}+ ulasan Google
            </span>
          </div>

          <p
            className="eyebrow mt-6 text-gold-300 animate-fade-up"
            style={{ animationDelay: "0.2s" }}
          >
            Restoran Keluarga Premium · Bandung
          </p>

          <h1
            className="mt-4 font-serif text-display md:text-display-lg font-medium leading-[0.98] animate-fade-up"
            style={{ animationDelay: "0.32s" }}
          >
            Tempat Keluarga Berkumpul,
            <br />
            <span className="text-gold-300">Cerita Bermula</span>
          </h1>

          <p
            className="mt-6 max-w-xl text-lg leading-relaxed text-cream/85 animate-fade-up"
            style={{ animationDelay: "0.46s" }}
          >
            Rasakan keramahan yang hangat, hidangan lezat, dan momen tak terlupakan di jantung Kota
            Bandung — rumah kedua yang menghangatkan.
          </p>

          <div
            className="mt-9 flex flex-wrap items-center gap-4 animate-fade-up"
            style={{ animationDelay: "0.6s" }}
          >
            <Button href="/reservation" variant="gold" size="lg">
              Reservasi Meja
            </Button>
            <Button href="/menu" variant="light" size="lg">
              Lihat Menu
            </Button>
          </div>
        </div>
      </Container>

      {/* Scroll cue */}
      <a
        href="#welcome"
        aria-label="Gulir ke konten"
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-cream/60 transition-colors hover:text-cream md:flex"
      >
        <span className="text-[0.65rem] uppercase tracking-widest2">Jelajahi</span>
        <ChevronDown size={20} className="motion-safe:animate-fade-in" />
      </a>
    </section>
  );
}
