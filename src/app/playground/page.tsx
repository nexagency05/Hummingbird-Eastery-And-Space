import type { Metadata } from "next";
import Image from "next/image";
import {
  Blocks,
  Eye,
  Trees,
  Cookie,
  ShieldCheck,
  Sparkles,
  PartyPopper,
  Heart,
  type LucideIcon,
} from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SplitFeature } from "@/components/ui/SplitFeature";
import { Section, Container, SectionHeading, Eyebrow } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { VisitCTA } from "@/components/sections/VisitCTA";
import { breadcrumbSchema, jsonLdProps } from "@/lib/schema";
import { img, type ImageSlug } from "@/lib/images";

export const metadata: Metadata = {
  title: "Playground & Fasilitas Keluarga",
  description:
    "Hummingbird Eatery & Space adalah restoran ramah keluarga di Bandung dengan playground anak khusus, menu anak, high chair, area taman, dan lingkungan yang bersih serta ramah orang tua.",
  alternates: { canonical: "/playground" },
  openGraph: {
    title: "Playground & Fasilitas Keluarga — Hummingbird Eatery & Space",
    description:
      "Playground anak khusus, menu anak sungguhan, dan lingkungan yang tenang serta ramah orang tua di jantung Kota Bandung.",
    url: "/playground",
  },
};

const facilities: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Blocks, title: "Playground Khusus", text: "Area bermain yang disediakan khusus agar si kecil bisa berlari, memanjat, dan berimajinasi." },
  { icon: Eye, title: "Selalu Terlihat", text: "Area bermain mudah terlihat dari ruang makan — bersantai sambil tetap mengawasi." },
  { icon: Trees, title: "Indoor & Terbuka", text: "Tempat duduk indoor yang cerah menyatu dengan taman hijau, jadi bermain tak bergantung cuaca." },
  { icon: Cookie, title: "Menu Anak Sungguhan", text: "Hidangan sehat yang disukai anak, dari nasi goreng hingga creamy fish pasta." },
  { icon: ShieldCheck, title: "Bersih & Terawat", text: "Ruang selalu dijaga rapi dan terawat sepanjang hari." },
  { icon: Sparkles, title: "Ramah Orang Tua", text: "High chair tersedia, ruang untuk stroller, dan tempat duduk nyaman tanpa terburu-buru." },
  { icon: PartyPopper, title: "Ulang Tahun Anak", text: "Ruang privat dan area acara membuat perayaan anak jadi mudah." },
  { icon: Heart, title: "Semua Disambut", text: "Dari balita hingga kakek-nenek, seluruh keluarga langsung merasa di rumah." },
];

// Real family-friendly spaces. ⤵ To strengthen this page, drop dedicated
// playground photos into /public/images and swap these slugs.
const spaceImages: ImageSlug[] = [
  "exterior-garden-patio-2",
  "family-communal-table",
  "interior-daylight-dining",
  "interior-dining-hall",
];

const safety = [
  "Area bermain berada dalam jangkauan pandang dari ruang makan",
  "Tata ruang luas dan nyaman dengan tempat untuk stroller dan kereta bayi",
  "Fasilitas bersih dan terawat sepanjang hari",
  "Tim yang ramah siap membantu keluarga merasa nyaman",
];

export default function PlaygroundPage() {
  return (
    <>
      <script
        {...jsonLdProps(
          breadcrumbSchema([
            { name: "Beranda", path: "/" },
            { name: "Playground", path: "/playground" },
          ])
        )}
      />

      <PageHero
        eyebrow="Untuk Si Kecil"
        title="Tempat anak menjadi tamu istimewa"
        subtitle="Playground khusus, taman yang asri, dan lingkungan yang tenang serta ramah orang tua — agar seluruh keluarga bisa bersantai dan menikmati hari."
        image="exterior-garden-patio-1"
        crumbs={[{ name: "Beranda", href: "/" }, { name: "Playground" }]}
      >
        <Button href="/reservation" variant="gold">
          Rencanakan Kunjungan Keluarga
        </Button>
      </PageHero>

      {/* Intro */}
      <SplitFeature
        eyebrow="Tempat Bermain"
        title="Petualang cilik, orang tua bahagia"
        image="family-communal-table"
        reverse
        tone="cream"
        bullets={[
          "Tempat aman bagi anak untuk bermain selagi Anda bersantap",
          "Taman terbuka dan ruang indoor yang cerah",
          "Hanya beberapa langkah dari meja Anda",
        ]}
        cta={{ label: "Reservasi Meja", href: "/reservation" }}
      >
        <p>
          Kami percaya restoran keluarga yang baik harus nyaman untuk semua orang di meja — termasuk
          tamu termuda. Itulah mengapa Hummingbird memadukan menu lengkap sepanjang hari dengan
          playground anak khusus dan ruang yang lega untuk bermain.
        </p>
        <p>
          Si kecil sibuk bermain dengan gembira, sementara orang tua akhirnya bisa menikmati hidangan
          hangat dan obrolan santai. Semua senang.
        </p>
      </SplitFeature>

      {/* Facilities grid */}
      <Section tone="white" spacing="default">
        <Container>
          <SectionHeading
            eyebrow="Fasilitas Keluarga"
            title="Segala yang dibutuhkan si kecil (dan orang tua)"
            description="Sentuhan penuh perhatian yang membuat mengajak seluruh keluarga terasa mudah."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {facilities.map((f, i) => (
              <Reveal key={f.title} delay={(i % 4) * 0.07}>
                <div className="h-full rounded-3xl border border-ink-100 bg-cream p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-card">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-50 text-gold-700">
                    <f.icon size={24} strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-5 font-serif text-xl text-ink">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Safety / peace of mind */}
      <Section tone="ink" spacing="default">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <Eyebrow light>Ketenangan Hati</Eyebrow>
              <Reveal delay={0.05}>
                <h2 className="mt-4 font-serif text-display-sm font-medium leading-[1.08] text-cream">
                  Tenang — kami sudah memikirkan hal-hal kecil
                </h2>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream/75">
                  Acara keluarga seharusnya terasa mudah. Tim dan ruang kami disiapkan untuk membantu
                  orang tua bersantai sementara anak-anak bermain di dekatnya.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <ul className="mt-8 space-y-3.5">
                  {safety.map((s) => (
                    <li key={s} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-600/20 text-gold-400">
                        <ShieldCheck size={14} />
                      </span>
                      <span className="text-cream/80">{s}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <Reveal>
              <figure className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
                <p className="font-serif text-2xl leading-snug text-cream">
                  &ldquo;Datang bersama balita saya dan sepanjang waktu terasa santai. Area bermain
                  yang aman terlihat dari meja kami — akhirnya ada tempat premium yang benar-benar
                  ramah anak.&rdquo;
                </p>
                <figcaption className="mt-5 text-sm text-cream/60">
                  — Sarah W., ulasan Google
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Family spaces strip */}
      <Section tone="cream" spacing="default">
        <Container>
          <SectionHeading
            eyebrow="Ruang Ramah Keluarga Kami"
            title="Ruang lega untuk seluruh keluarga"
            description="Dari meja taman hingga ruang indoor yang luas — datang dan anggap seperti rumah sendiri."
          />
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {spaceImages.map((slug, i) => {
              const image = img(slug);
              return (
                <Reveal key={slug} delay={(i % 4) * 0.06}>
                  <div className="overflow-hidden rounded-2xl shadow-soft">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      <VisitCTA />
    </>
  );
}
