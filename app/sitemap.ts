import type { MetadataRoute } from "next";
import { SITE_URL, SITE_NAVIGATION_ITEMS } from "@/lib/seo";
import { dummyGallery, dummyPackages } from "@/data/dummy";
import { listActiveGallery } from "@/data/repositories/gallery";
import { listActivePackages } from "@/data/repositories/packages";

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
  const now = new Date();

  const homePage: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
  ];

  const pillarPages: MetadataRoute.Sitemap = SITE_NAVIGATION_ITEMS.map((item) => ({
    url: `${SITE_URL}${item.href}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const packagePages: MetadataRoute.Sitemap = getPackageSlugs().map((slug) => ({
    url: `${SITE_URL}/packages/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const galleryPages: MetadataRoute.Sitemap = getGallerySlugs().map((slug) => ({
    url: `${SITE_URL}/gallery/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...homePage, ...pillarPages, ...packagePages, ...galleryPages];
}
