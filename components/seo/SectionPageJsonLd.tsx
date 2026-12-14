import JsonLd from "@/components/seo/JsonLd";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const SECTIONS = {
  about: {
    path: "/about",
    title: "About Us",
    type: "AboutPage",
    description:
      "Getting to know Mandiri Pribumi — founded in Bandung in 2004, bringing two decades of trusted domestic travel across Indonesia.",
    ancestors: [] as { name: string; path: string }[],
  },
  packages: {
    path: "/packages",
    title: "Packages",
    type: "CollectionPage",
    description:
      "Explore curated domestic travel packages to Bali, Yogyakarta, Bandung, and Bromo for families, schools, and corporate groups.",
    ancestors: [] as { name: string; path: string }[],
  },
  gallery: {
    path: "/gallery",
    title: "Gallery",
    type: "CollectionPage",
    description:
      "Memories made along the way. Browse real moments and destination highlights from Mandiri Pribumi journeys across Indonesia.",
    ancestors: [] as { name: string; path: string }[],
  },
} as const;

export type SectionKey = keyof typeof SECTIONS;

export default function SectionPageJsonLd({ section }: { section: SectionKey }) {
  const page = SECTIONS[section];
  const url = `${SITE_URL}${page.path}`;
  const crumbs = [
    { name: "Home", path: "/" },
    ...page.ancestors,
    { name: page.title, path: page.path },
  ];

  return (
    <JsonLd
      id={`section-schema-${section}`}
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BreadcrumbList",
            "@id": `${url}#breadcrumb`,
            itemListElement: crumbs.map(({ name, path }, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name,
              item: `${SITE_URL}${path === "/" ? "" : path}`,
            })),
          },
          {
            "@type": page.type,
            "@id": `${url}#webpage`,
            url,
            name: `${page.title} | ${SITE_NAME}`,
            description: page.description,
            isPartOf: {
              "@id": `${SITE_URL}/#website`,
            },
            about: {
              "@id": `${SITE_URL}/#organization`,
            },
            breadcrumb: {
              "@id": `${url}#breadcrumb`,
            },
            inLanguage: "en-US",
          },
        ],
      }}
    />
  );
}

export { SectionPageJsonLd };
