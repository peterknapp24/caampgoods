import "server-only";
import type { Product } from "./types";
import { placeholderProducts } from "./placeholder-products";

// Server-side inventory access. This is the single source of truth for prices
// and availability during checkout — the client cart is never trusted for
// amounts. Today it reads the in-code placeholder list; once Sanity is wired up
// (next step), swap these two functions to query/mutate Sanity instead. The
// rest of the checkout flow won't need to change.

export async function getProductById(id: string): Promise<Product | undefined> {
  return placeholderProducts.find((p) => p._id === id);
}

export async function getProductsByIds(ids: string[]): Promise<Product[]> {
  const found = await Promise.all(ids.map((id) => getProductById(id)));
  return found.filter((p): p is Product => Boolean(p));
}

// Marks a one-of-a-kind item as sold so it can't be purchased twice. Called
// from the Stripe webhook after a completed checkout. With placeholder data
// there's nothing to persist, so we log; with Sanity this becomes a patch
// setting isAvailable=false.
export async function markProductSold(id: string): Promise<void> {
  // TODO(sanity): replace with a Sanity mutation:
  //   await sanityWriteClient.patch(id).set({ isAvailable: false }).commit();
  console.log(`[inventory] markProductSold: ${id} (placeholder — no-op)`);
}
