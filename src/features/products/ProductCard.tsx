import Image from "next/image";
import Link from "next/link";
import { ArrowUpFromLine, ChevronRight, Fuel, Weight } from "lucide-react";
import { TiltCard, TiltLayer } from "@/components/motion/TiltCard";
import type { products } from "./data";

export function ProductCard({ product }: { product: (typeof products)[number] }) {
  const specs = [
    { icon: Weight, label: "Load capacity", value: product.load },
    { icon: ArrowUpFromLine, label: "Lift height", value: product.height },
    { icon: Fuel, label: "Fuel", value: product.fuel },
  ];
  return (
    <TiltCard maxTilt={6.5} className="rounded-2xl bg-mist p-5">
      <article className="flex h-full flex-col [transform-style:preserve-3d]">
        <TiltLayer depth={28} className="mb-4">
          <Image
            src={product.image}
            alt={`${product.name} forklift`}
            width={900}
            height={536}
            sizes="(max-width:640px) 100vw, 420px"
            className="h-auto w-full mix-blend-multiply"
          />
        </TiltLayer>
        <TiltLayer depth={16}>
          <h3 className="text-2xl font-bold">{product.name}</h3>
          <p className="font-semibold text-blue">{product.models}</p>
          <dl className="my-4 space-y-2 text-sm">
            {specs.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-2">
                <dt><Icon className="size-4 text-red" aria-hidden /><span className="sr-only">{label}</span></dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </TiltLayer>
        <TiltLayer depth={20} className="mt-auto">
          <Link href={`/products/${product.slug}`} className="flex items-center justify-center gap-3 rounded-lg border border-ink py-1.5 text-sm transition-colors hover:bg-navy hover:text-white">
            View Details <ChevronRight className="size-4" aria-hidden />
          </Link>
        </TiltLayer>
      </article>
    </TiltCard>
  );
}
