import Image from "next/image";
import { Section, Container, Eyebrow, Ornament } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { Stars } from "@/components/ui/Stars";
import { Button } from "@/components/ui/Button";
import { img } from "@/lib/images";
import { site } from "@/data/site";

const stats = [
  { value: "4,7★", label: `${(site.ratings.google.count / 1000).toFixed(0)}rb+ ulasan Google` },
  { value: "#2", label: "dari 1.326 di Bandung · Tripadvisor" },
  { value: "Tiap Hari", label: "Buka 07.00 – 22.00 WIB" },
  { value: "Ya!", label: "Ada playground anak" },
];

export function Welcome() {
  const main = img("interior-daylight-dining");
  const inset = img("food-signature-drinks");

  return (
    <Section id="welcome" tone="cream" spacing="loose">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Imagery */}
          <Reveal className="relative">
            <div className="relative overflow-hidden rounded-[2rem] shadow-card">
              <Image
                src={main.src}
                alt={main.alt}
                width={main.width}
                height={main.height}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-full w-full object-cover"
              />
            </div>
            {/* Floating inset image */}
            <div className="absolute -bottom-8 -right-4 hidden w-40 overflow-hidden rounded-2xl border-4 border-cream shadow-lift sm:block lg:w-48">
              <Image
                src={inset.src}
                alt={inset.alt}
                width={inset.width}
                height={inset.height}
                sizes="200px"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            {/* Rating chip */}
            <div className="absolute -left-4 top-8 hidden rounded-2xl bg-ink px-5 py-4 text-cream shadow-lift sm:block">
              <Stars value={site.ratings.google.value} size={14} />
              <p className="mt-1.5 text-xs text-cream/70">
                Dicintai {Math.round(site.ratings.google.count / 1000)}.000+ tamu
              </p>
            </div>
          </Reveal>

          {/* Copy */}
          <div>
            <Eyebrow>Rumah Kedua yang Menghangatkan</Eyebrow>
            <Reveal delay={0.05}>
              <h2 className="mt-4 font-serif text-display-sm font-medium leading-[1.06] text-ink">
                Sudut hangat Bandung, untuk orang-orang tersayang
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 text-lg leading-relaxed text-ink-500">
                Hummingbird Eatery &amp; Space adalah destinasi kuliner keluarga premium tempat cahaya
                alami yang cerah, kayu yang hangat, dan rimbunnya tanaman hijau berpadu. Dari brunch
                santai di akhir pekan hingga perayaan istimewa, setiap detail dirancang agar keluarga
                langsung merasa seperti di rumah.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-4 leading-relaxed text-ink-500">
                Menu lengkap sepanjang hari berisi favorit Indonesia dan internasional, tempat duduk
                indoor dan taman yang luas, ruang privat untuk berkumpul, serta playground anak —
                semuanya dalam satu atap yang hangat.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-4">
                {stats.map((s) => (
                  <div key={s.label}>
                    <dt className="font-serif text-3xl text-gold-700">{s.value}</dt>
                    <dd className="mt-1 text-xs leading-snug text-ink-400">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Button href="/about" variant="primary">
                  Kisah Kami
                </Button>
                <Button href="/reservation" variant="outline">
                  Reservasi Meja
                </Button>
              </div>
            </Reveal>
          </div>
        </div>

        <Ornament className="mt-20" />
      </Container>
    </Section>
  );
}
