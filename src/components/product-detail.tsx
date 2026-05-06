import { ProductCard } from "./product-card";
import { AddToCartButton } from "./add-to-cart-button";
import type { Product } from "@/lib/types";

export function ProductDetail({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  return (
    <article>
      <section className="px-4 pb-16 pt-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <ProductImages product={product} />
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-ink-soft">
                {product.brand}
              </p>
              <h1 className="mt-3 font-display text-4xl uppercase leading-tight tracking-tight text-ink sm:text-5xl">
                {product.title}
              </h1>
              <p className="mt-4 font-mono text-2xl text-ink">
                ${product.price}
              </p>

              <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-y border-ink/15 py-5 font-mono text-xs">
                <dt className="uppercase tracking-[0.2em] text-ink-soft">
                  Size
                </dt>
                <dd className="text-ink">{product.size}</dd>
                <dt className="uppercase tracking-[0.2em] text-ink-soft">
                  Condition
                </dt>
                <dd className="text-ink">{product.condition}</dd>
                <dt className="uppercase tracking-[0.2em] text-ink-soft">
                  Type
                </dt>
                <dd className="text-ink">{product.type}</dd>
                <dt className="uppercase tracking-[0.2em] text-ink-soft">
                  Cut
                </dt>
                <dd className="text-ink">{product.gender}</dd>
              </dl>

              {product.description && (
                <p className="mt-6 whitespace-pre-line font-body text-sm leading-relaxed text-ink">
                  {product.description}
                </p>
              )}

              <div className="mt-8">
                <AddToCartButton product={product} />
              </div>

              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-soft">
                One of one — when sold, gone
              </p>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-ink/15 px-4 pb-24 pt-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 className="mb-6 font-display text-2xl uppercase tracking-tight text-ink sm:text-3xl">
              More Like This
            </h2>
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}

function ProductImages({ product }: { product: Product }) {
  const photos = product.imageUrl ? [product.imageUrl] : [];

  if (photos.length === 0) {
    return (
      <div className="flex aspect-square w-full items-center justify-center bg-fog-deep px-6 text-center">
        <span className="font-display text-5xl uppercase leading-none tracking-tight text-ink-soft/30 sm:text-7xl">
          {product.brand}
        </span>
      </div>
    );
  }

  return (
    <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory lg:flex-col lg:overflow-visible">
      {photos.map((src, i) => (
        <img
          key={i}
          src={src}
          alt={`${product.brand} ${product.title} ${i + 1}`}
          className="aspect-square w-full shrink-0 snap-start object-cover lg:shrink"
        />
      ))}
    </div>
  );
}
