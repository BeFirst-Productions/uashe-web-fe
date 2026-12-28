import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";

const pill = "flex items-center gap-3 rounded-full border px-6 py-2 text-sm transition-transform hover:-translate-y-0.5";

export function IndustryCta() {
  return (
    <Section>
      <Reveal preset="zoom">
        <div className="relative overflow-hidden rounded-3xl bg-navy text-white">
          <Image src="/images/solutions/cta.webp" alt="" fill sizes="(max-width:1440px) 100vw, 1360px" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/60 to-transparent" />
          <div className="relative p-6">
            <AnimatedHeading as="h2" className="font-display text-3xl font-semibold lg:text-4xl" lines={[{ text: "Can’t Find Your Industry?" }]} />
            <p className="mt-1 max-w-md">Our team is here to help you find the right solution for your business needs.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link href="/contact" className={`${pill} border-amber-400 bg-amber-400 text-ink`}>Contact Us <ChevronRight className="size-4" aria-hidden /></Link>
              <Link href="/quote" className={`${pill} border-white`}>Request A Quote <ChevronRight className="size-4" aria-hidden /></Link>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
