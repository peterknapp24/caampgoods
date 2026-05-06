import type { Product } from "./types";

export const SORT_OPTIONS = [
  { value: "date_new", label: "Date: New to Old" },
  { value: "date_old", label: "Date: Old to New" },
  { value: "price_low", label: "Price: Low to High" },
  { value: "price_high", label: "Price: High to Low" },
] as const;

export type SortKey = (typeof SORT_OPTIONS)[number]["value"];

export type ActiveFilters = {
  brands: string[];
  types: string[];
  sizes: string[];
  minPrice?: number;
  maxPrice?: number;
};

export function filterProducts(
  products: Product[],
  filters: ActiveFilters,
): Product[] {
  return products.filter((p) => {
    if (filters.brands.length && !filters.brands.includes(p.brand)) return false;
    if (filters.types.length && !filters.types.includes(p.type)) return false;
    if (filters.sizes.length && !filters.sizes.includes(p.size)) return false;
    if (filters.minPrice !== undefined && p.price < filters.minPrice) return false;
    if (filters.maxPrice !== undefined && p.price > filters.maxPrice) return false;
    return true;
  });
}

export function sortProducts(products: Product[], sort: SortKey): Product[] {
  const arr = [...products];
  switch (sort) {
    case "date_new":
      return arr.sort((a, b) =>
        (b.arrivedAt || "").localeCompare(a.arrivedAt || ""),
      );
    case "date_old":
      return arr.sort((a, b) =>
        (a.arrivedAt || "").localeCompare(b.arrivedAt || ""),
      );
    case "price_low":
      return arr.sort((a, b) => a.price - b.price);
    case "price_high":
      return arr.sort((a, b) => b.price - a.price);
  }
}

export function countBy<T>(arr: T[], key: (t: T) => string): Map<string, number> {
  const m = new Map<string, number>();
  for (const item of arr) {
    const k = key(item);
    m.set(k, (m.get(k) || 0) + 1);
  }
  return m;
}

const CLOTHING_ORDER = ["XS", "S", "M", "L", "XL", "XXL", "XXXL"];

export type GroupedSizes = {
  clothing: string[];
  waist: string[];
  shoes: string[];
  other: string[];
};

export function groupSizes(sizes: string[]): GroupedSizes {
  const clothing: string[] = [];
  const waist: string[] = [];
  const shoes: string[] = [];
  const other: string[] = [];

  for (const size of [...new Set(sizes)]) {
    if (CLOTHING_ORDER.includes(size.toUpperCase())) clothing.push(size);
    else if (/^\d+x\d+$/i.test(size)) waist.push(size);
    else if (/^\d+(\.\d+)?$/.test(size)) shoes.push(size);
    else other.push(size);
  }

  clothing.sort(
    (a, b) =>
      CLOTHING_ORDER.indexOf(a.toUpperCase()) -
      CLOTHING_ORDER.indexOf(b.toUpperCase()),
  );
  waist.sort((a, b) => Number(a.split("x")[0]) - Number(b.split("x")[0]));
  shoes.sort((a, b) => Number(a) - Number(b));
  other.sort();

  return { clothing, waist, shoes, other };
}
