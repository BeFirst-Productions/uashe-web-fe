"use client";
import Image from "next/image";
import { type MotionValue } from "motion/react";
import * as m from "motion/react-m";

type AboutMastProps = {
  /** Vertical carriage percent from lifted peak (`0%`) down to grounded (`50%`). */
  carriageY: MotionValue<string> | string;
  mastOpacity?: MotionValue<number>;
  mastY?: MotionValue<number>;
  className?: string;
};

/**
 * Dual-layer photorealistic forklift mast:
 * renders the stationary rails/chains/cylinder (`mast-frame.png`) behind the
 * independently translating fork carriage (`mast-carriage.png`) so forks glide
 * continuously between grounded (+50%) and lifted (0%) states on scroll.
 */
export function AboutMast({ carriageY, mastOpacity, mastY, className }: AboutMastProps) {
  return (
    <div aria-hidden className={className}>
      <m.div
        style={{ opacity: mastOpacity, y: mastY }}
        className="relative aspect-[361/526] w-full select-none will-change-transform"
      >
        <Image
          src="/images/mast-frame.png"
          alt=""
          width={361}
          height={526}
          loading="eager"
          draggable={false}
          sizes="(max-width:1024px) 160px, 320px"
          className="h-full w-full object-contain"
        />
        <m.div
          style={{ y: carriageY }}
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          <Image
            src="/images/mast-carriage.png"
            alt=""
            width={361}
            height={526}
            loading="eager"
            draggable={false}
            sizes="(max-width:1024px) 160px, 320px"
            className="h-full w-full object-contain"
          />
        </m.div>
      </m.div>
    </div>
  );
}
