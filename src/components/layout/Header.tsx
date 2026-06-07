"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone, MapPin, Instagram } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { Button } from "@/components/ui/Button";
import { mainNav, reservationItem } from "@/data/nav";
import { site } from "@/data/site";
import { waLink, cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock scroll + Escape to close while the mobile menu is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled || open;
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-smooth",
        solid
          ? "bg-cream/95 backdrop-blur-md shadow-soft border-b border-ink-100/60"
          : "bg-gradient-to-b from-ink-950/55 to-transparent"
      )}
    >
      <div className="container flex h-[var(--header-h)] items-center justify-between gap-4">
        <Link href="/" aria-label={`${site.name} — beranda`} className="relative z-10 py-2">
          <BrandMark light={!solid} />
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-8">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "link-underline text-sm font-medium tracking-wide transition-colors",
                solid ? "text-ink-700 hover:text-ink" : "text-cream/90 hover:text-white",
                isActive(item.href) && (solid ? "text-gold-700" : "text-gold-300")
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button href={reservationItem.href} variant={solid ? "primary" : "gold"} size="sm">
            {reservationItem.label}
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          className={cn(
            "lg:hidden relative z-10 -mr-1 inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors",
            solid ? "text-ink hover:bg-ink-50" : "text-cream hover:bg-white/10"
          )}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden fixed inset-x-0 top-[var(--header-h)] z-40 h-[calc(100dvh-var(--header-h))] bg-ink text-cream"
          >
            <div className="container flex h-full flex-col overflow-y-auto py-8">
              <nav aria-label="Navigasi seluler" className="flex flex-col">
                {[...mainNav, reservationItem].map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between border-b border-white/10 py-4 font-serif text-3xl",
                        isActive(item.href) ? "text-gold-400" : "text-cream"
                      )}
                    >
                      {item.label}
                      <span className="text-gold-500/70 text-xl">&#8250;</span>
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="mt-auto pt-8 space-y-4 text-cream/80">
                <a href={waLink()} className="flex items-center gap-3 text-sm hover:text-gold-300">
                  <Phone size={16} className="text-gold-500" /> {site.phoneDisplay}
                </a>
                <a
                  href={site.maps.place}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm hover:text-gold-300"
                >
                  <MapPin size={16} className="text-gold-500" /> {site.address.full}
                </a>
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm hover:text-gold-300"
                >
                  <Instagram size={16} className="text-gold-500" /> {site.social.instagramHandle}
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
