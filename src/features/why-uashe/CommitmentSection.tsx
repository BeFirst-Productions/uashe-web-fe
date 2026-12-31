import Image from "next/image";
import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { commitments } from "./data";

export function CommitmentSection() {
  return (
    <Section>
      <SectionLabel index="04">Our Commitment</SectionLabel>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        <Reveal className="flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <AnimatedHeading
              as="h2"
              className="font-display text-3xl font-semibold leading-tight text-navy lg:text-5xl"
              lines={[
                { text: "Professional Service." },
                { text: "Customer-Focused Solutions.", className: "text-blue" },
              ]}
            />
            <p className="text-sm leading-relaxed text-ink/80 sm:text-base">
              Our success comes from providing superior products and services that are consistently outstanding,
              professional, and customer-focused. We believe that equipment selection should be based on actual
              operational requirements. Our approach focuses on understanding customer needs, recommending suitable
              equipment, and supporting customers throughout their equipment journey.
            </p>
          </div>
          <div className="relative hidden aspect-[16/10] overflow-hidden rounded-3xl lg:block">
            <Image
              src="/images/about.webp"
              alt="Operator driving a forklift inside a warehouse"
              fill
              sizes="(max-width:1024px) 100vw, 520px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent" />
          </div>
        </Reveal>

        <div className="flex flex-col justify-center">
          <p className="mb-5 flex items-center gap-3 font-display text-lg font-semibold text-navy">
            <span className="h-1 w-10 bg-red" aria-hidden />
            Our Commitment Includes:
          </p>
          <Stagger className="grid gap-5 sm:grid-cols-2">
            {commitments.map(({ title, description, icon: Icon }, i) => (
              <StaggerItem key={title} className="h-full">
                <div className="group flex h-full flex-col rounded-2xl border border-navy/5 bg-mist p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue/30 hover:bg-white hover:shadow-lg hover:shadow-navy/10">
                  <div className="mb-6 flex items-start justify-between">
                    <span className="grid size-12 place-items-center rounded-xl bg-navy text-white transition-colors group-hover:bg-blue">
                      <Icon className="size-6" strokeWidth={1.6} aria-hidden />
                    </span>
                    <span className="font-display text-2xl font-bold text-blue/60">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-navy">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/75">{description}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </Section>
  );
}
