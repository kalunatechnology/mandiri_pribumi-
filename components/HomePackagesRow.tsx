"use client";

import type { TravelPackage } from "@/lib/types";
import PackageCard from "@/components/PackageCard";

export default function HomePackagesRow({ packages }: { packages: TravelPackage[] }) {
  return (
    <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
      {packages.map((pkg) => (
        <PackageCard key={pkg.id} pkg={pkg} />
      ))}
    </div>
  );
}
