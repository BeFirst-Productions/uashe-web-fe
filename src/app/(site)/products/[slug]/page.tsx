import { notFound } from "next/navigation";
import { PagePlaceholder } from "@/components/ui/PagePlaceholder";
import { products } from "@/features/products/data";

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => products.find((p) => p.slug === slug);

export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => ({ title: find((await params).slug)?.name });

export default async function ProductPage({ params }: Props) {
  const product = find((await params).slug);
  if (!product) notFound();
  return <PagePlaceholder title={product.name} />;
}
