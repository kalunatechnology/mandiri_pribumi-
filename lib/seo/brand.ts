/**
 * Single Source of Truth for Mandiri Pribumi Entity-First SEO & Brand Identity.
 * All metadata, JSON-LD graphs, sitemaps, and canonical URLs derive from this file.
 */

const CANONICAL_PRODUCTION_URL = "https://www.mandiripribumi.com";

function resolveCanonicalSiteUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!envUrl) {
    return CANONICAL_PRODUCTION_URL;
  }

  try {
    const parsed = new URL(envUrl);
    const hostname = parsed.hostname.toLowerCase();

    // Never allow preview or non-canonical hostnames (e.g. *.vercel.app, localhost)
    // to leak into canonical URLs, sitemaps, or JSON-LD @id graphs.
    if (
      hostname.endsWith(".vercel.app") ||
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname === "mandiripribumi.com"
    ) {
      return CANONICAL_PRODUCTION_URL;
    }

    return parsed.origin;
  } catch {
    return CANONICAL_PRODUCTION_URL;
  }
}

export const SITE_URL = resolveCanonicalSiteUrl();

export const BRAND = {
  siteUrl: SITE_URL,
  name: "Mandiri Pribumi",
  legalName: "PT Mandiri Pribumi Tour & Travel",
  tagline: "Comfortable Domestic Journeys Since 2004",
  description:
    "Mandiri Pribumi Tour & Travel began in Bandung in 2004, helping families, schools, companies, and communities experience the best domestic destinations across Indonesia.",
  alternateNames: [
    "MandiriPribumi",
    "Mandiri Pribumi Tour & Travel",
    "Mandiri Pribumi Travel",
    "Mandiri Pribumi Bandung",
    "Mandiri Pribumi Semarang",
  ],
  foundingDate: "2004",
  founder: {
    name: "Hendra Kusuma",
    jobTitle: "Founder & Managing Director",
    slug: "hendra-kusuma",
  },
  areaServed: [
    "Indonesia",
    "Bandung",
    "Semarang",
    "Jakarta",
    "Bali",
    "Yogyakarta",
    "Bromo",
    "Karimunjawa",
  ],
  phone: "+62-823-2230-8719",
  phoneDisplay: "+62 823-2230-8719",
  email: "corporate@mandiripribumi.com",
  address: {
    streetAddress: "Menara Rajawali 26th Floor, Mega Kuningan",
    addressLocality: "Jakarta Selatan",
    addressRegion: "DKI Jakarta",
    postalCode: "12950",
    addressCountry: "ID",
  },
  branches: [
    {
      name: "Mandiri Pribumi — Bandung",
      streetAddress: "Jl. Asia Afrika No. 112",
      addressLocality: "Bandung",
      addressRegion: "West Java",
      postalCode: "40261",
      addressCountry: "ID",
    },
    {
      name: "Mandiri Pribumi — Semarang",
      streetAddress: "Jl. Pandanaran No. 88",
      addressLocality: "Semarang",
      addressRegion: "Central Java",
      postalCode: "50241",
      addressCountry: "ID",
    },
  ],
  geo: {
    latitude: -6.9175,
    longitude: 107.6191,
  },
  hasMap: "https://maps.google.com/?q=-6.9175,107.6191",
  logo: {
    url: `${SITE_URL}/icon-512.png`,
    width: 512,
    height: 512,
    caption: "Mandiri Pribumi Tour & Travel",
  },
  favicon: "/favicon.ico",
  heroImage: {
    url: "/images/hero-bus.webp",
    absoluteUrl: `${SITE_URL}/images/hero-bus.webp`,
    width: 1200,
    height: 630,
    alt: "Mandiri Pribumi Tour & Travel — Comfortable Domestic Journeys Since 2004",
  },
  sameAs: [
    "https://www.instagram.com/mandiripribumitour/",
    "https://www.facebook.com/mandiripribumitour",
    "https://www.youtube.com/@mandiripribumitour",
  ],
  knowsAbout: [
    "Domestic Tour Packages Indonesia",
    "Corporate Outing & Team Gathering",
    "School Study Tour & Educational Trip",
    "Family Vacation Planning",
    "Group Coach & Charter Travel",
    "Bali, Yogyakarta, Bandung, and Bromo Tours",
  ],
  services: [
    {
      name: "Family Trip Packages",
      slug: "family-trip",
      description:
        "Private and comfortable domestic family holidays across Bali, Bandung, Yogyakarta, and Karimunjawa with curated pacing.",
    },
    {
      name: "School & Study Tours",
      slug: "school-trip",
      description:
        "Safe, structured educational study tours and campus excursions with experienced tour leaders and vetted transport.",
    },
    {
      name: "Corporate Outings & MICE",
      slug: "corporate-trip",
      description:
        "End-to-end company gatherings, team building retreats, and executive incentive trips tailored to organizational goals.",
    },
    {
      name: "Group & Community Tours",
      slug: "group-tour",
      description:
        "Custom multi-day group itineraries with private coach charters, accommodation, and local destination specialists.",
    },
  ],
} as const;
