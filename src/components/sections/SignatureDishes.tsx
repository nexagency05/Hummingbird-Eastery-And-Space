import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section, Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { img, type ImageSlug } from "@/lib/images";
import { formatPrice } from "@/lib/utils";

type Signature = {
  name: string;
  category: string;
  description: string;
  price: number;
  image: ImageSlug;
};

const signatures: Signature[] = [
  { name: "Crispy Salmon Benedicts", category: "Sarapan", description: "Smoked salmon, telur omega-3 poached, guacamole, dan caper di atas hashbrown.", price: 95, image: "food-salmon" },
  { name: "Phillycheese Steak Sandwich", category: "Sandwich", description: "Irisan tipis sirloin, orange cheddar, onion confit, dan rocket.", price: 110, image: "food-philly-sandwich" },
  { name: "Nasi Beef Rendang", category: "Indonesia", description: "Rendang yang dimasak perlahan dengan perkedel, daun singkong, dan sambal.", price: 110, image: "food-signature-plate" },
  { name: "Signature Mocktails", category: "Minuman", description: "Kreasi tanpa alkohol yang memikat — memanjakan mata dan lidah.", price: 49, image: "food-signature-drinks" },
  { name: "Panookie", category: "Hidangan Penutup", description: "Cookie cokelat Belgia dalam skillet, es krim vanila, dan hot fudge.", price: 69, image: "food-celebration-dessert" },
  { name: "House-Baked Cakes", category: "Manis", description: "Aneka kue dan camilan manis favorit yang berganti setiap waktu.", price: 39, image: "food-cakes" },
];

export function SignatureDishes() {
  return (
    <Section tone="white" spacing="default">
      <Container>
        <SectionHeading
          eyebrow="Dari Dapur Kami"
          title="Hidangan andalan favorit para tamu"
          description="Cicipi favorit sepanjang hari yang membuat keluarga kembali ke Hummingbird, lagi dan lagi."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {signatures.map((dish, i) => {
            const image = img(dish.image);
            return (
              <Reveal key={dish.name} delay={(i % 3) * 0.08}>
                <Link
                  href="/menu"
                  className="group block h-full overflow-hidden rounded-3xl bg-cream shadow-soft transition-all duration-500 ease-smooth hover:-translate-y-1.5 hover:shadow-card"
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-[1.2s] ease-smooth group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950/55 to-transparent opacity-80" />
                    <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-widest text-ink">
                      {dish.category}
                    </span>
                    <span className="absolute bottom-4 right-4 rounded-full bg-gold-600 px-3 py-1 text-sm font-semibold text-ink-950 shadow-soft">
                      {formatPrice(dish.price)}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-2xl text-ink transition-colors group-hover:text-gold-700">
                      {dish.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-500">{dish.description}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-gold-700">
                      Lihat di menu
                      <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Button href="/menu" variant="primary" size="lg">
            Lihat Menu Lengkap
          </Button>
        </div>
      </Container>
    </Section>
  );
}
