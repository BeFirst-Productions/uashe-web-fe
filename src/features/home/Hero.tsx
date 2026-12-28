"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import {
  cubicBezier,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTime,
  useTransform,
  type MotionValue,
} from "motion/react";
import * as m from "motion/react-m";
import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const easeOut = cubicBezier(0.22, 1, 0.36, 1);
const easeLift = cubicBezier(0.32, 0, 0.2, 1);
const easeSmooth = cubicBezier(0.33, 1, 0.68, 1);

export function StaticHero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    videoRef.current?.pause();
  }, []);

  return (
    <section className="py-4">
      <Container>
        <div className="relative flex min-h-[480px] items-end overflow-hidden rounded-3xl bg-ink lg:h-[calc(100vh-7rem)] lg:items-center">
          <video
            ref={videoRef}
            src="/hero_video.MP4"
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="UASHE-LIFT forklift lifting a pallet in a warehouse"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070e1a]/85 via-[#0b1729]/45 to-transparent" />
          <div className="relative z-10 space-y-4 p-6 text-[#f4f7fb] lg:p-10">
            <AnimatedHeading
              as="h1"
              onLoad
              className="text-4xl font-bold leading-[1.02] drop-shadow-[0_2px_18px_rgba(5,12,24,0.55)] sm:text-6xl lg:text-[clamp(3rem,8.5vh,5.4rem)]"
              lines={[
                { text: "Powering" },
                { text: "Industries." },
                { text: "Lifting" },
                { text: "Possibilities.", className: "text-[#5bb6ff]" },
              ]}
            />
            <p className="max-w-md text-[#d8e6f6]">Reliable forklift solutions for every industrial challenge.</p>
            <Button href="/products" tone="red">Explore Products</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

/**
 * Hero video + crane hoist animation driven by scroll progress [0..1].
 */
export function HeroStage({ progress: p }: { progress: MotionValue<number> }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [overlayHidden, setOverlayHidden] = useState(false);
  const overlayHiddenRef = useRef(false);

  // Phase 1: Shrink video cleanly into horizontal & vertical center [0.03 -> 0.48].
  const k = useTransform(p, [0.03, 0.48], [0, 1], { ease: easeOut });
  const videoScale = useTransform(p, [0.03, 0.48], [1.06, 1], { ease: easeOut });
  const videoDriftY = useTransform(p, [0.03, 0.48], [0, -10], { ease: easeOut });
  const scrimOpacity = useTransform(p, [0.02, 0.36], [1, 0.16]);

  // Initial hero overlay fades cleanly before width narrows.
  const heroTextOpacity = useTransform(p, [0.02, 0.22], [1, 0]);
  const heroTextY = useTransform(p, [0.02, 0.24], [0, -28]);

  // Overhead gantry rail enters for shrink and fades softly after Hero leaves.
  const railOpacity = useTransform(p, [0.04, 0.22, 0.78, 0.9], [0, 1, 1, 0]);

  // Crane hook descends gently onto the centered shrunk video [0.05 -> 0.44].
  const craneOpacity = useTransform(p, [0.05, 0.24], [0, 1]);
  const rawCraneDescendY = useTransform(p, [0.05, 0.44], [-140, 0], { ease: easeSmooth });
  const craneDescendY = useSpring(rawCraneDescendY, { stiffness: 90, damping: 20, mass: 0.9 });

  // Live video badge inside the shrunk center card.
  const badgeOpacity = useTransform(p, [0.3, 0.48], [0, 1]);
  const badgeY = useTransform(p, [0.3, 0.48], [8, 0], { ease: easeOut });

  // Slight movements apply during shrinking (gentle sway + weighted dip at hook contact),
  // flowing seamlessly into continuous real-time pendulum auto-swing while suspended.
  const time = useTime();
  const hoistY = useTransform(
    p,
    [0.03, 0.28, 0.39, 0.45, 0.84],
    ["0%", "0%", "2%", "0%", "-120%"],
    { ease: [easeOut, easeOut, easeOut, easeLift] },
  );

  // Ramps continuous auto-swing from 0 (full-screen) -> 1 (shrunk & crane-attached) -> 0 (exited).
  const swingEnvelope = useTransform(p, [0.14, 0.34, 0.8, 0.9], [0, 1, 1, 0], {
    ease: [easeOut, easeOut, easeOut],
  });
  const rawScrollKick = useTransform(p, [0.18, 0.35, 0.48, 0.62, 0.78], [0, -1.6, 2.2, -1.4, 0]);
  const scrollKick = useSpring(rawScrollKick, { stiffness: 120, damping: 12, mass: 0.9 });

  const swingRotate = useTransform(
    [time, swingEnvelope, scrollKick],
    ([t, env, kick]: number[]) => {
      const s = t / 1000;
      const pendulum = 2.35 * Math.sin(s * 1.45) + 0.5 * Math.sin(s * 0.65 + 1.1);
      return env * (pendulum + kick);
    },
  );
  const swayX = useTransform([time, swingEnvelope], ([t, env]: number[]) => {
    const s = t / 1000;
    return env * (5 * Math.sin(s * 1.45) + 1.5 * Math.sin(s * 0.65 + 1.1));
  });
  const crateFlex = useTransform(
    [time, swingEnvelope, scrollKick],
    ([t, env, kick]: number[]) => {
      const s = t / 1000;
      // Phase-lagged secondary pendulum around the hook attachment point
      return env * (1.25 * Math.sin(s * 1.45 - 0.65) - 0.35 * kick);
    },
  );
  const cableBobY = useTransform([time, swingEnvelope], ([t, env]: number[]) => {
    const s = t / 1000;
    return env * 2.5 * Math.sin(s * 2.9);
  });

  useMotionValueEvent(k, "change", (latestK) => {
    stageRef.current?.style.setProperty("--k", latestK.toFixed(4));
  });

  useMotionValueEvent(p, "change", (latestP) => {
    const nextHidden = latestP >= 0.24;
    if (nextHidden !== overlayHiddenRef.current) {
      overlayHiddenRef.current = nextHidden;
      setOverlayHidden(nextHidden);
    }
  });

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.defaultMuted = true;
      video.play().catch(() => {});
    }
    stageRef.current?.style.setProperty("--k", k.get().toFixed(4));
    const nextHidden = p.get() >= 0.24;
    if (nextHidden !== overlayHiddenRef.current) {
      overlayHiddenRef.current = nextHidden;
      setOverlayHidden(nextHidden);
    }
  }, [p, k]);

  return (
    <div className="sticky top-20 z-20 h-[calc(100vh-5rem)] pointer-events-none py-3 sm:py-4 lg:py-5">
      <Container className="h-full">
        <div ref={stageRef} className="relative h-full w-full overflow-hidden">
          {/* Overhead Gantry Rail + Anchored Trolley */}
          <m.div
            style={{ opacity: railOpacity }}
            className="pointer-events-none absolute inset-x-0 top-0 z-40"
            aria-hidden
          >
            <div className="mx-auto flex h-1.5 w-full items-center justify-center rounded-full bg-navy/10">
              <div className="h-1.5 w-24 rounded-full bg-navy sm:w-28" />
            </div>
            <div className="mx-auto flex h-3 w-12 items-center justify-center rounded-b-md bg-navy shadow-sm sm:h-3.5 sm:w-14 lg:h-4 lg:w-16">
              <span className="h-1 w-6 rounded-full bg-red" />
            </div>
          </m.div>

          {/* Hoist & Pendulum Assembly: applies subtle shrink sway then lifts crane + video with swing */}
          <m.div
            style={{ y: hoistY, x: swayX, rotate: swingRotate, transformOrigin: "50% 0%" }}
            className="relative h-full w-full"
          >
            {/* Descending Crane Hook centered over the shrunk video */}
            <m.div
              style={{ opacity: craneOpacity, y: craneDescendY }}
              className="pointer-events-none absolute left-1/2 top-2.5 z-30 flex h-[18%] -translate-x-1/2 flex-col items-center lg:top-3 lg:h-[20.5%]"
              aria-hidden
            >
              <div className="relative aspect-[638/437] h-full min-h-0">
                <Image
                  src="/images/crane.webp"
                  alt=""
                  width={638}
                  height={437}
                  loading="eager"
                  className="h-full w-full -translate-x-[13.5%] object-contain object-top drop-shadow-md"
                />
              </div>
            </m.div>

            {/* Centered Shrinking Hero Video Container (positioning separate from inner flex tilt) */}
            <div
              className={clsx(
                "animate-intro absolute left-1/2 z-20 -translate-x-1/2",
                "top-[calc(var(--k,0)*18%)] h-[calc(100%-var(--k,0)*48%)] w-[calc(100%-var(--k,0)*32%)]",
                "lg:top-[calc(var(--k,0)*21%)] lg:h-[calc(100%-var(--k,0)*50%)] lg:w-[calc(100%-var(--k,0)*56%)]",
                overlayHidden ? "pointer-events-none" : "pointer-events-auto",
              )}
            >
              {/* Top center lifting lug where the crane hook latches onto the shrunk frame */}
              <m.div
                style={{ opacity: badgeOpacity }}
                className="pointer-events-none absolute bottom-full left-1/2 z-10 h-2.5 w-10 -translate-x-1/2 rounded-t-md border-b-2 border-red bg-navy shadow-sm sm:h-3 sm:w-12"
                aria-hidden
              />
              <m.div
                style={{ rotate: crateFlex, y: cableBobY, transformOrigin: "50% 0%" }}
                className="relative h-full w-full overflow-hidden rounded-3xl bg-ink shadow-2xl ring-1 ring-ink/10"
              >
                <m.div className="absolute inset-0" style={{ scale: videoScale, y: videoDriftY }}>
                  <video
                    ref={videoRef}
                    src="/hero_video.MP4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    aria-label="UASHE-LIFT forklift lifting a pallet in a warehouse"
                    className="h-full w-full object-cover object-center"
                  />
                </m.div>

                <m.div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070e1a]/85 via-[#0b1729]/45 to-transparent"
                  style={{ opacity: scrimOpacity }}
                />

                {/* Compact badge shown when video reaches centered showcase state */}
                <m.div
                  style={{ opacity: badgeOpacity, y: badgeY }}
                  className="pointer-events-none absolute inset-x-2.5 bottom-2.5 flex items-center justify-between gap-2 rounded-2xl bg-[#070e1a]/65 px-3 py-1.5 text-[11px] text-[#f4f7fb] backdrop-blur-md sm:inset-x-4 sm:bottom-3.5 sm:px-3.5 sm:py-2 sm:text-xs"
                >
                  <span className="flex items-center gap-2 font-semibold">
                    <span className="size-2 rounded-full bg-[#5bb6ff]" aria-hidden />
                    UASHE-LIFT 30
                  </span>
                  <span className="hidden rounded-full bg-white/15 px-2 py-0.5 text-[10px] uppercase tracking-wider sm:inline-block">
                    In Operation
                  </span>
                </m.div>

                {/* Initial Full-Screen Hero Headline & CTA */}
                <m.div
                  style={{ opacity: heroTextOpacity, y: heroTextY }}
                  aria-hidden={overlayHidden}
                  inert={overlayHidden}
                  className={clsx(
                    "relative z-10 flex h-full flex-col justify-end p-5 text-[#f4f7fb] sm:p-8 lg:justify-center lg:p-10",
                    overlayHidden && "pointer-events-none",
                  )}
                >
                  <AnimatedHeading
                    as="h1"
                    onLoad
                    className="text-4xl font-bold leading-[1.02] drop-shadow-[0_2px_18px_rgba(5,12,24,0.55)] sm:text-6xl lg:text-[clamp(2.75rem,8.5vh,5.4rem)]"
                    lines={[
                      { text: "Powering" },
                      { text: "Industries." },
                      { text: "Lifting" },
                      { text: "Possibilities.", className: "text-[#5bb6ff]" },
                    ]}
                  />
                  <p className="mt-3 max-w-md animate-rise text-sm text-[#d8e6f6] sm:mt-4 sm:text-base" style={{ animationDelay: "0.42s" }}>
                    Reliable forklift solutions for every industrial challenge.
                  </p>
                  <div className="mt-4 animate-rise sm:mt-5" style={{ animationDelay: "0.54s" }}>
                    <Button href="/products" tone="red">Explore Products</Button>
                  </div>
                </m.div>
              </m.div>
            </div>
          </m.div>
        </div>
      </Container>
    </div>
  );
}

export function Hero({ progress }: { progress?: MotionValue<number> }) {
  if (progress) {
    return <HeroStage progress={progress} />;
  }
  return <StandaloneHero />;
}

function StandaloneHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80px", "end end"],
  });
  return (
    <section ref={sectionRef} className="relative h-[175vh]">
      <HeroStage progress={scrollYProgress} />
    </section>
  );
}
