export type PackageCategory =
  | "Family Trip"
  | "School Trip"
  | "Corporate Trip"
  | "Group Tour";

export interface TravelPackage {
  id: number;
  slug: string;
  category: PackageCategory;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  theme: "yellow" | "red" | "green";
  duration: string;
  highlights: string[];
  includes: string[];
  sortOrder: number;
  isActive: boolean;
}

export type GalleryCategory =
  | "Destinations"
  | "Group Trip"
  | "Accomodation"
  | "Experiences";

export interface ItineraryRow {
  no: string;
  waktu: string;
  destinasi: string;
  durasi: string;
}

export interface GalleryTestimonial {
  quote: string;
  author: string;
  role: string;
}

export interface GalleryItem {
  id: number;
  slug: string;
  tag: string;
  category: GalleryCategory;
  tripLabel: string;
  title: string;
  location: string;
  description: string;
  image: string;
  imageAlt: string;
  heroImage: string;
  galleryImages: string[];
  price: string;
  priceUnit: string;
  duration: string;
  transport: string;
  accommodation: string;
  itinerary: ItineraryRow[];
  facilities: string[];
  excludes: string[];
  testimonials: GalleryTestimonial[];
  sortOrder: number;
  isActive: boolean;
}

export interface CompanyStat {
  id: number;
  key: string;
  value: number;
  suffix: string;
  prefix: string;
  labelLine1: string;
  labelLine2: string;
  sortOrder: number;
  isActive: boolean;
}
