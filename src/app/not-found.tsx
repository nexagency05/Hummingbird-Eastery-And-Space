import { Section, Container } from "@/components/ui/primitives";
import { Button } from "@/components/ui/Button";
import { BrandMark } from "@/components/ui/BrandMark";

export default function NotFound() {
  return (
    <Section tone="cream" className="flex min-h-[80vh] items-center pt-[var(--header-h)]">
      <Container className="flex flex-col items-center text-center">
        <BrandMark />
        <p className="mt-10 font-serif text-7xl text-gold-600 md:text-8xl">404</p>
        <h1 className="mt-4 font-serif text-3xl text-ink md:text-4xl">
          Halaman ini terbang entah ke mana
        </h1>
        <p className="mt-4 max-w-md text-ink-500">
          Halaman yang Anda cari tidak ditemukan — tetapi meja yang hangat dan hidangan lezat selalu
          dekat.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/" variant="primary">
            Kembali ke Beranda
          </Button>
          <Button href="/menu" variant="outline">
            Lihat Menu
          </Button>
        </div>
      </Container>
    </Section>
  );
}
