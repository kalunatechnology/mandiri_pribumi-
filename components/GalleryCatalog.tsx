"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { GalleryCategory, GalleryItem } from "@/lib/types";

const categories: ("All" | GalleryCategory)[] = [
  "All",
  "Destinations",
  "Group Trip",
  "Accomodation",
  "Experiences",
];

export default function GalleryCatalog({ items }: { items: GalleryItem[] }) {
  const [activeCategory, setActiveCategory] = useState<"All" | GalleryCategory>("All");

  const filtered =
    activeCategory === "All"
      ? items
      : items.filter((item) => item.category === activeCategory);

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
              onClick={() => setActiveCategory(cat)}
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

      {/* 3-Column Photo Cards linking to /gallery/[slug] */}
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <Link
            key={item.id}
            href={`/gallery/${item.slug}`}
            className="group relative block h-[480px] overflow-hidden rounded-[24px] text-left shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl focus:outline-none"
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
                {item.location} · View Package Details →
              </p>
              <h3 className="text-[28px] font-medium leading-tight tracking-tight transition-transform duration-300 group-hover:translate-x-0.5">
                {item.title}
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
