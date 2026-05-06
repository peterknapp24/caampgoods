"use client";

import { useMemo, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ProductCard } from "./product-card";
import { FilterSidebar } from "./filter-sidebar";
import { SortDropdown } from "./sort-dropdown";
import { useProductFilters } from "@/lib/use-product-filters";
import { filterProducts, sortProducts } from "@/lib/filter-products";
import type { Product } from "@/lib/types";

export function ProductsPage({ products }: { products: Product[] }) {
  const filters = useProductFilters();
  const [mobileOpen, setMobileOpen] = useState(false);

  const filtered = useMemo(() => {
    const f = filterProducts(products, {
      brands: filters.brands,
      types: filters.types,
      sizes: filters.sizes,
      minPrice: filters.minPrice,
      maxPrice: filters.maxPrice,
    });
    return sortProducts(f, filters.sort);
  }, [
    products,
    filters.brands,
    filters.types,
    filters.sizes,
    filters.minPrice,
    filters.maxPrice,
    filters.sort,
  ]);

  return (
    <section className="px-4 pb-24 pt-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-ink/15 pb-4">
          <div className="flex items-baseline gap-3">
            <h1 className="font-display text-3xl uppercase tracking-tight text-ink sm:text-4xl">
              All Products
            </h1>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-soft">
              {filtered.length} {filtered.length === 1 ? "item" : "items"}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink transition-colors hover:text-saddle lg:hidden"
            >
              Filter
              {filters.activeFilterCount > 0 && (
                <span className="ml-1 text-saddle">
                  ({filters.activeFilterCount})
                </span>
              )}
            </button>
            <SortDropdown />
          </div>
        </div>

        <div className="flex gap-10">
          <aside className="hidden w-56 shrink-0 lg:block">
            <FilterSidebar products={products} />
          </aside>

          <div className="flex-1">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-3 border border-ink/15 px-6 py-24 text-center">
                <p className="font-display text-2xl uppercase tracking-tight text-ink">
                  Nothing matches
                </p>
                <p className="max-w-xs font-mono text-[10px] uppercase tracking-[0.2em] text-ink-soft">
                  Try clearing a filter or two
                </p>
                {filters.hasFilters && (
                  <button
                    type="button"
                    onClick={filters.clearAll}
                    className="mt-2 border border-ink bg-ink px-5 py-2 font-mono text-[10px] uppercase tracking-[0.25em] text-fog transition-colors hover:border-saddle hover:bg-saddle"
                  >
                    Clear All
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-2 md:grid-cols-3">
                {filtered.map((p) => (
                  <ProductCard key={p._id} product={p} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/30 backdrop-blur-sm" />
          <Dialog.Content
            className="fixed inset-y-0 left-0 z-50 flex w-full max-w-sm flex-col overflow-y-auto bg-fog px-5 py-5 shadow-2xl"
            aria-describedby={undefined}
          >
            <div className="mb-6 flex items-center justify-between">
              <Dialog.Title className="font-display text-xl uppercase tracking-tight">
                Filters
              </Dialog.Title>
              <Dialog.Close className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink hover:text-saddle">
                Close
              </Dialog.Close>
            </div>
            <FilterSidebar products={products} />
            <div className="mt-8">
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="w-full border border-ink bg-ink px-5 py-3 font-mono text-[10px] uppercase tracking-[0.25em] text-fog transition-colors hover:border-saddle hover:bg-saddle"
              >
                Show {filtered.length}{" "}
                {filtered.length === 1 ? "Item" : "Items"}
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
