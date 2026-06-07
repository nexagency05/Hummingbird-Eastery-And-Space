import type { Metadata } from "next";
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  Navigation,
  Instagram,
  Facebook,
  Twitter,
  Bike,
  type LucideIcon,
} from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section, Container, Eyebrow } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { breadcrumbSchema, jsonLdProps } from "@/lib/schema";
import { site } from "@/data/site";
import { waLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Kontak & Lokasi",
  description:
    "Temukan Hummingbird Eatery & Space di Jl. Progo No. 16, Bandung. Jam buka, peta, rute, reservasi WhatsApp, telepon, media sosial, dan tautan pesan antar.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Kontak & Lokasi — Hummingbird Eatery & Space",
    description: "Jl. Progo No. 16, Bandung · Buka tiap hari 07.00–22.00 · Reservasi via WhatsApp.",
    url: "/contact",
  },
};

const socials: { icon: LucideIcon; label: string; href: string }[] = [
  { icon: Instagram, label: "Instagram", href: site.social.instagram },
  { icon: Facebook, label: "Facebook", href: site.social.facebook },
  { icon: Twitter, label: "X (Twitter)", href: site.social.twitter },
];

export default function ContactPage() {
  return (
    <>
      <script
        {...jsonLdProps(
          breadcrumbSchema([
            { name: "Beranda", path: "/" },
            { name: "Kontak", path: "/contact" },
          ])
        )}
      />

      <PageHero
        eyebrow="Kunjungi Kami"
        title="Kontak & lokasi"
        subtitle="Kami buka setiap hari di jantung Kota Bandung yang asri. Datang dan anggap seperti rumah sendiri."
        image="exterior-garden-patio-1"
        crumbs={[{ name: "Beranda", href: "/" }, { name: "Kontak" }]}
      >
        <Button href={site.maps.directions} variant="gold" external>
          <Navigation size={16} /> Lihat Rute
        </Button>
        <Button href="/reservation" variant="light">
          Reservasi Meja
        </Button>
      </PageHero>

      <Section tone="cream" spacing="default">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            {/* Details */}
            <div>
              <Eyebrow>Hubungi Kami</Eyebrow>
              <h2 className="mt-3 font-serif text-3xl text-ink md:text-4xl">
                Semua yang Anda butuhkan untuk menemukan kami
              </h2>

              <div className="mt-8 space-y-4">
                <InfoCard icon={MapPin} title="Alamat">
                  <p className="text-ink-600">{site.address.full}</p>
                  <a
                    href={site.maps.place}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-sm font-semibold text-gold-700 hover:underline"
                  >
                    Lihat di Google Maps →
                  </a>
                </InfoCard>

                <InfoCard icon={Clock} title="Jam Buka">
                  <p className="text-ink-600">
                    <span className="font-semibold text-ink">{site.hours.days}</span>
                    <br />
                    {site.hours.display}
                  </p>
                </InfoCard>

                <div className="grid gap-4 sm:grid-cols-2">
                  <InfoCard icon={MessageCircle} title="WhatsApp">
                    <a href={waLink()} target="_blank" rel="noopener noreferrer" className="text-ink-600 hover:text-gold-700">
                      {site.phoneDisplay}
                    </a>
                  </InfoCard>
                  <InfoCard icon={Phone} title="Telepon">
                    <span className="text-ink-600">{site.landline}</span>
                  </InfoCard>
                </div>

                <InfoCard icon={Bike} title="Pesan Antar">
                  <div className="flex flex-wrap gap-3">
                    <a href={site.ordering.gofood} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-gold-700 hover:underline">
                      Pesan via GoFood
                    </a>
                    <span className="text-ink-300">·</span>
                    <a href={site.ordering.grabfood} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-gold-700 hover:underline">
                      Pesan via GrabFood
                    </a>
                  </div>
                </InfoCard>
              </div>

              {/* Socials */}
              <div className="mt-8">
                <p className="font-display text-[0.7rem] uppercase tracking-widest2 text-gold-700">
                  Ikuti Kami
                </p>
                <div className="mt-3 flex gap-3">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink-200 text-ink transition-all hover:-translate-y-0.5 hover:border-gold-500 hover:text-gold-700"
                    >
                      <s.icon size={18} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Map */}
            <Reveal>
              <div className="h-full min-h-[420px] overflow-hidden rounded-[2rem] border border-ink-100 shadow-card">
                <iframe
                  title={`Peta menuju ${site.name}`}
                  src={site.maps.embed}
                  className="h-full min-h-[420px] w-full"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Reserve CTA */}
      <Section tone="ink" spacing="default">
        <Container className="flex flex-col items-center gap-6 text-center">
          <Reveal>
            <h2 className="font-serif text-display-sm font-medium text-cream">
              Mari bersantap bersama kami
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-xl text-cream/75">
              Reservasi meja Anda sekarang, atau langsung mampir — selalu ada sambutan hangat menanti
              di Hummingbird.
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <div className="flex flex-wrap justify-center gap-3">
              <Button href="/reservation" variant="gold" size="lg">
                Reservasi Meja
              </Button>
              <Button href={waLink("Halo Hummingbird! Saya ingin membuat reservasi.")} variant="light" size="lg" external>
                <MessageCircle size={16} /> Hubungi via WhatsApp
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}

function InfoCard({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-ink-100 bg-white p-6">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gold-50 text-gold-700">
          <Icon size={18} />
        </span>
        <h3 className="font-display text-[0.7rem] uppercase tracking-widest2 text-ink-500">
          {title}
        </h3>
      </div>
      <div className="mt-3">{children}</div>
    </div>
  );
}
