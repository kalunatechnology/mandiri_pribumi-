import { dummyGallery } from "@/data/dummy";
import type { GalleryItem } from "@/lib/types";

const galleryItems: GalleryItem[] = dummyGallery.map((item, index) => ({
  id: index + 1,
  ...item,
  heroImage: item.heroImage || item.image,
  galleryImages: item.galleryImages?.length ? item.galleryImages : [item.image],
  price: item.price || "450.000",
  priceUnit: item.priceUnit || "/pax",
  duration: item.duration || "3 hari 2 malam",
  transport: item.transport || "Bus Executive",
  accommodation: item.accommodation || "Selected Hotel & Resort",
  tripLabel: item.tripLabel || "Family Trip",
}));

export function listActiveGallery(): GalleryItem[] {
  return galleryItems
    .filter((item) => item.isActive)
    .sort((a, b) => a.sortOrder - b.sortOrder || a.id - b.id);
}

export function getGalleryBySlug(slug: string): GalleryItem | null {
  return galleryItems.find((item) => item.slug === slug && item.isActive) ?? null;
}
