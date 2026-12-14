import type { Metadata } from "next";
import { BRAND, SITE_URL } from "@/lib/seo/brand";
import type { GalleryItem, TravelPackage } from "@/lib/types";

export { BRAND, SITE_URL };

export const SITE_NAME = BRAND.name;
export const SITE_TITLE = `${BRAND.name} | Tour & Travel — ${BRAND.tagline}`;
export const DEFAULT_TITLE = SITE_TITLE;
export const SITE_DESCRIPTION = BRAND.description;
export const DEFAULT_DESCRIPTION = SITE_DESCRIPTION;

export const SITE_KEYWORDS = [
  "Mandiri Pribumi",
  "Mandiri Pribumi Tour & Travel",
  "Domestic Tour Indonesia",
  "Family Trip Indonesia",
  "School Trip Bandung",
  "Corporate Outing Indonesia",
  "Bali Tour Package",
  "Yogyakarta Tour Package",
  "Bandung Tour Package",
  "Travel Agency Bandung",
  "Travel Agency Semarang",
];
export const SEO_KEYWORDS = SITE_KEYWORDS;

export const SITE_CONTACT = {
  telephone: BRAND.phone,
  email: BRAND.email,
} as const;

export const DEFAULT_OG_IMAGE = {
  url: BRAND.heroImage.url,
  width: BRAND.heroImage.width,
  height: BRAND.heroImage.height,
  alt: BRAND.heroImage.alt,
};

/**
 * Core navigation pillars for Google Sitelinks (SiteNavigationElement).
 * Descriptions kept concise (110-140 chars) for clean 2-line SERP snippets.
 */
export const SITE_NAVIGATION_ITEMS = [
  {
    name: "About Us",
    href: "/about",
    description:
      "Getting to know Mandiri Pribumi — founded in Bandung in 2004, bringing two decades of trusted domestic travel across Indonesia.",
  },
  {
    name: "Packages",
    href: "/packages",
    description:
      "Explore curated domestic travel packages to Bali, Yogyakarta, Bandung, and Bromo for families, schools, and corporate groups.",
  },
  {
    name: "Gallery",
    href: "/gallery",
    description:
      "Memories made along the way. Browse real moments and destination highlights from Mandiri Pribumi journeys across Indonesia.",
  },
] as const;

export type BreadcrumbItem = {
  name: string;
  path?: string;
  url?: string;
  href?: string;
};

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[], baseId = SITE_URL) {
  const hasHome =
    items[0]?.name.toLowerCase() === "home" ||
    items[0]?.path === "/" ||
    items[0]?.href === "/";
  const allItems: BreadcrumbItem[] = hasHome
    ? items
    : [{ name: "Home", path: "/" }, ...items];

  const breadcrumbId =
    baseId === SITE_URL ? `${SITE_URL}/#breadcrumb` : `${baseId}#breadcrumb`;

  return {
    "@type": "BreadcrumbList",
    "@id": breadcrumbId,
    itemListElement: allItems.map((item, index) => {
      const path = item.path ?? item.href ?? "";
      const targetUrl = item.url
        ? item.url
        : path.startsWith("http")
        ? path
        : `${SITE_URL}${path === "/" ? "" : path}`;

      return {
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: targetUrl,
      };
    }),
  };
}

export function buildSiteNavigationElementJsonLd() {
  return SITE_NAVIGATION_ITEMS.map((item) => ({
    "@type": "SiteNavigationElement",
    "@id": `${SITE_URL}${item.href}#navigation`,
    name: item.name,
    url: `${SITE_URL}${item.href}`,
    description: item.description,
  }));
}

export function buildOrganizationJsonLd() {
  return {
    "@type": ["Organization", "TravelAgency", "LocalBusiness"],
    "@id": `${SITE_URL}/#organization`,
    name: BRAND.name,
    legalName: BRAND.legalName,
    alternateName: [...BRAND.alternateNames],
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/#logo`,
      url: BRAND.logo.url,
      width: BRAND.logo.width,
      height: BRAND.logo.height,
      caption: BRAND.logo.caption,
    },
    image: BRAND.heroImage.absoluteUrl,
    description: BRAND.description,
    foundingDate: BRAND.foundingDate,
    founder: {
      "@type": "Person",
      name: BRAND.founder.name,
      jobTitle: BRAND.founder.jobTitle,
    },
    areaServed: [...BRAND.areaServed],
    telephone: BRAND.phone,
    email: BRAND.email,
    sameAs: [...BRAND.sameAs],
    knowsAbout: [...BRAND.knowsAbout],
    hasMap: BRAND.hasMap,
    geo: {
      "@type": "GeoCoordinates",
      latitude: BRAND.geo.latitude,
      longitude: BRAND.geo.longitude,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: BRAND.phone,
        email: BRAND.email,
        contactType: "customer service",
        areaServed: "ID",
        availableLanguage: ["English", "Indonesian"],
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: BRAND.address.streetAddress,
      addressLocality: BRAND.address.addressLocality,
      addressRegion: BRAND.address.addressRegion,
      postalCode: BRAND.address.postalCode,
      addressCountry: BRAND.address.addressCountry,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      "@id": `${SITE_URL}/#offer-catalog`,
      name: `${BRAND.name} Domestic Travel Services`,
      itemListElement: BRAND.services.map((service) => ({
        "@type": "Service",
        "@id": `${SITE_URL}/packages#${service.slug}`,
        name: service.name,
        description: service.description,
        url: `${SITE_URL}/packages`,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: "Indonesia",
      })),
    },
  };
}

