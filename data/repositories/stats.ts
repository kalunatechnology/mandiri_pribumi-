import { dummyStats } from "@/data/dummy";
import type { CompanyStat } from "@/lib/types";

const companyStats: CompanyStat[] = dummyStats.map((stat, index) => ({
  id: index + 1,
  ...stat,
}));

export function listActiveStats(): CompanyStat[] {
  return companyStats
    .filter((stat) => stat.isActive)
    .sort((a, b) => a.sortOrder - b.sortOrder || a.id - b.id);
}
