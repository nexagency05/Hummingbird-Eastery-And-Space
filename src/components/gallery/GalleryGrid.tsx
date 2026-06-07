"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/primitives";
import { galleryCategories } from "@/data/gallery";
import { cn } from "@/lib/utils";

export function GalleryGrid() {
  const [activeId, setActiveId] = useState(galleryCategories[0].id);
  const [index, setIndex] = useState<number | null>(null);

  const category = galleryCategories.find((c) => c.id === activeId) ?? galleryCategories[0];
  const images = category.images;
  const open = index !== null;

  const close = useCallback(() => setIndex(null), []);
  const next = useCallback(
    () => setIndex((i) => (i === null ? i : (i + 1) % images.length)),
    [images.length]
  );
  const prev = useCallback(
    () => setIndex((i) => (i === null ? i : (i - 1 + images.length) % images.length)),
    [images.length]
  );

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, next, prev]);

  const current = index !== null ? images[index] : null;

  return (
    <Container className="py-12">
      {/* Filter tabs */}
      <div className="no-scrollbar -mx-1 mb-10 flex flex-wrap gap-2 px-1">
        {galleryCategories.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => {
              setActiveId(c.id);
              setIndex(null);
            }}
            aria-pressed={activeId === c.id}
            className={cn(
              "rounded-full border px-5 py-2 text-sm font-medium transition-colors",
              activeId === c.id
                ? "border-ink bg-ink text-cream"
                : "border-ink-200 bg-white text-ink-500 hover:border-ink-400 hover:text-ink"
            )}
          >
            {c.label}
            <span className="ml-2 text-xs opacity-60">{c.images.length}</span>
          </button>
        ))}
      </div>

      {/* Masonry */}
      <div className="columns-2 gap-4 md:columns-3 lg:columns-4 [column-fill:_balance]">
        {images.map((image, i) => (
          <button
            key={image.slug + i}
            type="button"
            onClick={() => setIndex(i)}
            className="group relative mb-4 block w-full overflow-hidden rounded-2xl focus-visible:ring-2 focus-visible:ring-gold-600"
            aria-label={`View image: ${image.alt}`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="w-full transition-transform duration-700 ease-smooth group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-ink-950/0 transition-colors duration-300 group-hover:bg-ink-950/20" />
          </button>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {open && current ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink-950/97 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-cream transition-colors hover:bg-white/20"
            >
              <X size={22} />
            </button>

            <NavButton side="left" onClick={prev} />
            <NavButton side="right" onClick={next} />

            <motion.figure
              key={current.slug}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex max-h-[88vh] max-w-5xl flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                sizes="92vw"
                className="h-auto max-h-[82vh] w-auto rounded-lg object-contain"
                priority
              />
              <figcaption className="mt-4 flex items-center gap-3 text-sm text-cream/70">
                <span className="tabular-nums text-gold-400">
                  {(index ?? 0) + 1} / {images.length}
                </span>
                <span className="hidden max-w-md truncate sm:block">{current.alt}</span>
              </figcaption>
            </motion.figure>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </Container>
  );
}

function NavButton({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      aria-label={side === "left" ? "Previous image" : "Next image"}
      className={cn(
        "absolute top-1/2 z-10 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-cream transition-colors hover:bg-white/20",
        side === "left" ? "left-3 sm:left-6" : "right-3 sm:right-6"
      )}
    >
      {side === "left" ? <ChevronLeft size={24} /> : <ChevronRight size={24} />}
    </button>
  );
}
