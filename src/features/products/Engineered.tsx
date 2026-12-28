import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

export function Engineered() {
  return (
    <Section>
      <div className="grid items-center gap-8 lg:grid-cols-[62fr_38fr]">
        <div className="relative min-h-72 overflow-hidden rounded-3xl lg:min-h-[414px] lg:[clip-path:polygon(0_0,100%_0,87%_100%,0_100%)]">
          <Image src="/images/products/engineered.webp" alt="UASHE-LIFT forklift at a container port" fill sizes="(max-width:1024px) 100vw, 840px" className="object-cover" />
        </div>
        <Reveal preset="right">
          <span className="mb-4 block h-1 w-16 bg-red" aria-hidden />
          <AnimatedHeading as="h2" className="font-display text-4xl font-semibold leading-tight text-navy" lines={[{ text: "Engineered For" }, { text: "Every Industry", className: "text-red" }]} />
          <p className="my-4 max-w-sm text-sm leading-relaxed">Ipsum dolor sit amet, consectetur adipiscing elit. Etiam turpis molestie, dictum est a, mattis tellus. Sit amet, consectetur adipiscing elit.</p>
          <Button href="/solutions">Explore Solutions</Button>
        </Reveal>
      </div>
    </Section>
  );
}
