import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { listActiveGallery } from "@/data/repositories/gallery";
import { listActivePackages } from "@/data/repositories/packages";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/packages`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/gallery`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
  ];

  const packagePages: MetadataRoute.Sitemap = listActivePackages().map((pkg) => ({
    url: `${SITE_URL}/packages/${pkg.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const galleryPages: MetadataRoute.Sitemap = listActiveGallery().map((item) => ({
    url: `${SITE_URL}/gallery/${item.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticPages, ...packagePages, ...galleryPages];
}
