import type { Metadata } from "next";
import { Clock, MapPin, MessageCircle, PartyPopper, PencilLine, Send, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ReservationForm } from "@/components/reservation/ReservationForm";
import { Section, Container, Eyebrow } from "@/components/ui/primitives";
import { breadcrumbSchema, jsonLdProps } from "@/lib/schema";
import { site } from "@/data/site";
import { waLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Reservasi — Pesan Meja",
  description:
    "Reservasi meja Anda di Hummingbird Eatery & Space, Bandung. Isi formulir singkat dan konfirmasi langsung lewat WhatsApp — pas untuk keluarga, rombongan besar, dan perayaan.",
  alternates: { canonical: "/reservation" },
  openGraph: {
    title: "Reservasi Meja — Hummingbird Eatery & Space",
    description: "Pesan meja keluarga Anda dalam hitungan detik, dikonfirmasi lewat WhatsApp.",
    url: "/reservation",
  },
};

const steps = [
  { icon: PencilLine, title: "Isi data Anda", text: "Nama, tanggal, waktu, dan jumlah tamu — kurang dari satu menit." },
  { icon: Send, title: "Kirim via WhatsApp", text: "Kami isikan pesannya; Anda tinggal tekan kirim." },
  { icon: CheckCircle2, title: "Kami konfirmasi meja Anda", text: "Tim kami membalas untuk mengonfirmasi reservasi Anda." },
];

export default function ReservationPage() {
  return (
    <>
      <script
        {...jsonLdProps(
          breadcrumbSchema([
            { name: "Beranda", path: "/" },
            { name: "Reservasi", path: "/reservation" },
          ])
        )}
      />

      <PageHero
        eyebrow="Reservasi"
        title="Reservasi meja"
        subtitle="Kumpulkan orang-orang tersayang. Pemesanan kurang dari satu menit dan dikonfirmasi langsung lewat WhatsApp."
        image="interior-evening-dining-1"
        crumbs={[{ name: "Beranda", href: "/" }, { name: "Reservasi" }]}
      />

      <Section tone="cream" spacing="default">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            {/* Form */}
            <div>
              <Eyebrow>Pesan Kunjungan Anda</Eyebrow>
              <h2 className="mt-3 font-serif text-3xl text-ink md:text-4xl">
                Beri tahu kami kapan Anda datang
              </h2>
              <p className="mt-3 max-w-xl text-ink-500">
                Reservasi disarankan saat akhir pekan dan hari libur — Hummingbird cepat penuh oleh
                keluarga-keluarga yang bahagia.
              </p>
              <div className="mt-8">
                <ReservationForm />
              </div>
            </div>

            {/* Sidebar */}
            <aside className="space-y-6">
              <div className="rounded-3xl bg-ink p-8 text-cream">
                <h3 className="font-serif text-2xl">Cara kerjanya</h3>
                <ol className="mt-6 space-y-6">
                  {steps.map((s, i) => (
                    <li key={s.title} className="flex gap-4">
                      <span className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-600/15 text-gold-400 ring-1 ring-gold-500/30">
                        <s.icon size={18} />
                        <span className="absolute -right-1 -top-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-gold-600 text-[0.65rem] font-bold text-ink-950">
                          {i + 1}
                        </span>
                      </span>
                      <div>
                        <p className="font-semibold text-cream">{s.title}</p>
                        <p className="mt-0.5 text-sm text-cream/65">{s.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-3xl border border-ink-100 bg-white p-8">
                <ul className="space-y-5 text-sm">
                  <li className="flex gap-3">
                    <Clock size={18} className="mt-0.5 shrink-0 text-gold-700" />
                    <span className="text-ink-600">
                      <span className="font-semibold text-ink">Buka setiap hari</span>
                      <br />
                      {site.hours.display}
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <MapPin size={18} className="mt-0.5 shrink-0 text-gold-700" />
                    <span className="text-ink-600">
                      <span className="font-semibold text-ink">Temukan kami</span>
                      <br />
                      {site.address.full}
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <PartyPopper size={18} className="mt-0.5 shrink-0 text-gold-700" />
                    <span className="text-ink-600">
                      <span className="font-semibold text-ink">Rombongan besar & acara</span>
                      <br />
                      Merencanakan ulang tahun atau acara kumpul? Hubungi kami untuk VIP room privat
                      dan ruang acara.
                    </span>
                  </li>
                </ul>
                <a
                  href={waLink("Halo Hummingbird! Saya ingin bertanya soal reservasi.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full border border-ink/30 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-ink transition hover:bg-ink hover:text-cream"
                >
                  <MessageCircle size={16} /> Hubungi kami · {site.phoneDisplay}
                </a>
              </div>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}
