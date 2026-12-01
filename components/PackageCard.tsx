"use client";

import Image from "next/image";
import type { TravelPackage } from "@/lib/types";

const themeConfig = {
  yellow: {
    bg: "bg-[#FDB927]",
    text: "text-[#111111]",
    descText: "text-[#2A2A2A]",
    btn: "bg-[#FE4445] text-white hover:bg-[#E63738]",
    pixelA: "bg-[#469E73]",
    pixelB: "bg-[#469E73]/90",
  },
  red: {
    bg: "bg-[#FE4445]",
    text: "text-white",
    descText: "text-white/90",
    btn: "bg-[#FDB927] text-[#111111] hover:bg-[#F0AD1B]",
    pixelA: "bg-[#469E73]",
    pixelB: "bg-white",
  },
  green: {
    bg: "bg-[#469E73]",
    text: "text-white",
    descText: "text-white/90",
    btn: "bg-[#FDB927] text-[#111111] hover:bg-[#F0AD1B]",
    pixelA: "bg-white",
    pixelB: "bg-[#FE4445]",
  },
};

export default function PackageCard({
  pkg,
  onSelect,
}: {
  pkg: TravelPackage;
  onSelect: (pkg: TravelPackage) => void;
}) {
  const t = themeConfig[pkg.theme];

  return (
    <article
      className={`group relative flex h-[430px] flex-col justify-between overflow-hidden rounded-[24px] p-7 shadow-sm transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_18px_40px_rgba(0,0,0,0.12)] ${t.bg} ${t.text}`}
    >
      {/* Top Content */}
      <div className="relative z-20 max-w-[240px]">
        <p className="font-hand text-[24px] font-semibold leading-none">{pkg.category}</p>
        <h3 className="mt-1.5 text-[40px] font-semibold leading-[1.08] tracking-tight">
          {pkg.title}
        </h3>
        <p className={`mt-3 text-[13px] leading-[1.45] ${t.descText}`}>{pkg.description}</p>
      </div>

      {/* Bottom Left CTA */}
      <div className="relative z-20">
        <button
          type="button"
          onClick={() => onSelect(pkg)}
          className={`cursor-pointer rounded-full px-6 py-2.5 text-[13px] font-semibold shadow-sm transition-all duration-200 active:scale-95 ${t.btn}`}
        >
          View Details
        </button>
      </div>

      {/* Landmark Image Right/Bottom */}
      <div className="pointer-events-none absolute bottom-0 right-0 z-10 h-[255px] w-[260px]">
        <Image
          src={pkg.image}
          alt={pkg.imageAlt}
          fill
          sizes="260px"
          className="object-contain object-bottom-right transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Pixel Mosaic Overlay at Bottom Right matching SVG */}
      <div
        className="pointer-events-none absolute bottom-0 right-10 z-20 grid grid-cols-3 gap-0"
        aria-hidden="true"
      >
        <div className="h-11 w-11" />
        <div className={`h-11 w-11 rounded-tl-xl ${t.pixelB}`} />
        <div className="h-11 w-11" />
        <div className={`h-11 w-11 rounded-tl-xl ${t.pixelA}`} />
        <div className={`h-11 w-11 ${t.pixelA}`} />
        <div className={`h-11 w-11 rounded-tr-xl ${t.pixelB}`} />
      </div>
    </article>
  );
}
