import type { Metadata } from "next";
import { Heart, Sparkles, Users, Leaf, type LucideIcon } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SplitFeature } from "@/components/ui/SplitFeature";
import { Section, Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { VisitCTA } from "@/components/sections/VisitCTA";
import { breadcrumbSchema, jsonLdProps } from "@/lib/schema";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Tentang — Kisah Kami",
  description:
    "Kisah, filosofi, dan hati di balik Hummingbird Eatery & Space — destinasi kuliner keluarga premium di Bandung yang dirancang terasa seperti rumah kedua yang menghangatkan.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "Tentang Hummingbird Eatery & Space",
    description:
      "Destinasi kuliner yang mengutamakan keluarga di Bandung — keramahan yang hangat, suasana senyaman rumah, dan kecintaan menyatukan orang-orang.",
    url: "/about",
  },
};

const values: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Heart, title: "Keramahan yang Hangat", text: "Kami menyambut setiap tamu layaknya keluarga — karena memang begitulah seharusnya." },
  { icon: Users, title: "Mengutamakan Keluarga", text: "Dari balita hingga kakek-nenek, setiap generasi punya tempat dan ceritanya di sini." },
  { icon: Sparkles, title: "Ketelatenan yang Tenang", text: "Masakan yang penuh perhatian dan ruang yang indah, dibuat dengan saksama tanpa rumit." },
  { icon: Leaf, title: "Berakar di Bandung", text: "Kehangatan lokal dan sejuknya udara kota tercinta, hadir dalam segala yang kami lakukan." },
];

export default function AboutPage() {
  return (
    <>
      <script
        {...jsonLdProps(
          breadcrumbSchema([
            { name: "Beranda", path: "/" },
            { name: "Tentang", path: "/about" },
          ])
        )}
      />

      <PageHero
        eyebrow="Kisah Kami"
        title="Rumah kedua yang menghangatkan"
        subtitle="Lebih dari sekadar restoran — Hummingbird adalah sudut hangat Bandung untuk berkumpul, berlama-lama, dan menciptakan kenangan."
        image="interior-magic-ambience"
        crumbs={[{ name: "Beranda", href: "/" }, { name: "Tentang" }]}
      />

      {/* Story */}
      <SplitFeature
        eyebrow="Kisah Hummingbird"
        title="Lahir dari kecintaan berkumpul"
        image="interior-corner-stories"
        reverse
        tone="cream"
      >
        <p>
          Hummingbird Eatery &amp; Space berawal dari keyakinan sederhana: momen terbaik dalam hidup
          terjadi di sekitar meja makan. Kami ingin menciptakan tempat di jantung Kota Bandung tempat
          keluarga bisa melambat, bernapas, dan menikmati kebersamaan lewat hidangan yang dibuat
          dengan cinta.
        </p>
        <p>
          Yang tumbuh kemudian adalah rumah penuh cahaya dengan kayu yang hangat, tanaman hijau yang
          rimbun, dan kenyamanan yang mudah — ruang yang menyambut secangkir kopi singkat, brunch
          panjang akhir pekan, hingga perayaan terbesar sekalipun.
        </p>
      </SplitFeature>

      {/* Philosophy */}
      <Section tone="white" spacing="default">
        <Container>
          <SectionHeading
            eyebrow="Filosofi Kami"
            title="Detail kecil, keramahan yang tulus"
            description="Segala yang kami lakukan berpijak pada beberapa nilai sederhana — nilai yang sama yang Anda temukan di rumah yang bahagia."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={(i % 4) * 0.08}>
                <div className="h-full rounded-3xl border border-ink-100 bg-cream p-8 text-center transition-all duration-500 hover:-translate-y-1 hover:shadow-card">
                  <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-50 text-gold-700">
                    <v.icon size={26} strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-5 font-serif text-2xl text-ink">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Pull quote */}
      <Section tone="ink" spacing="loose">
        <Container size="narrow" className="text-center">
          <Reveal>
            <p className="font-display text-xs uppercase tracking-widest2 text-gold-400">
              Janji Kami
            </p>
            <blockquote className="mt-6 font-serif text-3xl leading-snug text-cream md:text-4xl">
              &ldquo;Suasana yang hangat, restoran keluarga, hidangan yang hangat — dan kenangan yang
              lebih hangat lagi. Mari bersantap bersama kami.&rdquo;
            </blockquote>
            <p className="mt-6 text-sm text-cream/60">— Keluarga Hummingbird, Bandung</p>
          </Reveal>
        </Container>
      </Section>

      {/* Family first */}
      <SplitFeature
        eyebrow="Mengutamakan Keluarga"
        title="Tempat semua generasi merasa diterima"
        image="family-communal-table"
        tone="cream"
        bullets={[
          "Playground anak khusus dan menu anak sungguhan",
          "Meja komunal luas untuk pesta keluarga besar",
          "VIP room privat untuk ulang tahun dan momen istimewa",
        ]}
        cta={{ label: "Lihat Playground", href: "/playground" }}
      >
        <p>
          Kami merancang Hummingbird berpusat pada keluarga. Artinya, ada ruang untuk si kecil
          berlarian, kenyamanan untuk kakek-nenek, dan tempo yang santai agar semua orang bisa
          menikmati kebersamaan.
        </p>
      </SplitFeature>

      {/* Homey atmosphere */}
      <SplitFeature
        eyebrow="Suasana Senyaman Rumah"
        title="Cahaya, kehangatan, dan ruang untuk bernapas"
        image="interior-daylight-dining"
        reverse
        tone="linen"
      >
        <p>
          Cahaya alami yang cerah masuk melalui jendela-jendela tinggi menerpa kayu yang hangat dan
          tanaman hijau yang lembut. Ruang indoor menyatu dengan taman terbuka, lengkap dengan sudut
          semi-privat yang nyaman untuk momen yang lebih tenang.
        </p>
        <p>
          Inilah tempat yang Anda datangi untuk makan siang, lalu dengan senang hati menghabiskan
          sepanjang sore.
        </p>
      </SplitFeature>

      {/* Bandung heritage */}
      <SplitFeature
        eyebrow="Warisan Bandung"
        title="Bangga menjadi bagian kota tercinta"
        image="exterior-garden-patio-2"
        tone="cream"
      >
        <p>
          Berlokasi di Jl. Progo, di jantung {site.address.city.replace("Kota ", "")} yang asri,
          Hummingbird menyatu dengan denyut Kota Bandung — kota yang terkenal dengan udara sejuk,
          semangat kreatif, dan kecintaan pada makanan enak.
        </p>
        <p>
          Kami merasa terhormat menjadi tempat berkumpul bagi keluarga, sahabat, dan wisatawan yang
          membuat kota ini terasa seperti rumah.
        </p>
      </SplitFeature>

      <VisitCTA />
    </>
  );
}
