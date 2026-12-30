import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { TiltCard, TiltLayer } from "@/components/motion/TiltCard";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { reasons, solutions } from "./data";
export { Finder } from "./Finder";

export function Why() {
  return (
    <Section>
      <SectionLabel index="03">Why UASHE</SectionLabel>
      <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        <AnimatedHeading as="h2" className="font-display text-4xl font-semibold leading-tight lg:text-6xl" lines={[{ text: "Built For Performance." }, { text: "Designed For Reliability.", className: "text-blue" }]} />
        <p className="max-w-sm text-sm font-medium">Every UASHE solution starts with an understanding of your working day — then is built to make it stronger.</p>
      </Reveal>
      <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:px-12">
        {reasons.map(({ title, description, icon: Icon }, i) => (
          <StaggerItem key={title} className="h-full">
            <TiltCard maxTilt={7} className="rounded-2xl bg-navy p-5 text-white">
              <TiltLayer depth={28} className="mb-14 flex items-start justify-between pt-6">
                <Icon className="size-12 text-red" strokeWidth={1} aria-hidden />
                <span className="text-3xl font-semibold text-blue">0{i + 1}</span>
              </TiltLayer>
              <TiltLayer depth={18}>
                <h3 className="mb-2 text-xl">{title}</h3>
                <p className="text-sm text-white/85">{description}</p>
              </TiltLayer>
            </TiltCard>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}

export function Solutions() {
  return (
    <Section>
      <Stagger className="grid gap-4 lg:grid-cols-[46fr_53fr] lg:grid-rows-[280px_280px]">
        {solutions.map((s) => (
          <StaggerItem key={s.image} preset="zoom" className={clsx("min-h-72", !s.wide && "min-h-[520px] lg:row-span-2")}>
            <TiltCard maxTilt={4.5} className="rounded-2xl">
              <div className="absolute inset-0 overflow-hidden rounded-2xl">
                <Image src={s.image} alt={s.title} fill sizes="(max-width:1024px) 100vw, 720px" className="object-cover" />
              </div>
              <TiltLayer depth={24} className="pointer-events-none absolute inset-x-4 bottom-4">
                <Link href={s.href} className="pointer-events-auto flex items-center justify-between gap-4 rounded-2xl bg-white/85 p-4 shadow-md backdrop-blur">
                  <span>
                    <span className="block text-2xl font-bold text-navy">{s.title}</span>
                    <span className="mt-1 block text-sm leading-snug text-ink/85">{s.description}</span>
                  </span>
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy text-white"><ArrowUpRight className="size-5" aria-hidden /></span>
                </Link>
              </TiltLayer>
            </TiltCard>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
