"use client";

import { useState } from "react";
import type { TravelPackage } from "@/lib/types";
import PackageCard from "@/components/PackageCard";
import PackageDetailModal from "@/components/PackageDetailModal";

export default function HomePackagesRow({ packages }: { packages: TravelPackage[] }) {
  const [selected, setSelected] = useState<TravelPackage | null>(null);

  return (
    <>
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {packages.map((pkg) => (
          <PackageCard key={pkg.id} pkg={pkg} onSelect={setSelected} />
        ))}
      </div>
      <PackageDetailModal pkg={selected} onClose={() => setSelected(null)} />
    </>
  );
}
