import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import {
  ArrowLeft,
  ArrowUpFromLine,
  ArrowUpRight,
  Check,
  Cog,
  Fuel,
  Weight,
} from "lucide-react";
import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { products, type Product } from "./data";
import { ProductGallery } from "./ProductGallery";

const highlightIcons = [Weight, ArrowUpFromLine, Fuel, Cog] as const;

export function ProductDetails({ product }: { product: Product }) {
  const others = products.filter((item) => item.slug !== product.slug);

  return (
    <>
      <Section className="pt-6 pb-12 sm:pt-8 lg:pt-12 lg:pb-16">
        {/* Top Navigation: Breadcrumb + Responsive Quick-Switch Bar */}
        <div className="mb-8 flex flex-col gap-4 border-b border-ink/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-ink/60">
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-navy"
            >
              <ArrowLeft className="size-3.5" aria-hidden />
              <span>All Products</span>
            </Link>
            <span aria-hidden>/</span>
            <span className="font-semibold text-navy">{product.models}</span>
          </nav>

          <nav aria-label="Switch forklift model" className="-mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-1 sm:pb-0">
            {products.map((item) => {
              const active = item.slug === product.slug;
              return (
                <Link
                  key={item.slug}
                  href={`/products/${item.slug}`}
                  aria-current={active ? "page" : undefined}
                  className={clsx(
                    "shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                    active
                      ? "bg-navy text-white shadow-sm"
                      : "bg-mist text-ink/75 hover:bg-navy/10 hover:text-navy",
                  )}
                >
                  {item.shortLabel}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Main Responsive Layout: Left studio frame + highlights + included; Right sticky header + spec datasheet */}
        <div className="grid grid-cols-1 gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-12 lg:gap-y-8">
          {/* Left Top: Studio Showcase + Quick Telemetry Strip */}
          <div className="lg:col-start-1 lg:row-start-1 lg:self-start">
            {product.gallery?.length ? (
              <ProductGallery
                images={product.gallery}
                productName={product.name}
                model={product.models}
                year={product.year}
              />
            ) : (
              <div className="animate-rise overflow-hidden rounded-3xl border border-ink/10 bg-gradient-to-b from-mist/70 via-white to-white p-5 shadow-sm sm:p-8">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-3 py-1 text-xs font-semibold text-navy shadow-2xs">
                    <span className="size-1.5 rounded-full bg-red" aria-hidden />
                    {product.models}
                  </span>
                  <span className="rounded-full bg-blue/10 px-3 py-1 text-xs font-semibold text-blue">
                    Model Year {product.year}
                  </span>
                </div>

                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={product.image}
                    alt={`${product.name} (${product.models}) forklift`}
                    fill
                    preload
                    sizes="(max-width:1024px) 100vw, 620px"
                    className="object-contain mix-blend-multiply"
                  />
                </div>
              </div>
            )}
            <p className="mt-2.5 text-xs text-ink/55">Picture shown is for illustrative purposes only.</p>

            {/* Key Specs Snapshot */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {product.highlights.map(({ label, value }, i) => {
                const Icon = highlightIcons[i] ?? Weight;
                return (
                  <div
                    key={label}
                    className="rounded-2xl border border-ink/10 bg-mist/60 p-3.5 transition-colors hover:border-blue/30 hover:bg-mist"
                  >
                    <Icon className="mb-2 size-4 text-red" aria-hidden />
                    <span className="block text-[11px] font-medium uppercase tracking-wide text-ink/55">
                      {label}
                    </span>
                    <span className="mt-0.5 block text-sm font-semibold text-navy">{value}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Title, Overview, Full Official Specification Table & CTAs */}
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
            <span className="mb-3 block h-1 w-14 bg-red" aria-hidden />
            <p className="text-xs font-semibold uppercase tracking-wider text-blue">
              UASHE-LIFT Series · {product.models}
            </p>
            <AnimatedHeading
              as="h1"
              onLoad
              className="mt-1.5 font-display text-3xl font-semibold text-navy sm:text-4xl xl:text-[2.75rem] xl:leading-tight"
              lines={[{ text: product.name }]}
            />
            <p className="mt-3 text-sm leading-relaxed text-ink/75 sm:text-base">{product.summary}</p>

            <div className="mt-6 overflow-hidden rounded-2xl border border-ink/10 bg-white">
              <div className="flex items-center justify-between border-b border-ink/10 bg-mist/60 px-4 py-3 sm:px-5">
                <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-navy">
                  Technical Specifications
                </h2>
                <span className="text-xs font-semibold text-blue">{product.load}</span>
              </div>

              <dl className="divide-y divide-ink/10 px-4 sm:px-5">
                {product.specs.map(({ label, value }) => (
                  <div
                    key={label}
                    className="grid grid-cols-[7.25rem_1fr] items-baseline gap-3 py-3 text-sm sm:grid-cols-[9.5rem_1fr] sm:gap-4"
                  >
                    <dt className="text-ink/55">{label}</dt>
                    <dd className="break-words font-medium text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-7">
              <Button href="/quote" tone="navy">Request a Quote</Button>
            </div>
          </div>

          {/* Left Bottom: Standard Included Equipment */}
          <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
            <div className="rounded-2xl bg-mist p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-ink/10 pb-3">
                <h2 className="font-display text-lg font-semibold text-navy sm:text-xl">
                  Included Equipment
                </h2>
                <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-navy">
                  {product.included.length} Standard
                </span>
              </div>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {product.included.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                    <span
                      className="mt-0.5 grid size-[18px] shrink-0 place-items-center rounded-full bg-blue text-white"
                      aria-hidden
                    >
                      <Check className="size-3 stroke-[3]" />
                    </span>
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Explore Other Fleet Capacities */}
      <Section className="border-t border-ink/10 bg-mist/45 py-12 lg:py-16">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="mb-3 block h-1 w-14 bg-red" aria-hidden />
              <h2 className="font-display text-2xl font-semibold text-navy sm:text-3xl">
                Explore Other Models
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue transition-colors hover:text-navy"
            >
              <span>View All Products</span>
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((item) => (
            <Link
              key={item.slug}
              href={`/products/${item.slug}`}
              className="group flex flex-col rounded-2xl border border-ink/10 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue/30 hover:shadow-md"
            >
              <div className="relative mb-3 aspect-[16/10] w-full overflow-hidden rounded-xl bg-mist/60">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width:640px) 100vw, 280px"
                  className={clsx(
                    "mix-blend-multiply transition-transform duration-300 group-hover:scale-105",
                    item.cardImageClass ?? "object-contain p-2",
                  )}
                />
              </div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold text-navy transition-colors group-hover:text-blue">
                    {item.name}
                  </h3>
                  <p className="text-xs font-medium text-ink/60">{item.models}</p>
                </div>
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-mist text-navy transition-colors group-hover:bg-navy group-hover:text-white">
                  <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
