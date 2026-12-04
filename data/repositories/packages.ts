import { getDb } from "@/lib/db";
import { listActiveGallery } from "@/data/repositories/gallery";
import { PACKAGE_DETAILS } from "@/data/package-details";
import type { GalleryItem, PackageCategory, TravelPackage } from "@/lib/types";

interface PackageRow {
  id: number;
  slug: string;
  category: string;
  title: string;
  description: string;
  image: string;
  image_alt: string;
  theme: "yellow" | "red" | "green";
  duration: string;
  highlights: string;
  includes: string;
  sort_order: number;
  is_active: number;
}

function mapRow(row: PackageRow): TravelPackage {
  return {
    id: row.id,
    slug: row.slug,
    category: row.category as PackageCategory,
    title: row.title,
    description: row.description,
    image: row.image,
    imageAlt: row.image_alt,
    theme: row.theme,
    duration: row.duration,
    highlights: JSON.parse(row.highlights || "[]"),
    includes: JSON.parse(row.includes || "[]"),
    sortOrder: row.sort_order,
    isActive: row.is_active === 1,
  };
}

export function listActivePackages(): TravelPackage[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM packages WHERE is_active = 1 ORDER BY sort_order ASC, id ASC")
    .all() as PackageRow[];
  return rows.map(mapRow);
}

export function getPackageBySlug(slug: string): TravelPackage | null {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM packages WHERE slug = ? AND is_active = 1 LIMIT 1")
    .get(slug) as PackageRow | undefined;
  return row ? mapRow(row) : null;
}

const destinationHeroMap: Record<string, string> = {
  bali: "/images/gallery-kecak.webp",
  yogyakarta: "/images/gallery-dieng-hero.webp",
  bandung: "/images/campfire-top.webp",
  bromo: "/images/dest-bromo.webp",
};

export function getPackageDetailBySlug(slug: string): GalleryItem | null {
  const pkg = getPackageBySlug(slug);
  if (!pkg) return null;

  const rich = PACKAGE_DETAILS[pkg.slug];
  if (rich) {
    return {
      id: pkg.id,
      slug: pkg.slug,
      tag: pkg.category,
      category: "Destinations",
      tripLabel: pkg.category,
      title: pkg.title,
      location: `${pkg.title}, Indonesia`,
      description: rich.description,
      image: pkg.image,
      imageAlt: pkg.imageAlt,
      heroImage: rich.heroImage,
      galleryImages: rich.galleryImages,
      price: rich.price,
      priceUnit: rich.priceUnit,
      duration: rich.duration,
      transport: rich.transport,
      accommodation: rich.accommodation,
      itinerary: rich.itinerary,
      facilities: rich.facilities,
      excludes: rich.excludes,
      testimonials: rich.testimonials,
      sortOrder: pkg.sortOrder,
      isActive: pkg.isActive,
    };
  }

  const galleryItems = listActiveGallery();
  const titleLower = pkg.title.toLowerCase();
  const matched =
    galleryItems.find((g) => g.title.toLowerCase().includes(titleLower)) ??
    galleryItems.find((g) => g.location.toLowerCase().includes(titleLower)) ??
    galleryItems[0];

  const heroFallback =
    destinationHeroMap[titleLower] ?? matched?.heroImage ?? "/images/dest-bromo.webp";

  return {
    id: pkg.id,
    slug: pkg.slug,
    tag: pkg.category,
    category: "Destinations",
    tripLabel: pkg.category,
    title: pkg.title,
    location: `${pkg.title}, Indonesia`,
    description: pkg.description,
    image: pkg.image,
    imageAlt: pkg.imageAlt,
    heroImage: heroFallback,
    galleryImages: matched?.galleryImages?.length
      ? matched.galleryImages
      : [
          heroFallback,
          "/images/gallery-rafting.webp",
          "/images/hero-bus.webp",
          "/images/campfire-top.webp",
        ],
    price: matched?.price || "450.000",
    priceUnit: matched?.priceUnit || "/pax",
    duration: pkg.duration || matched?.duration || "3D2N",
    transport: matched?.transport || "Bus Executive",
    accommodation: matched?.accommodation || "Selected Hotel & Resort",
    itinerary: matched?.itinerary?.length
      ? matched.itinerary
      : pkg.highlights.map((h, i) => ({
          no: String(i + 1),
          waktu: `Session ${i + 1}`,
          destinasi: h,
          durasi: pkg.duration || "Flexible",
        })),
    facilities: pkg.includes.length > 0 ? pkg.includes : matched?.facilities || [],
    excludes: matched?.excludes || [
      "Personal expenses & tipping",
      "Optional activities outside itinerary",
    ],
    testimonials: matched?.testimonials || [],
    sortOrder: pkg.sortOrder,
    isActive: pkg.isActive,
  };
}
