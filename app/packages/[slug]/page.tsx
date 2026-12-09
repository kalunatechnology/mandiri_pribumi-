import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import GalleryDetailClient from "@/components/GalleryDetailClient";
import {
  getPackageBySlug,
  getPackageDetailBySlug,
  listActivePackages,
} from "@/data/repositories/packages";
import { buildPackageDetailJsonLd, buildPageMetadata } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";

export function generateStaticParams() {
  return listActivePackages().map((pkg) => ({ slug: pkg.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) {
    return buildPageMetadata({
      title: "Package Detail",
      description: "Explore our curated domestic travel packages across Indonesia.",
      path: `/packages/${slug}`,
    });
  }
  return buildPageMetadata({
    title: `${pkg.category} ${pkg.title}`,
    description: pkg.description,
    path: `/packages/${pkg.slug}`,
    image: pkg.image,
  });
}

async function PackageDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getPackageDetailBySlug(slug);
  if (!item) {
    notFound();
  }

  return (
    <>
      <JsonLd id={`package-schema-${item.slug}`} data={buildPackageDetailJsonLd(item)} />
      <GalleryDetailClient
        item={item}
        backHref="/packages"
        backLabel="Back to Packages"
      />
    </>
  );
}

function PackageDetailFallback() {
  return (
    <div className="mx-auto max-w-[1440px] px-6 pb-20 pt-6 md:px-12 lg:px-16">
      <div className="mb-5 h-9 w-36 animate-pulse rounded-full bg-[#F0F0F0]" />
      <div className="h-[420px] w-full animate-pulse rounded-[28px] bg-[#F3F3F3] md:h-[490px]" />
    </div>
  );
}

export default function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <>
      <Navbar />
      <main className="w-full overflow-x-hidden">
        <Suspense fallback={<PackageDetailFallback />}>
          <PackageDetailContent params={params} />
        </Suspense>
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
