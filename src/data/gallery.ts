import { allImages, img, type GalleryImage, type ImageSlug } from "@/lib/images";

export type GalleryCategory = {
  id: string;
  label: string;
  /** Curated slugs (an image may appear in more than one category). */
  images: GalleryImage[];
};

const resolve = (slugs: ImageSlug[]): GalleryImage[] =>
  slugs.map((slug) => ({ slug, ...img(slug) }));

export const galleryCategories: GalleryCategory[] = [
  { id: "all", label: "Semua", images: allImages },
  {
    id: "food",
    label: "Makanan & Minuman",
    images: resolve([
      "food-salmon",
      "food-philly-sandwich",
      "food-cakes",
      "food-signature-plate",
      "food-celebration-dessert",
      "food-signature-drinks",
      "food-sharing-hamper-1",
      "food-sharing-hamper-2",
      "food-sharing-hamper-3",
    ]),
  },
  {
    id: "interior",
    label: "Interior",
    // (label intentionally same in Indonesian)
    images: resolve([
      "interior-corner-stories",
      "interior-daylight-dining",
      "interior-dining-hall",
      "interior-lounge-1",
      "interior-lounge-2",
      "interior-semi-private-1",
      "interior-semi-private-2",
      "interior-magic-ambience",
      "interior-evening-dining-1",
      "interior-evening-dining-2",
    ]),
  },
  {
    id: "exterior",
    label: "Eksterior & Taman",
    images: resolve(["exterior-garden-patio-1", "exterior-garden-patio-2"]),
  },
  {
    id: "family",
    label: "Momen Keluarga",
    images: resolve([
      "family-communal-table",
      "interior-dining-hall",
      "interior-daylight-dining",
      "exterior-garden-patio-1",
      "interior-corner-stories",
      "space-event-2",
    ]),
  },
  {
    id: "spaces",
    label: "Ruang Restoran",
    images: resolve([
      "space-vip-1",
      "space-vip-2",
      "space-vip-3",
      "space-event-1",
      "space-event-3",
      "space-event-4",
      "space-event-5",
      "space-meeting",
      "space-topaz",
    ]),
  },
];
