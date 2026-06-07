import { Baby, Cookie, Users, PartyPopper, Car, Trees, type LucideIcon } from "lucide-react";
import { Section, Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

const reasons: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Baby, title: "Playground Anak", text: "Area bermain yang aman dan khusus membuat si kecil senang selagi Anda bersantai." },
  { icon: Cookie, title: "Menu Anak Sungguhan", text: "Hidangan sehat yang disukai anak, dibuat sesuai selera si kecil." },
  { icon: Users, title: "Cocok untuk Rombongan", text: "Meja komunal panjang dan tempat duduk lega untuk keluarga besar." },
  { icon: PartyPopper, title: "Ruang Privat & Acara", text: "VIP room dan ruang acara untuk ulang tahun, kumpul, dan perayaan." },
  { icon: Car, title: "Parkir Mudah", text: "Parkir di tempat yang nyaman — datang bersama keluarga tanpa ribet." },
  { icon: Trees, title: "Taman & Tempat Duduk Outdoor", text: "Ruang indoor yang cerah menyatu dengan teras taman yang asri dan segar." },
];

export function WhyFamilies() {
  return (
    <Section tone="cream" spacing="default">
      <Container>
        <SectionHeading
          eyebrow="Mengapa Keluarga Menyukai Hummingbird"
          title="Segala kebutuhan keluarga, dipikirkan dengan saksama"
          description="Detail-detail kecil dan keramahan yang tulus, mengubah makan biasa menjadi ritual keluarga favorit."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={(i % 3) * 0.08}>
              <div className="group h-full rounded-3xl border border-ink-100 bg-white p-8 transition-all duration-500 ease-smooth hover:-translate-y-1 hover:border-gold-300 hover:shadow-card">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-50 text-gold-700 transition-colors group-hover:bg-gold-600 group-hover:text-cream">
                  <r.icon size={26} strokeWidth={1.6} />
                </span>
                <h3 className="mt-6 font-serif text-2xl text-ink">{r.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-500">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
