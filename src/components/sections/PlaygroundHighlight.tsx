import Image from "next/image";
import { Baby, ShieldCheck, Eye, Trees } from "lucide-react";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { img } from "@/lib/images";

const features = [
  { icon: Baby, title: "Ruang khusus anak", text: "Playground tersendiri agar si kecil bisa bermain selagi Anda bersantap." },
  { icon: Eye, title: "Terlihat dari meja", text: "Tenang karena area bermain mudah terlihat dari ruang makan." },
  { icon: Trees, title: "Indoor & terbuka", text: "Tempat duduk indoor yang cerah menyatu dengan taman hijau yang segar." },
  { icon: ShieldCheck, title: "Tenang & nyaman", text: "Lingkungan yang bersih, luas, dan ramah orang tua dari awal sampai akhir." },
];

export function PlaygroundHighlight() {
  const image = img("exterior-garden-patio-1");

  return (
    <section className="relative overflow-hidden bg-ink text-cream">
      <Container className="grid items-center gap-12 py-20 md:py-28 lg:grid-cols-2 lg:gap-16">
        <div>
          <Eyebrow light>Playground &amp; Fasilitas Keluarga</Eyebrow>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-serif text-display-sm font-medium leading-[1.06] text-cream">
              Playground yang bikin mereka ingin kembali
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream/75">
              Di Hummingbird, anak-anak adalah tamu istimewa. Playground anak dan taman terbuka kami
              memberi ruang bagi si kecil untuk bermain dan berimajinasi — agar orang tua dapat
              menikmati hidangan dengan santai dan tenang.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={0.16 + i * 0.06}>
                <div className="flex gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-600/15 text-gold-400 ring-1 ring-gold-500/30">
                    <f.icon size={20} />
                  </span>
                  <div>
                    <h3 className="font-serif text-xl text-cream">{f.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-cream/65">{f.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.4}>
            <div className="mt-10">
              <Button href="/playground" variant="gold" size="lg">
                Jelajahi Playground
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal className="relative">
          <div className="relative overflow-hidden rounded-[2rem] shadow-lift ring-1 ring-white/10">
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/40 to-transparent" />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-cream px-6 py-5 text-ink shadow-lift sm:block">
            <p className="font-serif text-3xl leading-none text-gold-700">100%</p>
            <p className="mt-1 text-xs font-medium uppercase tracking-widest text-ink-400">
              Ramah keluarga
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
