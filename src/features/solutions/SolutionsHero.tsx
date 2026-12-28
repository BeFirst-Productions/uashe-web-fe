import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function SolutionsHero() {
  return (
    <section>
      <Container>
        <div className="relative flex min-h-[480px] items-center overflow-hidden rounded-3xl bg-navy lg:aspect-[1358/614]">
          <Image src="/images/solutions/hero.webp" alt="UASHE-LIFT forklift inside a warehouse" fill preload sizes="(max-width:1440px) 100vw, 1360px" className="object-cover object-[70%_center]" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/50 to-transparent" />
          <div className="relative animate-rise space-y-4 p-6 text-white">
            <p className="flex items-center gap-3 text-[#5bb6ff]">Solutions <span className="h-px w-16 bg-red" aria-hidden /></p>
            <AnimatedHeading as="h1" onLoad className="text-4xl font-bold leading-tight sm:text-6xl" lines={[{ text: "A Forklift for" }, { text: "the way you Work", className: "text-[#5bb6ff]" }]} />
            <p className="max-w-sm">A complete range of forklift solutions to meet your operational needs.</p>
            <div className="pt-3"><Button href="/products" tone="red">Explore Our Products</Button></div>
          </div>
          <svg className="absolute bottom-14 left-0 hidden h-10 w-80 text-red lg:block" viewBox="0 0 320 40" fill="none" aria-hidden>
            <path d="M0 1H195Q205 1 212 10L225 30Q232 39 245 39H320" stroke="currentColor" strokeWidth="2" />
          </svg>
        </div>
      </Container>
    </section>
  );
}
