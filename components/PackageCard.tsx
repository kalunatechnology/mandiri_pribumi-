"use client";

import Image from "next/image";
import Link from "next/link";
import type { TravelPackage } from "@/lib/types";
import { PackageCardBackMosaic, PackageCardMosaic } from "@/components/MandiriSvg";

const themeConfig = {
  yellow: {
    bg: "bg-[#FFBE2C]",
    text: "text-[#111111]",
    descText: "text-[#2A2A2A]",
    btn: "bg-[#FE4445] text-white hover:bg-[#E63738]",
    landmarkClass: "bottom-0 right-0 h-[62%] w-[60%]",
  },
  red: {
    bg: "bg-[#FE4445]",
    text: "text-white",
    descText: "text-white/90",
    btn: "bg-[#FFBE2C] text-[#111111] hover:bg-[#F0AD1B]",
    landmarkClass: "bottom-0 right-0 h-[76%] w-[56%]",
  },
  green: {
    bg: "bg-[#4AA580]",
    text: "text-white",
    descText: "text-white/90",
    btn: "bg-[#FFBE2C] text-[#111111] hover:bg-[#F0AD1B]",
    landmarkClass: "bottom-0 right-0 h-[55%] w-[86%]",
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
      className={`group relative flex aspect-square flex-col justify-between overflow-hidden rounded-[28px] p-7 shadow-sm transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_18px_40px_rgba(0,0,0,0.12)] md:p-8 ${t.bg} ${t.text}`}
    >
      {/* Top Content */}
      <div className="relative z-20 max-w-[260px]">
        <p className="font-hand text-[24px] font-normal leading-none md:text-[26px]">
          {pkg.category}
        </p>
        <h3 className="mt-2 text-[40px] font-medium leading-[1.06] tracking-tight md:text-[46px]">
          {pkg.title}
        </h3>
        <p className={`mt-3 text-[13px] leading-[1.45] md:text-[14px] ${t.descText}`}>
          {pkg.description}
        </p>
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

      {/* Back SVG layer (behind landmark image, e.g. white fillet behind Tugu Jogja) */}
      <PackageCardBackMosaic
        theme={pkg.theme}
        className="pointer-events-none absolute inset-0 z-[5]"
      />

      {/* Landmark Image Right/Bottom */}
      <div className={`pointer-events-none absolute z-10 ${t.landmarkClass}`}>
        <Image
          src={pkg.image}
          alt={pkg.imageAlt}
          fill
          sizes="(max-width: 768px) 80vw, 340px"
          className="object-contain object-bottom-right transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Front SVG Mosaic Overlay matching section find adsvanteru.svg 1:1 */}
      <PackageCardMosaic
        theme={pkg.theme}
        className="pointer-events-none absolute inset-0 z-20"
      />
    </article>
  );
}
