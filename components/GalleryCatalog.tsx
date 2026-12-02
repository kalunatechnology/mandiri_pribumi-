"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { GalleryCategory, GalleryItem } from "@/lib/types";
import { useContactModal } from "@/components/ContactModal";

const categories: ("All" | GalleryCategory)[] = [
  "All",
  "Destinations",
  "Group Trip",
  "Accomodation",
  "Experiences",
];

export default function GalleryCatalog({ items }: { items: GalleryItem[] }) {
  const { openModal } = useContactModal();
  const [activeCategory, setActiveCategory] = useState<"All" | GalleryCategory>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === "All"
      ? items
      : items.filter((item) => item.category === activeCategory);

  const activeItem = selectedIndex !== null ? filtered[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, filtered.length]);

  return (
    <>
      {/* Filter Pills */}
      <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCategory(cat);
                setSelectedIndex(null);
              }}
              className={`cursor-pointer rounded-full px-5 py-2 text-[13px] font-medium transition-colors ${
                isActive
                  ? "bg-[#FE4445] text-white"
                  : "border border-[#D5D5D5] bg-white text-[#222222] hover:border-[#111111]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* 3-Column Photo Cards opening image popup */}
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedIndex(idx)}
            className="group relative block h-[360px] w-full cursor-pointer overflow-hidden rounded-[24px] text-left shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl focus:outline-none sm:h-[440px] lg:h-[480px]"
          >
            <Image
              src={item.image}
              alt={item.imageAlt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300 group-hover:from-black/85" />

            <span className="absolute left-5 top-5 rounded-full bg-[#FDB927] px-3.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#111111] shadow-sm transition-transform duration-300 group-hover:scale-105">
              {item.tag}
            </span>

            <div className="absolute bottom-6 left-6 right-6 text-white">
              <p className="mb-1 text-[12px] font-medium text-white/0 transition-all duration-300 group-hover:text-white/85">
                {item.location} · Click to Preview
              </p>
              <h3 className="text-[28px] font-medium leading-tight tracking-tight transition-transform duration-300 group-hover:translate-x-0.5">
                {item.title}
              </h3>
            </div>
          </button>
        ))}
      </div>

      {/* Polished Editorial Image Popup / Lightbox */}
      {activeItem && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-[960px] flex-col overflow-hidden rounded-[28px] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-2 border-b border-[#EFEFEF] px-4 py-3 sm:px-6 sm:py-4">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-[#FDB927] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#111111]">
                  {activeItem.tag}
                </span>
                <span className="text-[13px] font-medium text-[#666666]">
                  {activeItem.location}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="rounded-full bg-[#F5F5F5] px-3 py-1 text-[12px] font-medium text-[#555555]">
                  {(selectedIndex ?? 0) + 1} / {filtered.length}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close photo popup"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#F5F5F5] text-[#222222] transition-colors hover:bg-[#FE4445] hover:text-white"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Main Photo Stage */}
            <div className="relative h-[48vh] min-h-[280px] w-full bg-[#111111] sm:h-[54vh]">
              <Image
                src={activeItem.heroImage || activeItem.image}
                alt={activeItem.imageAlt}
                fill
                sizes="(max-width: 960px) 100vw, 960px"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex! - 1 + filtered.length) % filtered.length
                      )
                    }
                    className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-xl text-[#111111] shadow-lg transition-transform hover:scale-105 hover:bg-white"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() =>
                      setSelectedIndex((selectedIndex! + 1) % filtered.length)
                    }
                    className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-xl text-[#111111] shadow-lg transition-transform hover:scale-105 hover:bg-white"
                  >
                    ›
                  </button>
                </>
              )}

              <div className="absolute bottom-5 left-6 right-6 text-white">
                <p className="font-hand text-[26px] font-normal leading-none text-[#FDB927]">
                  {activeItem.tripLabel}
                </p>
                <h3 className="mt-1 text-[28px] font-semibold leading-tight tracking-tight sm:text-[34px]">
                  {activeItem.title}
                </h3>
              </div>
            </div>

            {/* Bottom Caption + Thumbnails + CTA */}
            <div className="flex flex-col gap-4 bg-[#FBF9F5] px-6 py-5">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <p className="max-w-[600px] text-[14px] leading-relaxed text-[#444444]">
                  {activeItem.description}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const title = activeItem.title;
                    const label = activeItem.tripLabel;
                    setSelectedIndex(null);
                    openModal(title, label);
                  }}
                  className="shrink-0 cursor-pointer rounded-full bg-[#FE4445] px-6 py-2.5 text-[13px] font-semibold text-white shadow-sm transition-all hover:bg-[#E63738] active:scale-95"
                >
                  Plan a Similar Trip
                </button>
              </div>

              {filtered.length > 1 && (
                <div className="flex items-center gap-2.5 overflow-x-auto pb-1 pt-1">
                  {filtered.map((thumb, idx) => {
                    const isCurrent = idx === selectedIndex;
                    return (
                      <button
                        key={thumb.id}
                        type="button"
                        onClick={() => setSelectedIndex(idx)}
                        aria-label={`View ${thumb.title}`}
                        className={`relative h-14 w-20 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 transition-all ${
                          isCurrent
                            ? "border-[#FE4445] scale-105 shadow-sm"
                            : "border-transparent opacity-65 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={thumb.image}
                          alt={thumb.imageAlt}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
