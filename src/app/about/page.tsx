export const metadata = {
  title: "About — Caamp Goods",
};

export default function Page() {
  return (
    <section className="px-4 pb-24 pt-24 sm:px-6">
      <div className="mx-auto max-w-2xl">
        <header className="mb-10 border-b border-ink/15 pb-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-soft">
            About
          </p>
          <h1 className="mt-3 font-display text-4xl uppercase leading-none tracking-tight text-ink sm:text-5xl">
            Five friends, one archive
          </h1>
        </header>
        <div className="space-y-6 font-body text-base leading-relaxed text-ink">
          <p>
            Caamp Goods is a curated resale operation run by five friends —
            Chris, Austin, AJ, Matt, and Peter. The name is the acronym; the
            double-A is structural.
          </p>
          <p>
            We started as one Instagram account chasing archive pieces. It
            became a business. Pop-ups followed, and the next one is being
            planned.
          </p>
          <p>
            Inventory is one-of-one. Designer, streetwear, archive denim, and
            vintage — Bape, Supreme, Stone Island, Evisu, Acne, Chrome Hearts,
            Off-White, Jordan, and whatever else earns its way in. When a piece
            sells, it&apos;s gone.
          </p>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-soft">
            Placeholder copy — Peter to replace.
          </p>
        </div>
      </div>
    </section>
  );
}
