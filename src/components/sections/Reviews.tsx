"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight, Quote, ExternalLink } from "lucide-react";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { Stars } from "@/components/ui/Stars";
import { reviews, reviewHighlights } from "@/data/reviews";
import { site } from "@/data/site";

export function Reviews() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const amount = Math.min(el.clientWidth * 0.85, 420);
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <section className="bg-sand py-20 md:py-28">
      <Container>
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <Eyebrow>Dicintai Warga Bandung</Eyebrow>
            <Reveal delay={0.05}>
              <h2 className="mt-4 font-serif text-display-sm font-medium leading-[1.06] text-ink">
                Bukan sekadar kata kami
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
                <div className="flex items-center gap-3">
                  <span className="font-serif text-5xl leading-none text-ink">
                    {site.ratings.google.value}
                  </span>
                  <div>
                    <Stars value={site.ratings.google.value} size={16} />
                    <p className="mt-1 text-xs text-ink-400">
                      {site.ratings.google.count.toLocaleString("id-ID")} ulasan Google
                    </p>
                  </div>
                </div>
                <div className="h-10 w-px bg-ink-200" />
                <div>
                  <p className="font-serif text-2xl leading-none text-ink">
                    #{site.ratings.tripadvisor.rank}{" "}
                    <span className="text-base text-ink-400">
                      dari {site.ratings.tripadvisor.total.toLocaleString("id-ID")}
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-ink-400">
                    di Bandung · {site.ratings.tripadvisor.value}★ di Tripadvisor
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Carousel controls */}
          <div className="hidden gap-2 lg:flex">
            <CarouselButton dir={-1} onClick={() => scroll(-1)} />
            <CarouselButton dir={1} onClick={() => scroll(1)} />
          </div>
        </div>

        {/* Highlight chips */}
        <Reveal delay={0.12}>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {reviewHighlights.map((h) => (
              <li
                key={h}
                className="rounded-full border border-gold-300/60 bg-gold-50 px-4 py-1.5 text-xs font-medium text-gold-800"
              >
                {h}
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Track */}
        <div
          ref={trackRef}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
          role="region"
          aria-label="Ulasan tamu"
        >
          {reviews.map((r) => (
            <article
              key={r.name}
              className="flex w-[85%] shrink-0 snap-start flex-col rounded-3xl bg-white p-7 shadow-soft sm:w-[360px]"
            >
              <Quote size={28} className="text-gold-400" aria-hidden="true" />
              <Stars value={r.rating} size={15} className="mt-4" />
              <p className="mt-4 flex-1 leading-relaxed text-ink-600">&ldquo;{r.text}&rdquo;</p>
              <div className="mt-6 flex items-center gap-3 border-t border-ink-100 pt-5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-semibold text-cream">
                  {r.initials}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-semibold text-ink">{r.name}</p>
                  <p className="text-xs text-ink-400">
                    {r.source} · {r.date}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between gap-4">
          <a
            href={site.maps.reviews}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-gold-700"
          >
            Baca semua ulasan di Google
            <ExternalLink size={15} />
          </a>
          <div className="flex gap-2 lg:hidden">
            <CarouselButton dir={-1} onClick={() => scroll(-1)} />
            <CarouselButton dir={1} onClick={() => scroll(1)} />
          </div>
        </div>
      </Container>
    </section>
  );
}

function CarouselButton({ dir, onClick }: { dir: 1 | -1; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === 1 ? "Ulasan berikutnya" : "Ulasan sebelumnya"}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink-200 bg-white text-ink transition-all hover:border-ink hover:bg-ink hover:text-cream"
    >
      {dir === 1 ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
    </button>
  );
}
