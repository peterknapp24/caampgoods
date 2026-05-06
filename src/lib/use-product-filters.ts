"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useCallback } from "react";
import type { SortKey } from "./filter-products";

export function useProductFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const brands = readArray(searchParams.get("brand"));
  const types = readArray(searchParams.get("type"));
  const sizes = readArray(searchParams.get("size"));
  const minPrice = readNumber(searchParams.get("minPrice"));
  const maxPrice = readNumber(searchParams.get("maxPrice"));
  const sort = (searchParams.get("sort") || "date_new") as SortKey;

  const setParam = useCallback(
    (key: string, value: string | undefined) => {
      const params = new URLSearchParams(searchParams);
      if (value === undefined || value === "") params.delete(key);
      else params.set(key, value);
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [searchParams, router, pathname],
  );

  const toggleArray = useCallback(
    (key: string, value: string) => {
      const current = readArray(searchParams.get(key));
      const next = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      setParam(key, next.length ? next.join(",") : undefined);
    },
    [searchParams, setParam],
  );

  const clearAll = useCallback(() => {
    router.replace(pathname, { scroll: false });
  }, [router, pathname]);

  const hasFilters =
    brands.length > 0 ||
    types.length > 0 ||
    sizes.length > 0 ||
    minPrice !== undefined ||
    maxPrice !== undefined;

  const activeFilterCount =
    brands.length +
    types.length +
    sizes.length +
    (minPrice !== undefined ? 1 : 0) +
    (maxPrice !== undefined ? 1 : 0);

  return {
    brands,
    types,
    sizes,
    minPrice,
    maxPrice,
    sort,
    hasFilters,
    activeFilterCount,
    toggleBrand: (b: string) => toggleArray("brand", b),
    toggleType: (t: string) => toggleArray("type", t),
    toggleSize: (s: string) => toggleArray("size", s),
    setMinPrice: (n: number | undefined) =>
      setParam("minPrice", n !== undefined ? String(n) : undefined),
    setMaxPrice: (n: number | undefined) =>
      setParam("maxPrice", n !== undefined ? String(n) : undefined),
    setSort: (s: SortKey) =>
      setParam("sort", s === "date_new" ? undefined : s),
    clearAll,
  };
}

function readArray(value: string | null): string[] {
  if (!value) return [];
  return value.split(",").filter(Boolean);
}

function readNumber(value: string | null): number | undefined {
  if (value === null || value === "") return undefined;
  const n = Number(value);
  return Number.isFinite(n) ? n : undefined;
}
