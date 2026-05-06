import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { placeholderProducts } from "@/lib/placeholder-products";

export const metadata = {
  title: "Staff Picks — Caamp Goods",
};

export default function Page() {
  const picks = placeholderProducts.filter((p) => p.isStaffPick);

  return (
    <section className="px-4 pb-24 pt-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 border-b border-ink/15 pb-4">
          <h1 className="font-display text-4xl uppercase tracking-tight text-ink sm:text-5xl">
            Staff Picks
          </h1>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-ink-soft">
            Pulled by the five
          </p>
        </header>
        {picks.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 border border-ink/15 px-6 py-24 text-center">
            <p className="font-display text-2xl uppercase tracking-tight text-ink">
              Nothing flagged yet
            </p>
            <Link
              href="/products"
              className="mt-2 border border-ink bg-ink px-5 py-2 font-mono text-[10px] uppercase tracking-[0.25em] text-fog transition-colors hover:border-saddle hover:bg-saddle"
            >
              Browse All
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
            {picks.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
