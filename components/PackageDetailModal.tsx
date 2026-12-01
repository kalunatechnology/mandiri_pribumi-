"use client";

import Image from "next/image";
import type { TravelPackage } from "@/lib/types";
import { useContactModal } from "@/components/ContactModal";

export default function PackageDetailModal({
  pkg,
  onClose,
}: {
  pkg: TravelPackage | null;
  onClose: () => void;
}) {
  const { openModal } = useContactModal();

  if (!pkg) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-[640px] overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close package details"
          className="absolute right-5 top-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#F5F5F5] text-[#333333] hover:bg-[#EAEAEA]"
        >
          ✕
        </button>

        <div className="flex items-center gap-3">
          <span className="rounded-full bg-[#FFF0F0] px-3.5 py-1 text-[12px] font-semibold text-[#FE4445]">
            {pkg.category}
          </span>
          <span className="rounded-full bg-[#F3F4F6] px-3.5 py-1 text-[12px] font-medium text-[#333333]">
            {pkg.duration}
          </span>
        </div>

        <h2 className="mt-3 text-[34px] font-semibold tracking-tight text-[#111111]">
          {pkg.title} — {pkg.category}
        </h2>
        <p className="mt-2 text-[15px] leading-relaxed text-[#555555]">{pkg.description}</p>

        <div className="relative mt-5 h-52 w-full overflow-hidden rounded-2xl bg-[#FBF9F5]">
          <Image
            src={pkg.image}
            alt={pkg.imageAlt}
            fill
            sizes="640px"
            className="object-contain p-4"
          />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <h3 className="text-[13px] font-semibold uppercase tracking-wider text-[#888888]">
              Trip Highlights
            </h3>
            <ul className="mt-3 space-y-2 text-[14px] text-[#222222]">
              {pkg.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FE4445]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[13px] font-semibold uppercase tracking-wider text-[#888888]">
              What&apos;s Included
            </h3>
            <ul className="mt-3 space-y-2 text-[14px] text-[#222222]">
              {pkg.includes.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#469E73]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-3 border-t border-[#EEEEEE] pt-5 sm:flex-row">
          <button
            type="button"
            onClick={() => {
              onClose();
              openModal(pkg.title, pkg.category);
            }}
            className="flex-1 cursor-pointer rounded-full bg-[#FE4445] py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#E63738]"
          >
            Book This Package
          </button>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-full border border-[#DDDDDD] px-6 py-3 text-[14px] font-medium text-[#333333] hover:bg-[#F8F8F8]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
