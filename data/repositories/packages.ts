import { getDb } from "@/lib/db";
import type { PackageCategory, TravelPackage } from "@/lib/types";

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
