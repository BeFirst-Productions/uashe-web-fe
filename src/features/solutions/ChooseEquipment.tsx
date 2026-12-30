import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import Image from "next/image";
import { CircleCheck } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";
import { criteria } from "./data";

export function ChooseEquipment() {
  return (
    <Section>
      <div className="grid overflow-hidden rounded-3xl bg-mist lg:grid-cols-[44fr_56fr]">
        <div className="relative min-h-72 lg:min-h-[470px]">
          <Image src="/images/solutions/choose.webp" alt="UASHE-LIFT forklift carrying boxes" fill sizes="(max-width:1024px) 100vw, 600px" className="object-cover" />
        </div>
        <Reveal preset="right" className="self-center p-6 lg:p-12">
          <span className="mb-3 block h-1 w-16 bg-red" aria-hidden />
          <AnimatedHeading as="h2" className="font-display text-3xl font-semibold leading-tight text-navy lg:text-4xl" lines={[{ text: "Choose Equipment" }, { text: "That Matches Your Operation." }]} />
          <p className="mt-2">Choosing the right forklift depends on load capacity, lift height, working environment, and attachments. Our team helps identify the ideal forklift configuration for your needs.</p>
          <ul className="mt-5 space-y-4">
            {criteria.map((c) => (
              <li key={c} className="flex items-center gap-2 text-sm font-medium"><CircleCheck className="size-5 shrink-0 fill-blue text-white" aria-hidden />{c}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
