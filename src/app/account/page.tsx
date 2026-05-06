import Link from "next/link";

export const metadata = {
  title: "Account — Caamp Goods",
};

export default function Page() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center px-6 py-32 text-center">
      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-soft">
        Account
      </p>
      <h1 className="mt-4 font-display text-5xl uppercase leading-none tracking-tight text-ink sm:text-6xl">
        Coming soon
      </h1>
      <p className="mt-6 max-w-md font-body text-sm text-ink-soft">
        Sign in, order history, saved addresses, and email preferences are on
        the way. For now, checkout works as a guest.
      </p>
      <Link
        href="/products"
        className="mt-10 border border-ink bg-ink px-6 py-3 font-mono text-[10px] uppercase tracking-[0.25em] text-fog transition-colors hover:border-saddle hover:bg-saddle"
      >
        Browse Products
      </Link>
    </section>
  );
}
