import clsx from "clsx";
import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { TiltCard, TiltLayer } from "@/components/motion/TiltCard";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { whyChooseReasons } from "./data";

export function WhyChooseSection() {
  return (
    <Section>
      <SectionLabel index="05">Why Choose UASHE-LIFT?</SectionLabel>
      <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <AnimatedHeading
          as="h2"
          className="font-display text-3xl font-semibold leading-tight text-navy lg:text-5xl"
          lines={[
            { text: "Built for Performance." },
            { text: "Designed for Reliability.", className: "text-blue" },
          ]}
        />
        <span className="hidden h-1 w-24 shrink-0 bg-red lg:mb-3 lg:block" aria-hidden />
      </Reveal>

      <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
        {whyChooseReasons.map(({ title, description, icon: Icon }, i) => (
          <StaggerItem
            key={title}
            className={clsx(
              "h-full",
              i < 3 ? "lg:col-span-2" : "lg:col-span-3",
              i === 4 && "sm:col-span-2 lg:col-span-3",
            )}
          >
            <TiltCard
              maxTilt={6}
              className="flex h-full flex-col justify-between rounded-2xl bg-navy p-6 text-white lg:p-7"
            >
              <TiltLayer depth={28} className="mb-10 flex items-start justify-between pt-2">
                <Icon className="size-11 text-red" strokeWidth={1.25} aria-hidden />
                <span className="font-display text-3xl font-semibold text-blue">
                  0{i + 1}
                </span>
              </TiltLayer>
              <TiltLayer depth={18}>
                <h3 className="font-display text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/85">{description}</p>
              </TiltLayer>
            </TiltCard>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
