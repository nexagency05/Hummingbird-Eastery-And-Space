export type NavItem = { label: string; href: string };

/** Primary navigation (Reservation is rendered separately as the highlighted CTA). */
export const mainNav: NavItem[] = [
  { label: "Beranda", href: "/" },
  { label: "Tentang", href: "/about" },
  { label: "Menu", href: "/menu" },
  { label: "Galeri", href: "/gallery" },
  { label: "Playground", href: "/playground" },
  { label: "Kontak", href: "/contact" },
];

export const reservationItem: NavItem = { label: "Reservasi Meja", href: "/reservation" };

/** Footer link groups. */
export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Jelajahi",
    items: [
      { label: "Beranda", href: "/" },
      { label: "Kisah Kami", href: "/about" },
      { label: "Menu", href: "/menu" },
      { label: "Galeri", href: "/gallery" },
    ],
  },
  {
    title: "Kunjungi",
    items: [
      { label: "Playground", href: "/playground" },
      { label: "Reservasi", href: "/reservation" },
      { label: "Kontak & Peta", href: "/contact" },
    ],
  },
];
