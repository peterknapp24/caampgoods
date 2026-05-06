"use client";

import { useEffect, useState } from "react";
import { useCartStore } from "@/lib/cart-store";
import type { Product } from "@/lib/types";

export function AddToCartButton({ product }: { product: Product }) {
  const add = useCartStore((s) => s.add);
  const [hydrated, setHydrated] = useState(false);
  const [inCart, setInCart] = useState(false);

  useEffect(() => {
    setHydrated(true);
    const sync = () =>
      setInCart(useCartStore.getState().items.some((i) => i.id === product._id));
    sync();
    return useCartStore.subscribe(sync);
  }, [product._id]);

  if (!product.isAvailable) {
    return (
      <button
        type="button"
        disabled
        className="w-full cursor-not-allowed border border-ink/30 px-6 py-3 font-mono text-xs uppercase tracking-[0.25em] text-ink-soft"
      >
        Sold
      </button>
    );
  }

  if (hydrated && inCart) {
    return (
      <button
        type="button"
        onClick={() => useCartStore.getState().setOpen(true)}
        className="w-full border border-saddle bg-saddle px-6 py-3 font-mono text-xs uppercase tracking-[0.25em] text-fog transition-colors hover:border-saddle-deep hover:bg-saddle-deep"
      >
        In Cart — View
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        add({
          id: product._id,
          slug: product.slug,
          title: product.title,
          brand: product.brand,
          price: product.price,
          size: product.size,
          imageUrl: product.imageUrl,
        });
      }}
      className="w-full border border-ink bg-ink px-6 py-3 font-mono text-xs uppercase tracking-[0.25em] text-fog transition-colors hover:border-saddle hover:bg-saddle"
    >
      Add to Cart
    </button>
  );
}
