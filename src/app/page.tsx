import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { NewsletterForm } from "@/components/newsletter-form";
import { placeholderProducts } from "@/lib/placeholder-products";

export default function Home() {
  const newArrivals = placeholderProducts.slice(0, 8);

  return (
    <>
      <section className="px-4 pb-16 pt-32 sm:px-6 sm:pb-24 sm:pt-40">
        <div className="mx-auto max-w-6xl text-center">
          <h1 className="font-display text-7xl uppercase leading-[0.85] tracking-tighter text-ink sm:text-9xl md:text-[11rem]">
            Caamp Goods
          </h1>
          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.3em] text-ink-soft sm:text-xs">
            Curated archive resale
          </p>
          <div className="mt-10 sm:mt-14">
            <Link
              href="/products"
              className="inline-block border border-ink bg-ink px-10 py-3 font-mono text-xs uppercase tracking-[0.25em] text-fog transition-colors hover:border-saddle hover:bg-saddle"
            >
              All Products
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-6">
        <div className="mx-auto w-full max-w-6xl">
          <div className="mb-6 flex items-baseline justify-between border-b border-ink/15 pb-3">
            <h2 className="font-display text-2xl uppercase tracking-tight text-ink sm:text-3xl">
              New Arrivals
            </h2>
            <Link
              href="/new-arrivals"
              className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-soft transition-colors hover:text-saddle sm:text-xs"
            >
              View All
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
            {newArrivals.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl uppercase tracking-tight text-ink sm:text-4xl">
            Subscribe
          </h2>
          <p className="mx-auto mt-4 max-w-md font-body text-sm text-ink-soft">
            Weekly dispatches from the archive. New arrivals, drop
            announcements, occasional field notes.
          </p>
          <div className="mt-8 flex justify-center">
            <NewsletterForm variant="section" />
          </div>
        </div>
      </section>
    </>
  );
}
