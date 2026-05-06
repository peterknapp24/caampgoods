export const metadata = {
  title: "Shipping — Caamp Goods",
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
            Shipping
          </h1>
        </header>
        <div className="space-y-8 font-body text-base leading-relaxed text-ink">
          <Section title="Domestic">
            Orders ship within 2–3 business days from the United States via USPS
            Priority Mail. Tracking is provided when the label is created.
          </Section>
          <Section title="International">
            International shipping is offered via USPS or DHL. Buyer is
            responsible for any customs duties or import taxes assessed on
            arrival.
          </Section>
          <Section title="Returns">
            All sales are final. Inventory is one-of-one and condition is
            disclosed in detail on each listing — please reach out before
            purchase if you have questions about fit, condition, or
            measurements.
          </Section>
          <Section title="Lost or damaged in transit">
            Email <a className="underline hover:text-saddle" href="mailto:hello@caampgoods.com">hello@caampgoods.com</a> within 7 days of delivery (or expected delivery)
            and we&apos;ll work it out.
          </Section>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-soft">
            Placeholder copy — Peter to confirm policies.
          </p>
        </div>
      </div>
    </section>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-2 font-mono text-xs uppercase tracking-[0.25em] text-ink-soft">
        {title}
      </h2>
      <div>{children}</div>
    </div>
  );
}
