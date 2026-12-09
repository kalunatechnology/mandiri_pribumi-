import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import GalleryDetailClient from "@/components/GalleryDetailClient";
import { getGalleryBySlug, listActiveGallery } from "@/data/repositories/gallery";
import { buildGalleryDetailJsonLd, buildPageMetadata } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";

export function generateStaticParams() {
  return listActiveGallery().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getGalleryBySlug(slug);
  if (!item) {
    return buildPageMetadata({
      title: "Gallery Detail",
      description: "Explore our domestic travel experiences across Indonesia.",
      path: `/gallery/${slug}`,
    });
  }
  return buildPageMetadata({
    title: `${item.tripLabel} ${item.title}`,
    description: item.description,
    path: `/gallery/${item.slug}`,
    image: item.heroImage || item.image,
  });
}

async function GalleryDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getGalleryBySlug(slug);
  if (!item) {
    notFound();
  }

  return (
    <>
      <JsonLd id={`gallery-schema-${item.slug}`} data={buildGalleryDetailJsonLd(item)} />
      <GalleryDetailClient item={item} />
    </>
  );
}

function GalleryDetailFallback() {
  return (
    <div className="mx-auto max-w-[1440px] px-6 pb-20 pt-6 md:px-12 lg:px-16">
      <div className="mb-5 h-9 w-36 animate-pulse rounded-full bg-[#F0F0F0]" />
      <div className="h-[420px] w-full animate-pulse rounded-[28px] bg-[#F3F3F3] md:h-[490px]" />
    </div>
  );
}

export default function GalleryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <>
      <Navbar />
      <main className="w-full overflow-x-hidden">
        <Suspense fallback={<GalleryDetailFallback />}>
          <GalleryDetailContent params={params} />
        </Suspense>
        <CTASection
          titleLine1="Looking for further"
          titleLine2="information?"
          subtitle="Let us direct you to consult with our team."
          buttonLabel="Consult Now"
        />
      </main>
      <Footer />
    </>
  );
}
