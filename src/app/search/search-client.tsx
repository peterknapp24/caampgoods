"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { ProductCard } from "@/components/product-card";
import { placeholderProducts } from "@/lib/placeholder-products";

export function SearchClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const initial = searchParams.get("q") || "";
  const [q, setQ] = useState(initial);

  useEffect(() => {
    const handle = setTimeout(() => {
      const params = new URLSearchParams(searchParams);
      if (q) params.set("q", q);
      else params.delete("q");
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    }, 200);
    return () => clearTimeout(handle);
  }, [q, searchParams, router, pathname]);

  const results = useMemo(() => {
    if (!q.trim()) return [];
    const needle = q.toLowerCase();
    return placeholderProducts.filter((p) =>
      [p.title, p.brand, p.type, p.size]
        .filter(Boolean)
        .some((field) => field.toLowerCase().includes(needle)),
    );
  }, [q]);

  return (
    <section className="px-4 pb-24 pt-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 border-b border-ink/15 pb-4">
          <h1 className="font-display text-4xl uppercase tracking-tight text-ink sm:text-5xl">
            Search
          </h1>
        </header>
        <input
          type="search"
          autoFocus
          placeholder="Brand, item, size…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="mb-10 w-full border-b border-ink/30 bg-transparent px-1 py-3 font-display text-2xl uppercase tracking-tight text-ink placeholder:text-ink-soft/60 focus:border-ink focus:outline-none sm:text-3xl"
        />
        {q.trim() === "" ? (
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-soft">
            Start typing to search the archive
          </p>
        ) : results.length === 0 ? (
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-soft">
            No matches for &ldquo;{q}&rdquo;
          </p>
        ) : (
          <>
            <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.25em] text-ink-soft">
              {results.length} {results.length === 1 ? "match" : "matches"}
            </p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
              {results.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
