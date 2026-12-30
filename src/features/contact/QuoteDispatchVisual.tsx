"use client";
import { useRef } from "react";
import Image from "next/image";
import { CircleCheck } from "lucide-react";
import {
  cubicBezier,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import * as m from "motion/react-m";
import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import { TiltCard, TiltLayer } from "@/components/motion/TiltCard";
import { WHATSAPP_TEST_DISPLAY } from "./whatsapp";

const ease = cubicBezier(0.22, 1, 0.36, 1);

const highlights = [
  "Guidance across 3T to 16T forklift capacities",
  "Warehouse, port, factory & rough-terrain configurations",
  `Direct WhatsApp enquiry to our team (${WHATSAPP_TEST_DISPLAY})`,
] as const;

/**
 * Editorial industrial showcase paired beside the quote form, matching the site's
 * clip-path image reveal, scroll parallax, 3D tilt depth, and clean navy/red/blue hierarchy.
 */
export function QuoteDispatchVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-5%", "5%"]);

  return (
    <m.div
      ref={containerRef}
      initial={reduce ? false : { opacity: 0, clipPath: "inset(8% 0% 0% 0% round 1.5rem)" }}
      whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 1.5rem)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.85, ease }}
      className="h-full"
    >
      <TiltCard
        maxTilt={4}
        className="relative flex h-full min-h-[460px] flex-col justify-between overflow-hidden rounded-3xl bg-navy p-6 text-white sm:p-8"
      >
        {/* Scroll-linked industrial forklift backdrop with deep navy gradient wash */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
          <m.div
            style={{ y: imageY }}
            initial={reduce ? false : { scale: 1.18 }}
            whileInView={{ scale: 1.12 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1.05, ease }}
            className="relative h-full w-full will-change-transform"
          >
            <Image
              src="/images/industry.webp"
              alt=""
              fill
              sizes="(max-width:1024px) 100vw, 560px"
              className="object-cover object-[35%_center]"
            />
          </m.div>
          <div className="absolute inset-0 bg-gradient-to-t from-navy from-15% via-navy/82 via-52% to-navy/25" />
        </div>

        {/* Minimal top badge echoing Solutions / Hero editorial cues */}
        <TiltLayer depth={18} className="relative flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-navy shadow-sm backdrop-blur-xs">
            <span className="size-1.5 rounded-full bg-red" aria-hidden />
            Abu Dhabi Direct Sales
          </span>
        </TiltLayer>

        {/* Bottom editorial headline and checkmarks anchored smoothly in navy */}
        <TiltLayer depth={22} className="relative mt-auto space-y-5 pt-28 sm:pt-36">
          <div>
            <span className="mb-3 block h-1 w-14 bg-red" aria-hidden />
            <AnimatedHeading
              as="h3"
              className="font-display text-3xl font-semibold leading-tight text-white lg:text-4xl"
              lines={[
                { text: "Built Around" },
                { text: "Your Requirements.", className: "text-blue" },
              ]}
            />
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/85">
              Share your load capacity, lift height, and operating environment to receive a tailored quotation directly from our UAE team.
            </p>
          </div>

          <ul className="space-y-3 border-t border-white/15 pt-4">
            {highlights.map((item, i) => (
              <m.li
                key={item}
                initial={reduce ? false : { opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.16 + i * 0.08, ease }}
                className="flex items-start gap-2.5 text-sm text-white/90"
              >
                <CircleCheck className="mt-0.5 size-4 shrink-0 fill-blue text-white" aria-hidden />
                <span>{item}</span>
              </m.li>
            ))}
          </ul>
        </TiltLayer>
      </TiltCard>
    </m.div>
  );
}
