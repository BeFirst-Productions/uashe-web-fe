import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function ProductsHero() {
  return (
    <section>
      <Container>
        <div className="relative flex min-h-[480px] items-center overflow-hidden rounded-3xl bg-navy lg:aspect-[1358/614]">
          <Image src="/images/products/hero.webp" alt="UASHE-LIFT forklift lifting boxes in a warehouse" fill preload sizes="(max-width:1440px) 100vw, 1360px" className="object-cover object-[65%_center]" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/50 to-transparent" />
          <div className="relative animate-rise space-y-4 p-6 text-white">
            <p className="flex items-center gap-3 text-[#5bb6ff]">Our Products <span className="h-px w-16 bg-red" aria-hidden /></p>
            <AnimatedHeading as="h1" onLoad className="text-4xl font-bold leading-tight sm:text-6xl" lines={[{ text: "Built for performance." }, { text: "Designed for you.", className: "text-[#5bb6ff]" }]} />
            <p className="max-w-sm">A complete range of forklift solutions to meet your operational needs.</p>
            <div className="pt-3"><Button href="/quote" tone="red">Request a Quote</Button></div>
          </div>
        </div>
      </Container>
    </section>
  );
}
