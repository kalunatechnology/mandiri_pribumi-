import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { dummyGallery, dummyPackages } from "@/data/dummy";
import { listActiveGallery } from "@/data/repositories/gallery";
import { listActivePackages } from "@/data/repositories/packages";

const LAST_MODIFIED = new Date("2026-12-09T00:00:00.000Z");

function getPackageSlugs(): string[] {
  try {
    return listActivePackages().map((pkg) => pkg.slug);
  } catch {
    return dummyPackages.filter((pkg) => pkg.isActive).map((pkg) => pkg.slug);
  }
}

function getGallerySlugs(): string[] {
  try {
    return listActiveGallery().map((item) => item.slug);
  } catch {
    return dummyGallery.filter((item) => item.isActive).map((item) => item.slug);
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: LAST_MODIFIED, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/about`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/packages`, lastModified: LAST_MODIFIED, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/gallery`, lastModified: LAST_MODIFIED, changeFrequency: "weekly", priority: 0.8 },
  ];

  const packagePages: MetadataRoute.Sitemap = getPackageSlugs().map((slug) => ({
    url: `${SITE_URL}/packages/${slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const galleryPages: MetadataRoute.Sitemap = getGallerySlugs().map((slug) => ({
    url: `${SITE_URL}/gallery/${slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticPages, ...packagePages, ...galleryPages];
}
