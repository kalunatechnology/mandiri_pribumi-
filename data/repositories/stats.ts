import { getDb } from "@/lib/db";
import type { CompanyStat } from "@/lib/types";

interface StatRow {
  id: number;
  key: string;
  value: number;
  suffix: string;
  prefix: string;
  label_line1: string;
  label_line2: string;
  sort_order: number;
  is_active: number;
}

export function listActiveStats(): CompanyStat[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM company_stats WHERE is_active = 1 ORDER BY sort_order ASC, id ASC")
    .all() as StatRow[];
  return rows.map((r) => ({
    id: r.id,
    key: r.key,
    value: r.value,
    suffix: r.suffix,
    prefix: r.prefix,
    labelLine1: r.label_line1,
    labelLine2: r.label_line2,
    sortOrder: r.sort_order,
    isActive: r.is_active === 1,
  }));
}
