import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import Image from "next/image";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { TiltCard, TiltLayer } from "@/components/motion/TiltCard";
import { Section } from "@/components/ui/Section";
import { industries } from "./data";

export function IndustryGrid() {
  return (
    <Section>
      <Reveal>
        <span className="mb-3 block h-1 w-16 bg-red" aria-hidden />
        <AnimatedHeading as="h2" className="font-display text-3xl font-semibold text-navy lg:text-5xl" lines={[{ text: "Solutions Across Every Industry." }]} />
        <p className="mt-2">Our forklift range supports a wide variety of industries and material handling applications.</p>
      </Reveal>
      <Stagger className="mt-10 grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
        {industries.map((item) => (
          <StaggerItem key={item.slug} className="h-full">
            <TiltCard maxTilt={6} className="rounded-2xl bg-mist">
              <article className="flex h-full flex-col [transform-style:preserve-3d]">
                <div className="relative aspect-[1.7] overflow-hidden rounded-t-2xl">
                  <Image src={item.image} alt={item.title} fill sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 450px" className="object-cover" />
                </div>
                <TiltLayer depth={18} className="flex flex-1 items-center justify-between gap-3 p-3">
                  <div>
                    <h3 className="text-xl font-semibold text-navy">{item.title}</h3>
                    <p className="text-xs font-medium">{item.text}</p>
                  </div>
                  <span className="shrink-0 whitespace-nowrap border-l-2 border-red py-2 pl-2 text-xl font-semibold text-blue">{item.capacity}</span>
                </TiltLayer>
              </article>
            </TiltCard>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
