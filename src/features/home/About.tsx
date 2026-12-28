"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  cubicBezier,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionStyle,
  type MotionValue,
} from "motion/react";
import * as m from "motion/react-m";
import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";

const easeOut = cubicBezier(0.22, 1, 0.36, 1);
const easeSmooth = cubicBezier(0.33, 1, 0.68, 1);
const easeReel = [0.16, 1, 0.3, 1] as const;
const digits = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

function VariantsBadge({ active, reduce }: { active?: boolean; reduce: boolean | null }) {
  const badgeRef = useRef<HTMLDivElement>(null);
  const inView = useInView(badgeRef, { once: true, amount: 0.3 });
  const isShown = active !== undefined ? active : inView;

  if (reduce) {
    return (
      <div className="absolute left-0 top-0 z-10 rounded-xl bg-blue px-6 py-3 text-center text-white shadow-lg shadow-blue/25">
        <strong className="block text-5xl">9</strong>Variants
      </div>
    );
  }

  return (
    <m.div
      ref={badgeRef}
      initial={{ opacity: 0, y: 18, scale: 0.85 }}
      animate={isShown ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 18, scale: 0.85 }}
      transition={{ type: "spring", stiffness: 250, damping: 20 }}
      className="absolute left-0 top-0 z-10"
    >
      <m.div
        animate={isShown ? { y: [0, -4, 0] } : undefined}
        transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
        className="rounded-xl bg-blue px-6 py-3 text-center text-white shadow-lg shadow-blue/25"
      >
        <strong className="relative mx-auto block h-[1.1em] overflow-hidden text-5xl font-bold leading-[1.1] tabular-nums">
          <span className="sr-only">9</span>
          <m.span
            aria-hidden
            initial={{ y: "0%" }}
            animate={isShown ? { y: "-90%" } : { y: "0%" }}
            transition={{ duration: 1.05, delay: 0.12, ease: easeReel }}
            className="flex flex-col"
          >
            {digits.map((d) => (
              <span key={d} className="block h-[1.1em] leading-[1.1]">
                {d}
              </span>
            ))}
          </m.span>
        </strong>
        <m.span
          initial={{ opacity: 0, y: 6 }}
          animate={isShown ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
          transition={{ duration: 0.45, delay: 0.25, ease: easeOut }}
          className="block"
        >
          Variants
        </m.span>
      </m.div>
    </m.div>
  );
}

function AboutCrane({
  craneStyle,
  reduce,
}: {
  craneStyle?: MotionStyle;
  reduce: boolean | null;
}) {
  return (
    <div
      className="pointer-events-none absolute -top-16 bottom-[230px] right-0 hidden w-[240px] overflow-hidden lg:block"
      aria-hidden
    >
      {/* Ceiling-anchored pendulum pivot: cables stay attached at top while swinging automatically */}
      <m.div
        animate={reduce ? undefined : { rotate: [-2.4, 2.4, -2.4] }}
        transition={reduce ? undefined : { duration: 4.4, ease: "easeInOut", repeat: Infinity }}
        style={{ transformOrigin: "50% 0%" }}
        className="relative mx-auto h-full w-[220px]"
      >
        <m.div style={craneStyle} className="relative w-full">
          {/* Seamless vertical cable extension sliced from top of crane.webp for deep descent */}
          <div className="pointer-events-none absolute bottom-[calc(100%-2px)] left-0 h-[360px] w-full overflow-hidden">
            <img
              src="/images/crane.webp"
              alt=""
              width={638}
              height={437}
              className="h-[2200px] w-[360px] max-w-none -translate-x-[118px] object-fill"
            />
          </div>
          <Image
            src="/images/crane.webp"
            alt=""
            width={638}
            height={437}
            loading="eager"
            className="-mt-1 w-[360px] max-w-none -translate-x-[118px]"
          />
        </m.div>
      </m.div>
    </div>
  );
}

