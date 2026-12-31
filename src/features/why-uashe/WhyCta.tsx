import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

export function WhyCta() {
  return (
    <Section>
      <Reveal preset="zoom">
        <div className="relative overflow-hidden rounded-3xl bg-navy text-white">
          <Image
            src="/images/solutions/cta.webp"
            alt=""
            fill
            sizes="(max-width:1440px) 100vw, 1360px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/25" />
          <div className="relative max-w-2xl space-y-4 p-8 lg:p-14">
            <span className="block h-1 w-16 bg-red" aria-hidden />
            <AnimatedHeading
              as="h2"
              className="font-display text-3xl font-semibold leading-tight lg:text-5xl"
              lines={[{ text: "Your Equipment Partner" }, { text: "Starts Here.", className: "text-[#5bb6ff]" }]}
            />
            <p className="max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
              Whether you are expanding your fleet, upgrading existing equipment, or looking for a specialised lifting
              solution, our team is ready to assist.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <Button href="/products" tone="red">
                Explore Products
              </Button>
              <Link
                href="/contact"
                className="group inline-flex w-fit items-center gap-0.5 text-white"
              >
                <span className="flex h-11 items-center rounded-xl border border-white/50 bg-white/10 px-5 text-sm font-medium backdrop-blur-xs transition-colors group-hover:bg-white group-hover:text-navy">
                  Contact Our Team
                </span>
                <span className="grid size-11 place-items-center rounded-xl border border-white/50 bg-white/10 backdrop-blur-xs transition-all group-hover:rotate-45 group-hover:bg-white group-hover:text-navy">
                  <ArrowUpRight className="size-5" aria-hidden />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
