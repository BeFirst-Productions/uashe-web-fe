import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function SolutionsHero() {
  return (
    <section>
      <Container>
        <div className="relative flex min-h-[420px] items-center overflow-hidden rounded-2xl bg-navy sm:min-h-[460px] sm:rounded-3xl lg:min-h-[500px] xl:aspect-[1358/614]">
          <Image
            src="/images/solutions/hero.webp"
            alt="UASHE-LIFT forklift inside a warehouse"
            fill
            preload
            sizes="(max-width:1440px) 100vw, 1360px"
            className="object-cover object-[78%_center] sm:object-[72%_center] lg:object-[70%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/75 to-navy/45 md:bg-gradient-to-r md:from-navy/95 md:via-navy/65 md:to-transparent" />
          <div className="relative z-10 w-full max-w-xl animate-rise space-y-3 p-6 text-white sm:space-y-4 sm:p-8 lg:max-w-2xl lg:p-12 lg:pb-24">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wide text-[#5bb6ff] sm:text-sm">
              Solutions <span className="h-px w-10 bg-red sm:w-16" aria-hidden />
            </p>
            <AnimatedHeading
              as="h1"
              onLoad
              className="font-display text-3xl font-bold leading-[1.12] sm:text-4xl md:text-5xl lg:text-6xl"
              lines={[{ text: "A Forklift for" }, { text: "the way you Work", className: "text-[#5bb6ff]" }]}
            />
            <p className="max-w-sm text-sm leading-relaxed text-white/90 sm:text-base">
              A complete range of forklift solutions to meet your operational needs.
            </p>
            <div className="pt-2 sm:pt-3">
              <Button href="/products" tone="red">Explore Our Products</Button>
            </div>
          </div>
          <svg
            className="pointer-events-none absolute bottom-5 left-0 z-0 hidden h-9 w-72 text-red lg:block xl:w-80"
            viewBox="0 0 320 40"
            fill="none"
            aria-hidden
          >
            <path d="M0 1H195Q205 1 212 10L225 30Q232 39 245 39H320" stroke="currentColor" strokeWidth="2" />
          </svg>
        </div>
      </Container>
    </section>
  );
}
