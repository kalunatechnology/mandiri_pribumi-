"use client";

import Image from "next/image";
import Link from "next/link";
import type { TravelPackage } from "@/lib/types";
import { PackageCardMosaic } from "@/components/MandiriSvg";

const themeConfig = {
  yellow: {
    bg: "bg-[#FDB927]",
    text: "text-[#111111]",
    descText: "text-[#2A2A2A]",
    btn: "bg-[#FE4445] text-white hover:bg-[#E63738]",
  },
  red: {
    bg: "bg-[#FE4445]",
    text: "text-white",
    descText: "text-white/90",
    btn: "bg-[#FDB927] text-[#111111] hover:bg-[#F0AD1B]",
  },
  green: {
    bg: "bg-[#469E73]",
    text: "text-white",
    descText: "text-white/90",
    btn: "bg-[#FDB927] text-[#111111] hover:bg-[#F0AD1B]",
  },
};

export default function PackageCard({
  pkg,
}: {
  pkg: TravelPackage;
  onSelect?: (pkg: TravelPackage) => void;
}) {
  const t = themeConfig[pkg.theme];

  return (
    <article
      className={`group relative flex h-[430px] flex-col justify-between overflow-hidden rounded-[24px] p-7 shadow-sm transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_18px_40px_rgba(0,0,0,0.12)] ${t.bg} ${t.text}`}
    >
      {/* Top Content */}
      <div className="relative z-20 max-w-[240px]">
        <p className="font-hand text-[24px] font-normal leading-none">{pkg.category}</p>
        <h3 className="mt-1.5 text-[40px] font-semibold leading-[1.08] tracking-tight">
          {pkg.title}
        </h3>
        <p className={`mt-3 text-[13px] leading-[1.45] ${t.descText}`}>{pkg.description}</p>
      </div>

      {/* Bottom Left CTA */}
      <div className="relative z-30">
        <Link
          href={`/packages/${pkg.slug}`}
          className={`inline-block cursor-pointer rounded-full px-6 py-2.5 text-[13px] font-semibold shadow-sm transition-all duration-200 active:scale-95 ${t.btn}`}
        >
          View Details
        </Link>
      </div>

      {/* Landmark Image Right/Bottom */}
      <div className="pointer-events-none absolute bottom-0 right-0 z-10 h-[240px] w-[240px]">
        <Image
          src={pkg.image}
          alt={pkg.imageAlt}
          fill
          sizes="240px"
          className="object-contain object-bottom-right transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* SVG Mosaic Overlay at Bottom Right from section find adsvanteru.svg */}
      <PackageCardMosaic
        theme={pkg.theme}
        className={`pointer-events-none absolute bottom-0 right-0 z-20 ${
          pkg.theme === "green" ? "!w-[72px]" : "!w-[185px] sm:!w-[205px]"
        }`}
      />
    </article>
  );
}
