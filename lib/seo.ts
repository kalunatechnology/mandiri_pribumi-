import type { Metadata } from "next";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.mandiripribumi.com";

export const SITE_NAME = "Mandiri Pribumi";

export const SITE_TITLE =
  "Mandiri Pribumi | Tour & Travel — Comfortable Domestic Journeys Since 2004";

export const SITE_DESCRIPTION =
  "Mandiri Pribumi Tour & Travel began in Bandung in 2004, helping families, schools, companies, and communities experience the best domestic destinations across Indonesia.";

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

export const DEFAULT_OG_IMAGE = {
  url: "/images/hero-bus.webp",
  width: 1200,
  height: 630,
  alt: "Mandiri Pribumi Tour & Travel — Create unforgettable memories",
};

export function buildPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      url,
      title: `${title} | ${SITE_NAME} Tour & Travel`,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME} Tour & Travel`,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}
