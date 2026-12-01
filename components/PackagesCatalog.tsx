"use client";

import { useState } from "react";
import type { PackageCategory, TravelPackage } from "@/lib/types";
import PackageCard from "@/components/PackageCard";
import PackageDetailModal from "@/components/PackageDetailModal";

const categories: ("All" | PackageCategory)[] = [
  "All",
  "Family Trip",
  "School Trip",
  "Corporate Trip",
  "Group Tour",
];

export default function PackagesCatalog({ packages }: { packages: TravelPackage[] }) {
  const [activeCategory, setActiveCategory] = useState<"All" | PackageCategory>("All");
  const [selected, setSelected] = useState<TravelPackage | null>(null);

  const filtered =
    activeCategory === "All"
      ? packages
      : packages.filter((p) => p.category === activeCategory);

  return (
    <section className="mx-auto max-w-[1440px] px-6 py-16 md:px-12 md:py-20 lg:px-16">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <h2 className="text-[36px] font-medium tracking-tight text-[#111111] md:text-[46px]">
          Where will you go next?
        </h2>

        <div className="flex flex-wrap items-center gap-2.5">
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
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((pkg) => (
          <PackageCard key={pkg.id} pkg={pkg} onSelect={setSelected} />
        ))}
      </div>

      <p className="mt-10 text-center text-[12px] text-[#555555]">
        Packages shown are examples and can be customized. Contact our team for
        details, current options, and availability.
      </p>

      <PackageDetailModal pkg={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
