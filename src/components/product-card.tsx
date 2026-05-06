import Link from "next/link";
import type { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  const { slug, title, brand, price, size, imageUrl, isAvailable } = product;

  return (
    <Link href={`/products/${slug}`} className="group block">
      <div className="relative aspect-square overflow-hidden bg-fog-deep">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={title}
            className="h-full w-full object-cover transition-opacity group-hover:opacity-90"
          />
        ) : (
          <div className="flex h-full items-center justify-center px-3 text-center">
            <span className="font-display text-2xl uppercase leading-none tracking-tight text-ink-soft/30 sm:text-4xl">
              {brand}
            </span>
          </div>
        )}
        {!isAvailable && (
          <div className="absolute inset-0 flex items-center justify-center bg-ink/55">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-fog">
              Sold
            </span>
          </div>
        )}
      </div>
      <div className="mt-3 space-y-1">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-soft">
          {brand}
        </p>
        <p className="font-body text-sm text-ink transition-colors group-hover:text-saddle">
          {title}
        </p>
        <div className="flex items-baseline justify-between font-mono text-xs text-ink">
          <span className="uppercase tracking-[0.15em] text-ink-soft">
            Sz {size}
          </span>
          <span>${price}</span>
        </div>
      </div>
    </Link>
  );
}
