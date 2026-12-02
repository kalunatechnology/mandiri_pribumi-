"use client";

import Image from "next/image";
import Link from "next/link";
import type { TravelPackage } from "@/lib/types";
import { useContactModal } from "@/components/ContactModal";

const heroAccent = {
  yellow: {
    bg: "bg-[#FDB927]",
    badge: "bg-[#FFF4DA] text-[#111111]",
    btn: "bg-[#FE4445] text-white hover:bg-[#E63738]",
  },
  red: {
    bg: "bg-[#FE4445]",
    badge: "bg-[#FFE4E4] text-[#FE4445]",
    btn: "bg-[#FDB927] text-[#111111] hover:bg-[#F0AD1B]",
  },
  green: {
    bg: "bg-[#469E73]",
    badge: "bg-[#D5FFF0] text-[#266678]",
    btn: "bg-[#FDB927] text-[#111111] hover:bg-[#F0AD1B]",
  },
};

export default function PackageDetailClient({ pkg }: { pkg: TravelPackage }) {
  const { openModal } = useContactModal();
  const accent = heroAccent[pkg.theme];

  return (
    <div className="mx-auto max-w-[1440px] px-6 pb-20 pt-6 md:px-12 lg:px-16">
      {/* BACK BUTTON */}
      <div className="mb-5">
        <Link
          href="/packages"
          className="inline-flex items-center gap-2 rounded-full border border-[#E0E0E0] bg-white px-5 py-2 text-[13px] font-medium text-[#222222] shadow-xs transition-all duration-200 hover:-translate-x-0.5 hover:border-[#111111] hover:text-[#111111]"
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M19 12H5" />
            <path d="m12 19-7-7 7-7" />
          </svg>
          Back to Packages
        </Link>
      </div>

      {/* HERO BANNER */}
      <div
        className={`relative overflow-hidden rounded-[28px] p-8 shadow-md md:p-12 ${accent.bg}`}
      >
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span
              className={`inline-block rounded-full px-4 py-1.5 text-[12px] font-semibold ${accent.badge}`}
            >
              {pkg.duration}
            </span>
            <p className="font-hand mt-5 text-[34px] font-normal leading-none text-[#111111] md:text-[42px]">
              {pkg.category}
            </p>
            <h1 className="mt-2 text-[44px] font-semibold leading-[1.08] tracking-tight text-[#111111] md:text-[60px]">
              {pkg.title}
            </h1>
            <p className="mt-4 max-w-[540px] text-[16px] leading-[1.6] text-[#111111]/85 md:text-[18px]">
              {pkg.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openModal(pkg.title, pkg.category)}
                className={`cursor-pointer rounded-full px-7 py-3.5 text-[14px] font-semibold shadow-sm transition-transform hover:scale-[1.02] active:scale-95 ${accent.btn}`}
              >
                Consult This Trip
              </button>
              <Link
                href="/packages"
                className="rounded-full bg-white/90 px-6 py-3.5 text-[14px] font-medium text-[#111111] transition-colors hover:bg-white"
              >
                Explore Other Packages
              </Link>
            </div>
          </div>

          <div className="relative mx-auto h-[260px] w-full max-w-[380px] lg:col-span-5 lg:h-[340px]">
            <Image
              src={pkg.image}
              alt={pkg.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 380px, 420px"
              className="object-contain drop-shadow-md"
            />
          </div>
        </div>
      </div>

      {/* DETAILS GRID */}
      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="rounded-[24px] border border-[#EAEAEA] bg-white p-8 shadow-xs">
          <h2 className="text-[22px] font-semibold tracking-tight text-[#111111]">
            Trip Highlights
          </h2>
          <ul className="mt-5 space-y-3.5 text-[15px] text-[#333333]">
            {pkg.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#FE4445]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[24px] border border-[#EAEAEA] bg-white p-8 shadow-xs">
          <h2 className="text-[22px] font-semibold tracking-tight text-[#111111]">
            What&apos;s Included
          </h2>
          <ul className="mt-5 space-y-3.5 text-[15px] text-[#333333]">
            {pkg.includes.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#469E73]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
