import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { listActivePackages } from "@/data/repositories/packages";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const packageUrls: MetadataRoute.Sitemap = listActivePackages().map((pkg) => ({
    url: `${SITE_URL}/packages/${pkg.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [
    { url: SITE_URL, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/packages`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    ...packageUrls,
    { url: `${SITE_URL}/gallery`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
  ];
}
