import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { ArrowUpFromLine, ChevronRight, Fuel, Weight } from "lucide-react";
import { TiltCard, TiltLayer } from "@/components/motion/TiltCard";
import type { Product } from "./data";

export function ProductCard({ product }: { product: Product }) {
  const specs = [
    { icon: Weight, label: "Load capacity", value: product.load },
    { icon: ArrowUpFromLine, label: "Lift height", value: product.height },
    { icon: Fuel, label: "Fuel", value: product.fuel },
  ];
  return (
    <TiltCard maxTilt={6.5} className="rounded-2xl bg-mist p-5 transition-shadow duration-300 hover:shadow-lg hover:shadow-navy/10">
      <article className="h-full [transform-style:preserve-3d]">
        <Link
          href={`/products/${product.slug}`}
          className="group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
        >
          <TiltLayer depth={28} className="mb-4">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
              <Image
                src={product.image}
                alt={`${product.name} forklift`}
                fill
                sizes="(max-width:640px) 100vw, 420px"
                className={clsx("mix-blend-multiply", product.cardImageClass ?? "object-contain")}
              />
            </div>
          </TiltLayer>
          <TiltLayer depth={16}>
            <h3 className="text-xl font-bold text-ink transition-colors group-hover:text-navy">{product.name}</h3>
            <p className="mt-0.5 text-sm font-semibold text-blue">{product.models}</p>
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
            <span className="flex items-center justify-center gap-3 rounded-lg border border-ink py-1.5 text-sm font-medium transition-colors group-hover:border-navy group-hover:bg-navy group-hover:text-white">
              View Details <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </span>
          </TiltLayer>
        </Link>
      </article>
    </TiltCard>
  );
}
