import { notFound } from "next/navigation";
import { ProductDetails } from "@/features/products/ProductDetails";
import { products } from "@/features/products/data";

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => products.find((p) => p.slug === slug);

export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

export const generateMetadata = async ({ params }: Props) => {
  const product = find((await params).slug);
  return product
    ? {
        title: `${product.name} (${product.models})`,
        description: `${product.name} ${product.models} — ${product.load}, ${product.height}, ${product.fuel}.`,
      }
    : {};
};

export default async function ProductPage({ params }: Props) {
  const product = find((await params).slug);
  if (!product) notFound();
  return <ProductDetails product={product} />;
}
