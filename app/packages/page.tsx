import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import PackagesCatalog from "@/components/PackagesCatalog";
import { PackagesHeroDiamonds } from "@/components/MandiriSvg";
import { listActivePackages } from "@/data/repositories/packages";
import { buildPackagesItemListJsonLd, buildPageMetadata } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import SectionPageJsonLd from "@/components/seo/SectionPageJsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Packages",
  description:
    "Discover our domestic travel packages across Bali, Yogyakarta, Bandung, and more for Family Trips, School Trips, Corporate Trips, and Group Tours.",
  path: "/packages",
});

export default function PackagesPage() {
  const packages = listActivePackages();

  return (
    <>
      <SectionPageJsonLd section="packages" />
      <JsonLd id="packages-itemlist-schema" data={buildPackagesItemListJsonLd(packages)} />
      <Navbar />
      <main className="w-full overflow-x-hidden">
        {/* 1. PACKAGES HERO */}
        <section className="relative overflow-hidden pb-12 pt-10 md:pb-20 md:pt-16 lg:flex lg:min-h-[680px] lg:items-center lg:py-24 xl:min-h-[740px]">
          <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-6 md:px-12 lg:grid-cols-12 lg:px-16">
            <div className="relative z-10 lg:col-span-6">
              <h1 className="inline-block rounded-full bg-[#FFF0F0] px-4 py-1.5 text-[13px] font-semibold uppercase tracking-wider text-[#FE4445]">
                Packages
              </h1>
              <p className="mt-4 text-[48px] font-medium leading-[1.08] tracking-[-0.03em] text-[#111111] sm:text-[60px] xl:text-[70px]">
                Discover
                <br />
                our travel
                <br />
                packages.
              </p>
              <p className="mt-6 max-w-[440px] text-[16px] leading-[1.6] text-[#333333] md:text-[18px]">
                Find the perfect destination for your next unforgettable experience.
              </p>
            </div>

            <div className="lg:hidden">
              <div className="mx-auto max-w-[420px]">
                <PackagesHeroDiamonds />
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-0 right-0 top-0 hidden lg:block">
            <PackagesHeroDiamonds className="h-full w-auto select-none" />
          </div>
        </section>

        {/* 2. FILTERABLE PACKAGES GRID */}
        <PackagesCatalog packages={packages} />

        {/* 3. CTA */}
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
