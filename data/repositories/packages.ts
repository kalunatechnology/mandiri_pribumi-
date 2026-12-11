import { dummyPackages } from "@/data/dummy";
import { listActiveGallery } from "@/data/repositories/gallery";
import { PACKAGE_DETAILS } from "@/data/package-details";
import type { GalleryItem, TravelPackage } from "@/lib/types";

const packagesData: TravelPackage[] = dummyPackages.map((pkg, index) => ({
  id: index + 1,
  ...pkg,
}));

export function listActivePackages(): TravelPackage[] {
  return packagesData
    .filter((pkg) => pkg.isActive)
    .sort((a, b) => a.sortOrder - b.sortOrder || a.id - b.id);
}

export function getPackageBySlug(slug: string): TravelPackage | null {
  return packagesData.find((pkg) => pkg.slug === slug && pkg.isActive) ?? null;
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
