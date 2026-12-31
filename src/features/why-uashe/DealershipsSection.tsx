import { MapPin } from "lucide-react";
import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { TiltCard, TiltLayer } from "@/components/motion/TiltCard";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { exclusiveDealers, nonExclusiveDealer } from "./data";

export function DealershipsSection() {
  const NonExclusiveIcon = nonExclusiveDealer.icon;

  return (
    <Section>
      <SectionLabel index="03">Our Dealerships</SectionLabel>
      <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <AnimatedHeading
          as="h2"
          className="font-display text-3xl font-semibold leading-tight text-navy lg:text-5xl"
          lines={[
            { text: "Representing Established" },
            { text: "Global Equipment Brands.", className: "text-blue" },
          ]}
        />
        <p className="max-w-md text-sm leading-relaxed text-ink/75 sm:text-base">
          United Al Saqer Heavy Equipment is the exclusive dealer in the United Arab Emirates for:
        </p>
      </Reveal>

      <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {exclusiveDealers.map(({ brand, category, icon: Icon }, i) => (
          <StaggerItem key={brand} className="h-full">
            <TiltCard
              maxTilt={6}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-navy/10 bg-white p-6 transition-colors hover:border-blue/40"
            >
              <span
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-navy via-blue to-red"
                aria-hidden
              />
              <TiltLayer depth={22} className="flex items-start justify-between pt-2">
                <span className="grid size-12 place-items-center rounded-xl bg-mist text-navy transition-colors group-hover:bg-navy group-hover:text-white">
                  <Icon className="size-6" strokeWidth={1.6} aria-hidden />
                </span>
                <span className="rounded-full bg-navy/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-navy">
                  Exclusive · 0{i + 1}
                </span>
              </TiltLayer>

              <TiltLayer depth={14} className="mt-12">
                <h3 className="font-display text-2xl font-bold tracking-tight text-navy lg:text-[1.7rem]">
                  {brand}
                </h3>
                <p className="mt-1 flex items-center gap-2 text-sm font-medium text-blue">
                  <span className="h-px w-5 bg-red" aria-hidden />
                  {category}
                </p>
              </TiltLayer>
            </TiltCard>
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal preset="up" delay={0.1} className="mt-6">
        <div className="relative overflow-hidden rounded-2xl bg-navy p-6 text-white sm:p-8 lg:p-10">
          <div
            className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-blue/20 blur-3xl"
            aria-hidden
          />
          <div className="relative grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#5bb6ff]">
                Non-Exclusive Dealership
              </p>
              <p className="text-sm leading-relaxed text-white/80">
                The company also holds a non-exclusive dealership for:
              </p>
              <div className="flex items-center gap-4 pt-2">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white/10 text-red">
                  <NonExclusiveIcon className="size-6" strokeWidth={1.6} aria-hidden />
                </span>
                <div>
                  <h3 className="font-display text-3xl font-bold leading-none text-white">
                    {nonExclusiveDealer.brand}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#5bb6ff]">
                    {nonExclusiveDealer.category}
                  </p>
                </div>
              </div>
            </div>

            <div className="hidden h-24 w-px bg-white/15 lg:block" aria-hidden />

            <div className="space-y-4">
              <div className="inline-flex items-start gap-2.5 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm backdrop-blur-xs">
                <MapPin className="mt-0.5 size-4 shrink-0 text-red" aria-hidden />
                <span>
                  <strong className="font-semibold text-white">Coverage:</strong>{" "}
                  <span className="text-white/90">{nonExclusiveDealer.coverage}</span>
                </span>
              </div>
              <p className="text-sm leading-relaxed text-white/80">
                Our dealership partnerships reflect our commitment to providing customers with established equipment
                brands and dependable industry solutions.
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
