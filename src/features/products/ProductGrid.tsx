import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";
import { listing } from "./data";
import { ProductCard } from "./ProductCard";

export function ProductGrid() {
  return (
    <Section>
      <Reveal>
        <span className="mb-3 block h-1 w-16 bg-red" aria-hidden />
        <AnimatedHeading as="h2" className="font-display text-3xl font-semibold text-navy lg:text-5xl" lines={[{ text: "Solutions Across Every Industry." }]} />
        <p className="mt-2">Our forklift range supports a wide variety of industries and material handling applications.</p>
      </Reveal>
      {/* flex + justify-center keeps the second row centred, as in the design */}
      <Stagger className="mt-10 flex flex-wrap justify-center gap-6 lg:gap-10">
        {listing.map((p) => (
          <StaggerItem key={p.slug} className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc((100%-5rem)/3)]">
            <ProductCard product={p} />
          </StaggerItem>
        ))}
      </Stagger>
      <p className="mt-8 text-xs text-ink/60">Pictures are for illustrative purposes only.</p>
    </Section>
  );
}
