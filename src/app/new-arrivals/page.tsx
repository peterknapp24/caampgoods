import { ProductCard } from "@/components/product-card";
import { placeholderProducts } from "@/lib/placeholder-products";

export const metadata = {
  title: "New Arrivals — Caamp Goods",
};

export default function Page() {
  const newest = [...placeholderProducts]
    .sort((a, b) => (b.arrivedAt || "").localeCompare(a.arrivedAt || ""))
    .slice(0, 24);

  return (
    <section className="px-4 pb-24 pt-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 border-b border-ink/15 pb-4">
          <h1 className="font-display text-4xl uppercase tracking-tight text-ink sm:text-5xl">
            New Arrivals
          </h1>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-ink-soft">
            Latest into the archive
          </p>
        </header>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {newest.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
