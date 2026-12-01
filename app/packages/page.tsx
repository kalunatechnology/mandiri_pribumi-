import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import PackagesCatalog from "@/components/PackagesCatalog";
import { PackagesHeroDiamonds } from "@/components/MandiriSvg";
import { listActivePackages } from "@/data/repositories/packages";
import { buildPageMetadata } from "@/lib/seo";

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
      <Navbar />
      <main className="w-full overflow-x-hidden">
        {/* 1. PACKAGES HERO */}
        <section className="relative overflow-hidden pb-12 pt-10 md:pb-16 md:pt-14">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-6 md:px-12 lg:grid-cols-12 lg:px-16">
            <div className="lg:col-span-6">
              <h1 className="text-[48px] font-medium leading-[1.08] tracking-[-0.03em] text-[#111111] sm:text-[60px] xl:text-[70px]">
                Discover
                <br />
                our travel
                <br />
                packages.
              </h1>
              <p className="mt-6 max-w-[440px] text-[16px] leading-[1.6] text-[#333333] md:text-[18px]">
                Find the perfect destination for your next unforgettable experience.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="mx-auto max-w-[640px]">
                <PackagesHeroDiamonds />
              </div>
            </div>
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
