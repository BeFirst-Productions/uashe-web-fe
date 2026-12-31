import Image from "next/image";
import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function WhyHero() {
  return (
    <section>
      <Container>
        <div className="relative flex min-h-[440px] items-center overflow-hidden rounded-2xl bg-navy sm:min-h-[490px] sm:rounded-3xl lg:min-h-[540px] xl:aspect-[1358/614]">
          <Image
            src="/images/hero.webp"
            alt="UASHE-LIFT 70 heavy forklift at a container port at sunset"
            fill
            preload
            sizes="(max-width:1440px) 100vw, 1360px"
            className="object-cover object-[76%_center] lg:object-[72%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/80 to-navy/50 md:bg-gradient-to-r md:from-navy/95 md:via-navy/75 md:to-navy/10" />
          <div className="relative z-10 w-full max-w-xl animate-rise space-y-3 p-6 text-white sm:space-y-4 sm:p-8 lg:max-w-[620px] lg:p-12 xl:max-w-[680px]">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wide text-[#5bb6ff] sm:text-sm">
              Why UASHE-LIFT <span className="h-px w-10 bg-red sm:w-16" aria-hidden />
            </p>
            <AnimatedHeading
              as="h1"
              onLoad
              className="font-display text-[1.75rem] font-bold leading-[1.14] sm:text-4xl lg:text-[2.5rem] xl:text-[3rem]"
              lines={[
                { text: "Backed by United Al Saqer." },
                { text: "Driven by Performance.", className: "text-[#5bb6ff]" },
              ]}
            />
            <p className="text-sm font-medium text-white/95 sm:text-lg">
              A trusted name in the UAE heavy equipment industry.
            </p>
            <p className="max-w-lg text-sm leading-relaxed text-white/85 sm:text-[0.95rem]">
              UASHE-LIFT is backed by United Al Saqer Heavy Equipment L.L.C., bringing together industry experience,
              established dealership partnerships, and a commitment to dependable equipment and professional customer
              service. Our focus is to provide businesses with suitable material handling solutions that support their
              operational requirements.
            </p>
            <div className="hidden pt-2 lg:block" aria-hidden>
              <svg
                className="pointer-events-none h-7 w-80 text-red lg:-ml-12"
                viewBox="0 0 320 28"
                fill="none"
              >
                <path d="M0 1H205Q215 1 222 10L234 21Q240 27 252 27H320" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>
            <div className="pt-1 sm:pt-2">
              <Button href="#about-uasg" tone="red">
                Discover Our Story
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
