import manifest from "@/data/images.generated.json";

export type ImageAsset = {
  src: string;
  width: number;
  height: number;
  alt: string;
  category: string;
};

export type ImageSlug = keyof (typeof manifest)["bySlug"];

const bySlug = manifest.bySlug as Record<ImageSlug, ImageAsset>;

/** Get a single processed image (with real dimensions) by slug. */
export function img(slug: ImageSlug): ImageAsset {
  return bySlug[slug];
}

export type GalleryImage = ImageAsset & { slug: ImageSlug };

export const allImages: GalleryImage[] = (manifest.order as ImageSlug[]).map((slug) => ({
  slug,
  ...bySlug[slug],
}));

export function imagesByCategory(category: string): GalleryImage[] {
  return allImages.filter((i) => i.category === category);
}
