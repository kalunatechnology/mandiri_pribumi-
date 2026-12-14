import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GalleryCatalog from "@/components/GalleryCatalog";
import { listActiveGallery } from "@/data/repositories/gallery";
import { buildPageMetadata } from "@/lib/seo";
import SectionPageJsonLd from "@/components/seo/SectionPageJsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Gallery",
  description:
    "Every destination has a story. Explore moments from our domestic travel experiences across Indonesia.",
  path: "/gallery",
});

export default function GalleryPage() {
  const items = listActiveGallery();

  return (
    <>
      <SectionPageJsonLd section="gallery" />
      <Navbar />
      <main className="mx-auto max-w-[1440px] px-6 pb-24 pt-16 md:px-12 md:pt-20 lg:px-16">
        <div className="text-center">
          <h1 className="inline-block rounded-full bg-[#FFF0F0] px-4 py-1.5 text-[13px] font-semibold uppercase tracking-wider text-[#FE4445]">
            Gallery
          </h1>
          <p className="mt-4 text-[44px] font-medium leading-[1.1] tracking-tight text-[#111111] md:text-[62px]">
            Memories made
            <span className="block text-[#FE4445]">along the way.</span>
          </p>
          <p className="mt-4 text-[16px] text-[#333333] md:text-[18px]">
            Every destination has a story. Explore moments from our travel experiences.
          </p>
        </div>

        <GalleryCatalog items={items} />
      </main>
      <Footer />
    </>
  );
}
