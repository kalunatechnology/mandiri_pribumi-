import { getDb } from "@/lib/db";
import type {
  GalleryCategory,
  GalleryItem,
  GalleryTestimonial,
  ItineraryRow,
} from "@/lib/types";

interface GalleryRow {
  id: number;
  slug: string;
  tag: string;
  category: string;
  trip_label: string;
  title: string;
  location: string;
  description: string;
  image: string;
  image_alt: string;
  hero_image: string;
  gallery_images: string;
  price: string;
  price_unit: string;
  duration: string;
  transport: string;
  accommodation: string;
  itinerary: string;
  facilities: string;
  excludes: string;
  testimonials: string;
  sort_order: number;
  is_active: number;
}

function safeJson<T>(raw: string | null | undefined, fallback: T): T {
  try {
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function mapRow(row: GalleryRow): GalleryItem {
  return {
    id: row.id,
    slug: row.slug,
    tag: row.tag,
    category: row.category as GalleryCategory,
    tripLabel: row.trip_label || "Family Trip",
    title: row.title,
    location: row.location,
    description: row.description,
    image: row.image,
    imageAlt: row.image_alt,
    heroImage: row.hero_image || row.image,
    galleryImages: safeJson<string[]>(row.gallery_images, [row.image]),
    price: row.price || "450.000",
    priceUnit: row.price_unit || "/pax",
    duration: row.duration || "3 hari 2 malam",
    transport: row.transport || "Bus Executive",
    accommodation: row.accommodation || "Selected Hotel & Resort",
    itinerary: safeJson<ItineraryRow[]>(row.itinerary, []),
    facilities: safeJson<string[]>(row.facilities, []),
    excludes: safeJson<string[]>(row.excludes, []),
    testimonials: safeJson<GalleryTestimonial[]>(row.testimonials, []),
    sortOrder: row.sort_order,
    isActive: row.is_active === 1,
  };
}

export function listActiveGallery(): GalleryItem[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM gallery_items WHERE is_active = 1 ORDER BY sort_order ASC, id ASC")
    .all() as GalleryRow[];
  return rows.map(mapRow);
}

export function getGalleryBySlug(slug: string): GalleryItem | null {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM gallery_items WHERE slug = ? AND is_active = 1 LIMIT 1")
    .get(slug) as GalleryRow | undefined;
  return row ? mapRow(row) : null;
}
