import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProductDetail } from "@/components/product-detail";
import { placeholderProducts } from "@/lib/placeholder-products";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return placeholderProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = placeholderProducts.find((p) => p.slug === slug);
  if (!product) return { title: "Not Found — Caamp Goods" };
  return {
    title: `${product.brand} — ${product.title} — Caamp Goods`,
  };
}

export default async function Page({ params }: { params: Params }) {
  const { slug } = await params;
  const product = placeholderProducts.find((p) => p.slug === slug);
  if (!product) notFound();

  const related = placeholderProducts
    .filter(
      (p) =>
        p._id !== product._id &&
        (p.brand === product.brand || p.type === product.type),
    )
    .slice(0, 4);

  return <ProductDetail product={product} related={related} />;
}
