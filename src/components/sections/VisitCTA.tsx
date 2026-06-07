import Image from "next/image";
import { Clock, MapPin, Phone, Navigation, type LucideIcon } from "lucide-react";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { img } from "@/lib/images";
import { site } from "@/data/site";
import { waLink } from "@/lib/utils";

export function VisitCTA() {
  const bg = img("interior-magic-ambience");

  return (
    <section className="relative overflow-hidden bg-ink text-cream">
      <Image
        src={bg.src}
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-30"
        style={{ objectPosition: "center 50%" }}
      />
      <div className="absolute inset-0 bg-ink-950/70" aria-hidden="true" />

      <Container className="relative z-10 grid items-center gap-12 py-20 md:py-28 lg:grid-cols-2">
        <div>
          <Eyebrow light>Rencanakan Kunjungan</Eyebrow>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-serif text-display-sm md:text-display font-medium leading-[1.04] text-cream">
              Meja Anda telah menanti
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-cream/80">
              Reservasi dalam hitungan detik lewat WhatsApp, atau langsung mampir — kami buka setiap
              hari di jantung Kota Bandung.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/reservation" variant="gold" size="lg">
                Reservasi Meja
              </Button>
              <Button
                href={site.maps.directions}
                variant="light"
                size="lg"
                external
              >
                <Navigation size={16} /> Lihat Rute
              </Button>
            </div>
          </Reveal>
        </div>

        {/* Info card */}
        <Reveal delay={0.1}>
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-md">
            <ul className="space-y-6">
              <InfoRow icon={Clock} title="Jam Buka">
                {site.hours.days}
                <br />
                <span className="text-gold-300">{site.hours.display}</span>
              </InfoRow>
              <InfoRow icon={MapPin} title="Lokasi">
                {site.address.full}
              </InfoRow>
              <InfoRow icon={Phone} title="Reservasi & WhatsApp">
                <a href={waLink()} className="hover:text-gold-300">
                  {site.phoneDisplay}
                </a>
              </InfoRow>
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function InfoRow({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex gap-4">
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-600/15 text-gold-400 ring-1 ring-gold-500/25">
        <Icon size={19} />
      </span>
      <div>
        <p className="font-display text-[0.7rem] uppercase tracking-widest2 text-gold-400">
          {title}
        </p>
        <p className="mt-1.5 leading-relaxed text-cream/85">{children}</p>
      </div>
    </li>
  );
}
