"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { useCartStore } from "@/lib/cart-store";

export function CartDrawer() {
  const [hydrated, setHydrated] = useState(false);
  const items = useCartStore((s) => s.items);
  const isOpen = useCartStore((s) => s.isOpen);
  const setOpen = useCartStore((s) => s.setOpen);
  const remove = useCartStore((s) => s.remove);

  useEffect(() => {
    setHydrated(true);
  }, []);

  const subtotal = items.reduce((sum, i) => sum + i.price, 0);
  const open = hydrated && isOpen;

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/30 backdrop-blur-sm" />
        <Dialog.Content
          className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-fog shadow-2xl"
          aria-describedby={undefined}
        >
          <div className="flex items-center justify-between border-b border-ink/15 px-5 py-4">
            <Dialog.Title className="font-display text-2xl uppercase tracking-tight text-ink">
              Cart
              {items.length > 0 && (
                <span className="ml-3 align-middle font-mono text-xs text-ink-soft">
                  ({items.length})
                </span>
              )}
            </Dialog.Title>
            <Dialog.Close className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink hover:text-saddle">
              Close
            </Dialog.Close>
          </div>

          {items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
              <p className="font-display text-2xl uppercase tracking-tight text-ink">
                Cart is empty
              </p>
              <p className="max-w-xs font-mono text-[10px] uppercase tracking-[0.2em] text-ink-soft">
                Nothing here yet
              </p>
              <Link
                href="/products"
                onClick={() => setOpen(false)}
                className="mt-2 border border-ink bg-ink px-6 py-3 font-mono text-[10px] uppercase tracking-[0.25em] text-fog transition-colors hover:border-saddle hover:bg-saddle"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            <>
              <ul className="flex-1 divide-y divide-ink/10 overflow-y-auto">
                {items.map((item) => (
                  <li key={item.id} className="flex gap-4 px-5 py-4">
                    <Link
                      href={`/products/${item.slug}`}
                      onClick={() => setOpen(false)}
                      className="flex aspect-square w-20 shrink-0 items-center justify-center bg-fog-deep"
                    >
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="px-1 text-center font-display text-xs uppercase leading-tight text-ink-soft/40">
                          {item.brand}
                        </span>
                      )}
                    </Link>
                    <div className="flex flex-1 flex-col">
                      <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-ink-soft">
                        {item.brand}
                      </p>
                      <Link
                        href={`/products/${item.slug}`}
                        onClick={() => setOpen(false)}
                        className="font-body text-sm text-ink transition-colors hover:text-saddle"
                      >
                        {item.title}
                      </Link>
                      <div className="mt-auto flex items-baseline justify-between font-mono text-xs">
                        <span className="uppercase tracking-[0.15em] text-ink-soft">
                          Sz {item.size}
                        </span>
                        <span className="text-ink">${item.price}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => remove(item.id)}
                      className="self-start font-mono text-[9px] uppercase tracking-[0.2em] text-ink-soft transition-colors hover:text-saddle"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>

              <div className="space-y-4 border-t border-ink/15 px-5 py-5">
                <div className="flex items-baseline justify-between font-mono">
                  <span className="text-xs uppercase tracking-[0.2em] text-ink-soft">
                    Subtotal
                  </span>
                  <span className="text-lg text-ink">${subtotal}</span>
                </div>
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-ink-soft">
                  Shipping & tax calculated at checkout
                </p>
                <Link
                  href="/checkout"
                  onClick={() => setOpen(false)}
                  className="block w-full border border-ink bg-ink px-6 py-3 text-center font-mono text-xs uppercase tracking-[0.25em] text-fog transition-colors hover:border-saddle hover:bg-saddle"
                >
                  Checkout
                </Link>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
