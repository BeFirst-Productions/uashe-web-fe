import { Engineered } from "@/features/products/Engineered";
import { ProductGrid } from "@/features/products/ProductGrid";
import { ProductsHero } from "@/features/products/ProductsHero";
import { IndustryCta } from "@/features/solutions/IndustryCta";

export const metadata = { title: "Products" };

export default function ProductsPage() {
  return (<><ProductsHero /><ProductGrid /><Engineered /><IndustryCta /></>);
}