function AboutBody({
  labelStyle,
  headingStyle,
  mediaStyle,
  copyStyle,
  craneStyle,
  synced,
  reduce,
  headingActive,
  badgeActive,
  watermarkRef,
}: {
  labelStyle?: MotionStyle;
  headingStyle?: MotionStyle;
  mediaStyle?: MotionStyle;
  copyStyle?: MotionStyle;
  craneStyle?: MotionStyle;
  synced: boolean;
  reduce: boolean | null;
  headingActive?: boolean;
  badgeActive?: boolean;
  watermarkRef?: React.RefObject<HTMLImageElement | null>;
}) {
  return (
    <>
      <AboutCrane craneStyle={craneStyle} reduce={reduce} />
      <Image
        ref={watermarkRef}
        src="/images/watermark.webp"
        alt=""
        width={420}
        height={295}
        className="pointer-events-none absolute -bottom-12 right-6 hidden mix-blend-multiply lg:block"
      />
      <div className="relative grid gap-x-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        {synced ? (
          <m.div style={labelStyle}>
            <SectionLabel index="01">The UASHE Standard</SectionLabel>
          </m.div>
        ) : (
          <SectionLabel index="01">The UASHE Standard</SectionLabel>
        )}

        {synced ? (
          <m.div style={headingStyle}>
            <AnimatedHeading
              as="h2"
              active={headingActive}
              delay={0.14}
              className="mb-10 font-display text-4xl font-semibold leading-tight lg:pr-32 lg:text-5xl xl:pr-44 xl:text-6xl"
              lines={[{ text: "Your Trusted Partner" }, { text: "In", accent: "Material Handling." }]}
            />
          </m.div>
        ) : (
          <Reveal>
            <AnimatedHeading
              as="h2"
              className="mb-10 font-display text-4xl font-semibold leading-tight lg:pr-32 lg:text-5xl xl:pr-44 xl:text-6xl"
              lines={[{ text: "Your Trusted Partner" }, { text: "In", accent: "Material Handling." }]}
            />
          </Reveal>
        )}

        {(() => {
          const media = (
            <>
              <VariantsBadge active={synced ? badgeActive : undefined} reduce={reduce} />
              <Image
                src="/images/about.webp"
                alt="Operator driving a loaded forklift in a warehouse"
                width={1505}
                height={1045}
                sizes="(max-width:1024px) 100vw, 560px"
                loading={synced ? "eager" : undefined}
                className="ml-4 aspect-[6/5] w-[calc(100%-1rem)] rounded-xl object-cover"
              />
            </>
          );
          return synced ? (
            <m.div style={mediaStyle} className="relative pt-9">
              {media}
            </m.div>
          ) : (
            <Reveal preset="clip" className="relative pt-9">
              {media}
            </Reveal>
          );
        })()}

        {(() => {
          const copy = (
            <>
              <p className="mb-4 text-xl font-medium">
                United Al Saqer Heavy Equipment L.L.C. brings dependable lifting solutions to the industries that keep the region moving.
              </p>
              <p className="mb-6 text-sm leading-relaxed text-ink/70">
                We understand that every lifting operation demands reliability, performance, and the right equipment. Whether you are handling materials in a warehouse, moving heavy cargo in a port, or operating across demanding industrial environments, UASHE-LIFT offers forklift solutions matched to your requirements. With a commitment to quality products and customer-focused service, we help businesses improve material handling efficiency and keep their operations moving.
              </p>
              <Button href="/why-uashe">View More</Button>
            </>
          );
          return synced ? (
            <m.div style={copyStyle} className="mt-8 max-w-xl lg:mt-12 lg:pr-32 xl:pr-20">
              {copy}
            </m.div>
          ) : (
            <Reveal preset="right" delay={0.15} className="mt-8 max-w-xl lg:mt-12 lg:pr-32 xl:pr-20">
              {copy}
            </Reveal>
          );
        })()}
      </div>
    </>
  );
}

