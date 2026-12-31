import Image from "next/image";
import clsx from "clsx";
import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { serveMosaic } from "./data";

export function WhoWeServeSection() {
  return (
    <Section>
      <div className="rounded-3xl bg-mist p-6 sm:p-10 lg:p-14">
        <SectionLabel index="02">Who We Serve</SectionLabel>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
          <Reveal className="space-y-5">
            <AnimatedHeading
              as="h2"
              className="font-display text-3xl font-semibold leading-tight text-navy lg:text-5xl"
              lines={[
                { text: "Supporting Businesses" },
                { text: "Across Industries.", className: "text-blue" },
              ]}
            />
            <p className="text-base leading-relaxed text-ink/90">
              United Al Saqer Heavy Equipment caters to individual and corporate clients with a diversified scope of
              services. Our customers operate across different sectors, each with unique equipment requirements and
              operational challenges.
            </p>
            <p className="text-sm leading-relaxed text-ink/75 sm:text-base">
              We understand the importance of dependable equipment, professional assistance, and solutions that match
              the demands of each application. From individual equipment requirements to large-scale industrial
              operations, we aim to support our customers with suitable products and service solutions.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              {["Individual Clients", "Corporate Clients", "Large-Scale Operations"].map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-4 py-1.5 text-xs font-semibold text-navy"
                >
                  <span className="size-1.5 rounded-full bg-red" aria-hidden />
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>

          <Stagger className="grid grid-cols-2 gap-4">
            {serveMosaic.map((photo, idx) => (
              <StaggerItem
                key={photo.src}
                preset="zoom"
                className={clsx(idx % 2 === 1 && "sm:translate-y-6")}
              >
                <div className="group relative aspect-[16/11] overflow-hidden rounded-2xl bg-navy/5 shadow-sm">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width:640px) 45vw, (max-width:1024px) 40vw, 320px"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </Section>
  );
}
