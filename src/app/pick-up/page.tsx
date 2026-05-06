export const metadata = {
  title: "Pick Up Orders — Caamp Goods",
};

export default function Page() {
  return (
    <section className="px-4 pb-24 pt-24 sm:px-6">
      <div className="mx-auto max-w-2xl">
        <header className="mb-10 border-b border-ink/15 pb-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-soft">
            Policies
          </p>
          <h1 className="mt-3 font-display text-4xl uppercase leading-none tracking-tight text-ink sm:text-5xl">
            Pick Up Orders
          </h1>
        </header>
        <div className="space-y-6 font-body text-base leading-relaxed text-ink">
          <p>
            Local? Skip shipping. Choose pick-up at checkout and we&apos;ll
            coordinate a time and place to hand off your order in person.
          </p>
          <p>
            Pick-up is also available at scheduled pop-ups. Orders placed in
            the days before a pop-up can be held and collected at the door —
            mention it at checkout.
          </p>
          <p>
            Questions:{" "}
            <a
              className="underline hover:text-saddle"
              href="mailto:hello@caampgoods.com"
            >
              hello@caampgoods.com
            </a>
          </p>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-soft">
            Placeholder copy — Peter to confirm pick-up logistics.
          </p>
        </div>
      </div>
    </section>
  );
}
