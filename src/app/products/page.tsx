import { Suspense } from "react";
import { ProductsPage } from "@/components/products-page";
import { placeholderProducts } from "@/lib/placeholder-products";

export const metadata = {
  title: "All Products — Caamp Goods",
};

export default function Page() {
  return (
    <Suspense fallback={null}>
      <ProductsPage products={placeholderProducts} />
    </Suspense>
  );
}
