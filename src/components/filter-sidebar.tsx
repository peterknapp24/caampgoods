"use client";

import { useState, useEffect } from "react";
import clsx from "clsx";
import type { Product } from "@/lib/types";
import { countBy, groupSizes } from "@/lib/filter-products";
import { useProductFilters } from "@/lib/use-product-filters";

const PRODUCT_TYPES = [
  "Shirts & Tops",
  "Sweatshirts & Hoodies",
  "Jackets & Coats",
  "Pants",
  "Shorts",
  "Shoes",
  "Accessories",
] as const;

export function FilterSidebar({ products }: { products: Product[] }) {
  const filters = useProductFilters();

  const brandCounts = countBy(products, (p) => p.brand);
  const typeCounts = countBy(products, (p) => p.type);
  const sizeGroups = groupSizes(products.map((p) => p.size));

  const sortedBrands = [...brandCounts.entries()].sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]),
  );

  return (
    <div className="space-y-8">
      {filters.hasFilters && (
        <button
          type="button"
          onClick={filters.clearAll}
          className="font-mono text-[10px] uppercase tracking-[0.25em] text-saddle transition-colors hover:text-saddle-deep"
        >
          Clear All ({filters.activeFilterCount})
        </button>
      )}

      <FilterSection title="Brand">
        <ul className="space-y-1.5">
          {sortedBrands.map(([brand, count]) => {
            const checked = filters.brands.includes(brand);
            return (
              <li key={brand}>
                <button
                  type="button"
                  onClick={() => filters.toggleBrand(brand)}
                  className={clsx(
                    "flex w-full items-baseline justify-between font-body text-sm transition-colors",
                    checked
                      ? "text-saddle"
                      : "text-ink hover:text-saddle",
                  )}
                >
                  <span className="flex items-baseline gap-2">
                    <span
                      className={clsx(
                        "inline-block h-2.5 w-2.5 border",
                        checked
                          ? "border-saddle bg-saddle"
                          : "border-ink/40",
                      )}
                    />
                    {brand}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink-soft">
                    ({count})
                  </span>
                </button>
              </li>
            );
          })}
          {sortedBrands.length === 0 && (
            <li className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink-soft">
              No brands yet
            </li>
          )}
        </ul>
      </FilterSection>

      <FilterSection title="Product Type">
        <ul className="space-y-1.5">
          {PRODUCT_TYPES.map((type) => {
            const count = typeCounts.get(type) || 0;
            const checked = filters.types.includes(type);
            return (
              <li key={type}>
                <button
                  type="button"
                  onClick={() => filters.toggleType(type)}
                  className={clsx(
                    "flex w-full items-baseline justify-between font-body text-sm transition-colors",
                    checked
                      ? "text-saddle"
                      : "text-ink hover:text-saddle",
                  )}
                >
                  <span className="flex items-baseline gap-2">
                    <span
                      className={clsx(
                        "inline-block h-2.5 w-2.5 border",
                        checked
                          ? "border-saddle bg-saddle"
                          : "border-ink/40",
                      )}
                    />
                    {type}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink-soft">
                    ({count})
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </FilterSection>

      <FilterSection title="Price">
        <PriceRange
          min={filters.minPrice}
          max={filters.maxPrice}
          onMin={filters.setMinPrice}
          onMax={filters.setMaxPrice}
        />
      </FilterSection>

      <FilterSection title="Size">
        <div className="space-y-4">
          {sizeGroups.clothing.length > 0 && (
            <SizeChips
              label="Clothing"
              sizes={sizeGroups.clothing}
              selected={filters.sizes}
              onToggle={filters.toggleSize}
            />
          )}
          {sizeGroups.waist.length > 0 && (
            <SizeChips
              label="Waist"
              sizes={sizeGroups.waist}
              selected={filters.sizes}
              onToggle={filters.toggleSize}
            />
          )}
          {sizeGroups.shoes.length > 0 && (
            <SizeChips
              label="Shoes"
              sizes={sizeGroups.shoes}
              selected={filters.sizes}
              onToggle={filters.toggleSize}
            />
          )}
          {sizeGroups.other.length > 0 && (
            <SizeChips
              label="Other"
              sizes={sizeGroups.other}
              selected={filters.sizes}
              onToggle={filters.toggleSize}
            />
          )}
          {sizeGroups.clothing.length === 0 &&
            sizeGroups.waist.length === 0 &&
            sizeGroups.shoes.length === 0 &&
            sizeGroups.other.length === 0 && (
              <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink-soft">
                No sizes yet
              </p>
            )}
        </div>
      </FilterSection>
    </div>
  );
}

function FilterSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="mb-3 border-b border-ink/15 pb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-ink">
        {title}
      </h3>
      {children}
    </div>
  );
}

function PriceRange({
  min,
  max,
  onMin,
  onMax,
}: {
  min?: number;
  max?: number;
  onMin: (n: number | undefined) => void;
  onMax: (n: number | undefined) => void;
}) {
  const [minVal, setMinVal] = useState<string>(min?.toString() ?? "");
  const [maxVal, setMaxVal] = useState<string>(max?.toString() ?? "");

  useEffect(() => {
    setMinVal(min?.toString() ?? "");
  }, [min]);
  useEffect(() => {
    setMaxVal(max?.toString() ?? "");
  }, [max]);

  return (
    <div className="flex items-center gap-2">
      <input
        type="number"
        inputMode="numeric"
        min={0}
        placeholder="Min"
        value={minVal}
        onChange={(e) => setMinVal(e.target.value)}
        onBlur={() => {
          const n = minVal === "" ? undefined : Number(minVal);
          onMin(Number.isFinite(n as number) ? (n as number) : undefined);
        }}
        className="w-full border border-ink/30 bg-transparent px-2 py-1.5 font-mono text-xs text-ink focus:border-ink focus:outline-none"
      />
      <span className="font-mono text-xs text-ink-soft">–</span>
      <input
        type="number"
        inputMode="numeric"
        min={0}
        placeholder="Max"
        value={maxVal}
        onChange={(e) => setMaxVal(e.target.value)}
        onBlur={() => {
          const n = maxVal === "" ? undefined : Number(maxVal);
          onMax(Number.isFinite(n as number) ? (n as number) : undefined);
        }}
        className="w-full border border-ink/30 bg-transparent px-2 py-1.5 font-mono text-xs text-ink focus:border-ink focus:outline-none"
      />
    </div>
  );
}

function SizeChips({
  label,
  sizes,
  selected,
  onToggle,
}: {
  label: string;
  sizes: string[];
  selected: string[];
  onToggle: (s: string) => void;
}) {
  return (
    <div>
      <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.2em] text-ink-soft">
        {label}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {sizes.map((size) => {
          const active = selected.includes(size);
          return (
            <button
              key={size}
              type="button"
              onClick={() => onToggle(size)}
              className={clsx(
                "border px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors",
                active
                  ? "border-ink bg-ink text-fog"
                  : "border-ink/30 text-ink hover:border-ink",
              )}
            >
              {size}
            </button>
          );
        })}
      </div>
    </div>
  );
}
