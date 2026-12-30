import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import type { Product } from "./data";

export function ProductDetails({ product }: { product: Product }) {
  return (
    <Section className="pt-6 pb-16 sm:pt-8 lg:pt-12 lg:pb-24">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-ink/55 sm:mb-8">
        <Link href="/products" className="inline-flex items-center gap-1.5 transition-colors hover:text-navy">
          <ArrowLeft className="size-3.5" aria-hidden />
          <span>Products</span>
        </Link>
        <span aria-hidden>/</span>
        <span className="font-medium text-navy">{product.models}</span>
      </nav>

      {/* Mobile: image -> specs + CTA -> included. Desktop (lg+): image + included in col 1, specs + CTA in col 2. */}
      <div className="grid grid-cols-1 gap-x-10 gap-y-8 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-14 lg:gap-y-10">
        <div className="lg:col-start-1 lg:row-start-1 lg:self-start">
          <div className="animate-rise rounded-2xl border border-ink/10 bg-white p-5 sm:p-8 lg:p-10">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={product.image}
                alt={`${product.name} (${product.models}) forklift`}
                fill
                preload
                sizes="(max-width:1024px) 100vw, 620px"
                className="object-contain"
              />
            </div>
          </div>
          <p className="mt-3 text-xs text-ink/55">Picture shown is for illustrative purposes only.</p>
        </div>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
          <AnimatedHeading
            as="h1"
            onLoad
            className="font-display text-3xl font-semibold text-navy sm:text-4xl lg:text-[2.65rem] lg:leading-tight"
            lines={[{ text: product.name }]}
          />

          <dl className="mt-5 divide-y divide-ink/10 border-b border-ink/10 sm:mt-6">
            {product.specs.map(({ label, value }) => (
              <div
                key={label}
                className="grid grid-cols-[6.75rem_1fr] items-baseline gap-3 py-3 text-sm sm:grid-cols-[9.5rem_1fr] sm:gap-4"
              >
                <dt className="text-ink/55">{label}</dt>
                <dd className="break-words text-ink">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8">
            <Button href="/quote" tone="navy">Request a Quote</Button>
          </div>
        </div>

        <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
          <h2 className="font-display text-xl font-semibold text-navy sm:text-2xl">Included</h2>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
            {product.included.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm text-ink">
                <span className="grid size-[18px] shrink-0 place-items-center rounded-full bg-blue text-white" aria-hidden>
                  <Check className="size-3 stroke-[3]" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