export function buildWebSiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: `${BRAND.name} Tour & Travel`,
    description: BRAND.description,
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en-US",
    hasPart: SITE_NAVIGATION_ITEMS.map((item) => ({
      "@type": "WebPage",
      "@id": `${SITE_URL}${item.href}#webpage`,
      name: item.name,
      url: `${SITE_URL}${item.href}`,
      description: item.description,
    })),
  };
}

export function buildHomePageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbJsonLd([{ name: "Home", path: "/" }], SITE_URL),
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        breadcrumb: { "@id": `${SITE_URL}/#breadcrumb` },
        inLanguage: "en-US",
      },
    ],
  };
}

export function buildPackagesItemListJsonLd(packages: TravelPackage[]) {
  const url = `${SITE_URL}/packages`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        "@id": `${url}#itemlist`,
        name: "Mandiri Pribumi Domestic Travel Packages",
        url,
        numberOfItems: packages.length,
        itemListElement: packages.map((pkg, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${SITE_URL}/packages/${pkg.slug}`,
          item: {
            "@type": "Service",
            name: `${pkg.category} — ${pkg.title}`,
            description: pkg.description,
            url: `${SITE_URL}/packages/${pkg.slug}`,
            provider: { "@id": `${SITE_URL}/#organization` },
            areaServed: "Indonesia",
          },
        })),
      },
    ],
  };
}

export function buildPackageDetailJsonLd(item: GalleryItem) {
  const url = `${SITE_URL}/packages/${item.slug}`;
  const numericPrice = item.price.replace(/[^\d]/g, "");

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "Packages", path: "/packages" },
          { name: `${item.tripLabel} — ${item.title}`, path: `/packages/${item.slug}` },
        ],
        url
      ),
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${item.tripLabel} ${item.title} | ${SITE_NAME}`,
        description: item.description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: { "@id": `${url}#trip` },
        inLanguage: "en-US",
      },
      {
        "@type": "TouristTrip",
        "@id": `${url}#trip`,
        name: `${item.tripLabel} ${item.title}`,
        description: item.description,
        touristType: item.tripLabel,
        url,
        image: `${SITE_URL}${item.heroImage || item.image}`,
        provider: { "@id": `${SITE_URL}/#organization` },
        ...(numericPrice
          ? {
              offers: {
                "@type": "Offer",
                price: numericPrice,
                priceCurrency: "IDR",
                availability: "https://schema.org/InStock",
                url,
              },
            }
          : {}),
      },
    ],
  };
}

export function buildGalleryDetailJsonLd(item: GalleryItem) {
  const url = `${SITE_URL}/gallery/${item.slug}`;
  const imageUrl = `${SITE_URL}${item.heroImage || item.image}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
          { name: `${item.tripLabel} — ${item.title}`, path: `/gallery/${item.slug}` },
        ],
        url
      ),
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${item.tripLabel} ${item.title} | ${SITE_NAME}`,
        description: item.description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: { "@id": `${url}#gallery-item` },
        inLanguage: "en-US",
      },
      {
        "@type": "CreativeWork",
        "@id": `${url}#gallery-item`,
        name: `${item.tripLabel} ${item.title}`,
        description: item.description,
        url,
        image: imageUrl,
        locationCreated: {
          "@type": "Place",
          name: item.location,
        },
        creator: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-US",
      },
    ],
  };
}

export function buildPageMetadata({
  title,
  description,
  path,
  image,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  absoluteTitle?: boolean;
}): Metadata {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const ogImage = image
    ? {
        url: image,
        width: 1200,
        height: 630,
        alt: fullTitle,
      }
    : DEFAULT_OG_IMAGE;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      url,
      title: fullTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
  };
}