function SyncedAbout({ progress, reduce }: { progress: MotionValue<number>; reduce: boolean | null }) {
  const sectionWrapperRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLImageElement>(null);
  const extraDrop = useMotionValue(210);
  const [headingActive, setHeadingActive] = useState(false);
  const [badgeActive, setBadgeActive] = useState(false);

  useMotionValueEvent(progress, "change", (latest) => {
    if (latest >= 0.48 && !headingActive) setHeadingActive(true);
    if (latest >= 0.48 && !badgeActive) setBadgeActive(true);
  });

  useEffect(() => {
    const cur = progress.get();
    if (cur >= 0.48) {
      setHeadingActive(true);
      setBadgeActive(true);
    }
  }, [progress]);

  const sectionOpacity = useTransform(progress, [0.3, 0.46], [0, 1]);
  const labelOpacity = useTransform(progress, [0.32, 0.54], [0, 1]);
  const labelY = useTransform(progress, [0.32, 0.64], [24, 0], { ease: easeOut });
  const headingOpacity = useTransform(progress, [0.34, 0.6], [0, 1]);
  const headingY = useTransform(progress, [0.34, 0.68], [32, 0], { ease: easeOut });
  const mediaOpacity = useTransform(progress, [0.38, 0.66], [0, 1]);
  const mediaY = useTransform(progress, [0.38, 0.78], [48, 0], { ease: easeOut });
  const mediaScale = useTransform(progress, [0.38, 0.78], [0.94, 1], { ease: easeOut });
  const copyOpacity = useTransform(progress, [0.42, 0.74], [0, 1]);
  const copyX = useTransform(progress, [0.42, 0.82], [36, 0], { ease: easeOut });

  // Stage 1: Crane lowers gently from top right as Hero exits [0.48 -> 0.98].
  const craneOpacity = useTransform(progress, [0.48, 0.68], [0, 1]);
  const craneStage1Y = useTransform(progress, [0.48, 0.98], [-260, 0], { ease: easeSmooth });

  // Stage 2: Wider 52vh scroll window with smoothstep easing so descent glides smoothly with scroll.
  const { scrollYProgress: stage2Progress } = useScroll({
    target: sectionWrapperRef,
    offset: ["start 22vh", "start -30vh"],
  });

  const rawCraneY = useTransform(
    [craneStage1Y, stage2Progress, extraDrop],
    ([y1, s2, drop]: number[]) => {
      const smooth = s2 * s2 * (3 - 2 * s2);
      return y1 + smooth * drop;
    },
  );
  const craneY = useSpring(rawCraneY, { stiffness: 75, damping: 20, mass: 1 });

  useEffect(() => {
    const updateDrop = () => {
      const wm = watermarkRef.current;
      if (!wm) return;
      // Crane hook rests ~183px below container top at stage 1 (y=0); land ~14px above watermark top.
      extraDrop.set(Math.max(85, wm.offsetTop - 197));
    };
    updateDrop();
    const ro = new ResizeObserver(updateDrop);
    if (sectionWrapperRef.current) ro.observe(sectionWrapperRef.current);
    window.addEventListener("resize", updateDrop);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateDrop);
    };
  }, [extraDrop]);

  return (
    <div ref={sectionWrapperRef}>
      <m.div style={{ opacity: sectionOpacity }}>
        <Section className="overflow-x-clip" containerClassName="relative">
          <AboutBody
            synced
            reduce={reduce}
            headingActive={headingActive}
            badgeActive={badgeActive}
            watermarkRef={watermarkRef}
            labelStyle={{ opacity: labelOpacity, y: labelY }}
            headingStyle={{ opacity: headingOpacity, y: headingY }}
            mediaStyle={{ opacity: mediaOpacity, y: mediaY, scale: mediaScale }}
            copyStyle={{ opacity: copyOpacity, x: copyX }}
            craneStyle={{ opacity: craneOpacity, y: craneY }}
          />
        </Section>
      </m.div>
    </div>
  );
}

export function About({ progress }: { progress?: MotionValue<number> }) {
  const reduce = useReducedMotion();
  if (progress) {
    return <SyncedAbout progress={progress} reduce={reduce} />;
  }
  return (
    <Section className="overflow-x-clip" containerClassName="relative">
      <AboutBody synced={false} reduce={reduce} />
    </Section>
  );
}
