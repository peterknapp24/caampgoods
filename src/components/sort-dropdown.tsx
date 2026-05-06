"use client";

import { SORT_OPTIONS, type SortKey } from "@/lib/filter-products";
import { useProductFilters } from "@/lib/use-product-filters";

export function SortDropdown() {
  const { sort, setSort } = useProductFilters();

  return (
    <label className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-soft">
      <span>Sort</span>
      <select
        value={sort}
        onChange={(e) => setSort(e.target.value as SortKey)}
        className="border border-ink/30 bg-fog px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink focus:border-ink focus:outline-none"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  );
}
