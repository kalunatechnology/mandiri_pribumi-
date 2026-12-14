import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ReactNode } from "react";
import {
  SITE_URL,
  SITE_NAME,
  SITE_TITLE,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  DEFAULT_OG_IMAGE,
  buildOrganizationJsonLd,
  buildSiteNavigationElementJsonLd,
  buildWebSiteJsonLd,
} from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { ContactModalProvider } from "@/components/ContactModal";

const sora = localFont({
  src: [
    {
      path: "../public/fonts/sora/Sora-Variable.woff2",
      weight: "100 800",
      style: "normal",
    },
  ],
  variable: "--font-sans",
  display: "swap",
});

const gveretLevin = localFont({
  src: [
    {
      path: "../public/fonts/gveret-levin/GveretLevin-Regular.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-hand",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  category: "travel",
  alternates: {
    canonical: "/",
  },
  appleWebApp: {
    capable: true,
    title: SITE_NAME,
    statusBarStyle: "default",
  },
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
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${gveretLevin.variable}`}>
      <body className="min-h-screen bg-white text-[#111111] antialiased">
        <JsonLd
          id="root-entity-graph"
          data={{
            "@context": "https://schema.org",
            "@graph": [
              buildOrganizationJsonLd(),
              buildWebSiteJsonLd(),
              ...buildSiteNavigationElementJsonLd(),
            ],
          }}
        />
        <ContactModalProvider>{children}</ContactModalProvider>
      </body>
    </html>
  );
}
