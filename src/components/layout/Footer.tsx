import Link from "next/link";
import { MapPin, Clock, Phone, Instagram, Facebook, Twitter, UtensilsCrossed } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/primitives";
import { footerNav } from "@/data/nav";
import { site } from "@/data/site";
import { waLink } from "@/lib/utils";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-cream/80">
      {/* CTA band */}
      <div className="border-b border-white/10">
        <Container className="flex flex-col items-center gap-6 py-14 text-center md:flex-row md:justify-between md:text-left">
          <div className="max-w-xl">
            <p className="eyebrow text-gold-400">Meja Anda telah menanti</p>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl text-cream">
              Kumpulkan orang-orang tersayang.
            </h2>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button href="/reservation" variant="gold" size="lg">
              Reservasi Meja
            </Button>
            <Button href={waLink(`Halo Hummingbird! Saya ingin membuat reservasi.`)} variant="light" size="lg">
              Hubungi via WhatsApp
            </Button>
          </div>
        </Container>
      </div>

      {/* Main */}
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <BrandMark light />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/70">
            Rumah kedua yang menghangatkan di jantung Kota Bandung — keramahan yang tulus, menu
            lengkap sepanjang hari, dan playground anak yang disukai seluruh keluarga.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <SocialIcon href={site.social.instagram} label="Instagram">
              <Instagram size={18} />
            </SocialIcon>
            <SocialIcon href={site.social.facebook} label="Facebook">
              <Facebook size={18} />
            </SocialIcon>
            <SocialIcon href={site.social.twitter} label="X (Twitter)">
              <Twitter size={18} />
            </SocialIcon>
          </div>
        </div>

        {footerNav.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h3 className="font-display text-xs uppercase tracking-widest2 text-gold-400">
              {group.title}
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {group.items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-cream/70 transition-colors hover:text-gold-300">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <h3 className="font-display text-xs uppercase tracking-widest2 text-gold-400">Kunjungi Kami</h3>
          <ul className="mt-5 space-y-4 text-sm text-cream/70">
            <li className="flex gap-3">
              <MapPin size={17} className="mt-0.5 shrink-0 text-gold-500" />
              <a href={site.maps.place} target="_blank" rel="noopener noreferrer" className="hover:text-gold-300">
                {site.address.full}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock size={17} className="mt-0.5 shrink-0 text-gold-500" />
              <span>
                {site.hours.days}
                <br />
                {site.hours.display}
              </span>
            </li>
            <li className="flex gap-3">
              <Phone size={17} className="mt-0.5 shrink-0 text-gold-500" />
              <a href={waLink()} className="hover:text-gold-300">
                {site.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <UtensilsCrossed size={17} className="mt-0.5 shrink-0 text-gold-500" />
              <span className="flex gap-3">
                <a href={site.ordering.gofood} target="_blank" rel="noopener noreferrer" className="hover:text-gold-300">
                  GoFood
                </a>
                <span className="text-cream/30">·</span>
                <a href={site.ordering.grabfood} target="_blank" rel="noopener noreferrer" className="hover:text-gold-300">
                  GrabFood
                </a>
              </span>
            </li>
          </ul>
        </div>
      </Container>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream/50 sm:flex-row">
          <p>
            &copy; {year} {site.name}. Hak cipta dilindungi.
          </p>
          <p className="flex items-center gap-4">
            <Link href="/about" className="hover:text-gold-300">
              Kisah Kami
            </Link>
            <Link href="/contact" className="hover:text-gold-300">
              Kontak
            </Link>
            <span>Bandung, Indonesia</span>
          </p>
        </Container>
      </div>
    </footer>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-cream/80 transition-all hover:border-gold-500 hover:text-gold-400 hover:-translate-y-0.5"
    >
      {children}
    </a>
  );
}
