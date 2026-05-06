import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center px-6 py-32 text-center">
      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-soft">
        404
      </p>
      <h1 className="mt-4 font-display text-5xl uppercase leading-none tracking-tight text-ink sm:text-6xl">
        Item not found
      </h1>
      <p className="mt-4 max-w-md font-body text-sm text-ink-soft">
        It may have already sold, or the link is wrong.
      </p>
      <Link
        href="/products"
        className="mt-8 border border-ink bg-ink px-6 py-3 font-mono text-[10px] uppercase tracking-[0.25em] text-fog transition-colors hover:border-saddle hover:bg-saddle"
      >
        Back to All Products
      </Link>
    </section>
  );
}
