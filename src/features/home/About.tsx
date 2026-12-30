"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  cubicBezier,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import * as m from "motion/react-m";
import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AboutMast } from "./AboutForklift";

const easeOut = cubicBezier(0.22, 1, 0.36, 1);
const easeLift = cubicBezier(0.4, 0, 0.25, 1);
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

function AboutCopyContent() {
  return (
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
}

function SyncedAbout({ progress, reduce }: { progress: MotionValue<number>; reduce: boolean | null }) {
  const sectionWrapperRef = useRef<HTMLDivElement>(null);
  const liftBoxRef = useRef<HTMLDivElement>(null);
  const [headingActive, setHeadingActive] = useState(false);
  const [badgeActive, setBadgeActive] = useState(false);

  const { scrollYProgress: rawStage2 } = useScroll({
    target: sectionWrapperRef,
    offset: ["start 30vh", "end end"],
  });
  const s2 = useSpring(rawStage2, { stiffness: 78, damping: 20, mass: 0.9 });

  useMotionValueEvent(progress, "change", (latest) => {
    if (latest >= 0.42 && !badgeActive) setBadgeActive(true);
    if (latest >= 0.44 && !headingActive) setHeadingActive(true);
  });

  useMotionValueEvent(rawStage2, "change", (latest) => {
    if (latest >= 0.01 && !headingActive) setHeadingActive(true);
    if (latest >= 0.01 && !badgeActive) setBadgeActive(true);
  });

  useEffect(() => {
    if (progress.get() >= 0.42 || rawStage2.get() >= 0.01) setBadgeActive(true);
    if (progress.get() >= 0.44 || rawStage2.get() >= 0.01) setHeadingActive(true);
  }, [progress, rawStage2]);

  // Entrance handoff as overhead crane pulls Hero out [progress: 0.30 -> 0.85]
  // Left label & warehouse image appear first cleanly, followed by grounded mast and copy.
  const sectionOpacity = useTransform(progress, [0.28, 0.44], [0, 1]);
  const labelOpacity = useTransform(progress, [0.3, 0.5], [0, 1]);
  const labelY = useTransform(progress, [0.3, 0.58], [22, 0], { ease: easeOut });
  const photoOpacity = useTransform(progress, [0.3, 0.52], [0, 1]);
  const photoClip = useTransform(
    progress,
    [0.3, 0.68],
    ["inset(85% 0% 0% 0% round 0.75rem)", "inset(0% 0% 0% 0% round 0.75rem)"],
    { ease: easeOut },
  );
  const photoY = useTransform(progress, [0.3, 0.68], [28, 0], { ease: easeOut });
  const headingOpacity = useTransform(progress, [0.36, 0.64], [0, 1]);

  const mastOpacity = useTransform(progress, [0.38, 0.66], [0, 1]);
  const mastEntryY = useTransform(progress, [0.38, 0.84], [-28, 0], { ease: easeOut });

  // Synchronized hydraulic lift [0 -> 0.72]:
  // Balanced easing keeps mast forks, heading, copy, and "View More" button finishing together cleanly.
  const carriageY = useTransform(s2, [0, 0.72], ["50%", "0%"], { ease: easeLift });
  const liftRemaining = useTransform(s2, [0, 0.72], [1, 0], { ease: easeLift });
  const contentOpacity = useTransform(s2, [0, 0.4], [0.6, 1]);

  useMotionValueEvent(liftRemaining, "change", (v) => {
    liftBoxRef.current?.style.setProperty("--lift", v.toFixed(4));
  });
  useEffect(() => {
    liftBoxRef.current?.style.setProperty("--lift", liftRemaining.get().toFixed(4));
  }, [liftRemaining]);

  const copyY = useTransform(s2, [0, 0.72], [76, 0], { ease: easeLift });
  const copyOpacity = useTransform(s2, [0, 0.42], [0.5, 1]);

  const watermarkOpacity = useTransform(s2, [0.2, 0.68], [0, 0.85]);
  const watermarkY = useTransform(s2, [0.2, 0.68], [20, 0], { ease: easeLift });

  return (
    <div ref={sectionWrapperRef} className="lg:h-[155vh]">
      <div className="lg:sticky lg:top-20 lg:flex lg:min-h-[calc(100vh-5rem)] lg:items-center">
        <m.div style={{ opacity: sectionOpacity }} className="w-full">
          <section className="relative overflow-x-clip py-12 lg:py-10">
            {/* Desktop right-end forklift mast flush to the viewport right edge with zero right gap */}
            <AboutMast
              carriageY={carriageY}
              mastOpacity={mastOpacity}
              mastY={mastEntryY}
              className="pointer-events-none absolute right-0 top-4 z-20 hidden w-[250px] translate-x-[15.5%] lg:block xl:w-[305px] min-[1400px]:w-[340px]"
            />

            <Container className="relative">
              <m.div
                style={{ opacity: watermarkOpacity, y: watermarkY }}
                aria-hidden
                className="pointer-events-none absolute -bottom-12 right-6 hidden mix-blend-multiply lg:block"
              >
                <Image src="/images/watermark.webp" alt="" width={420} height={295} />
              </m.div>

              <div className="relative grid gap-x-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                <m.div style={{ opacity: labelOpacity, y: labelY }}>
                  <SectionLabel index="01">The UASHE Standard</SectionLabel>
                </m.div>

                <m.div style={{ opacity: headingOpacity }} className="flex items-start justify-between gap-3 lg:block">
                  <div
                    ref={liftBoxRef}
                    style={{
                      transform: "translate3d(0, calc(var(--lift, 1) * var(--lift-dist, 34px)), 0)",
                    }}
                    className="min-w-0 flex-1 will-change-transform [--lift-dist:28px] lg:[--lift-dist:76px]"
                  >
                    <m.div style={{ opacity: contentOpacity }}>
                      <AnimatedHeading
                        as="h2"
                        active={headingActive}
                        delay={0.08}
                        className="mb-6 font-display text-3xl font-semibold leading-tight sm:text-5xl lg:mb-10 lg:pr-44 lg:text-[2.15rem] xl:pr-56 xl:text-[2.85rem] min-[1400px]:pr-64 min-[1400px]:text-[3.25rem]"
                        lines={[{ text: "Your Trusted Partner" }, { text: "In", accent: "Material Handling." }]}
                      />
                    </m.div>
                  </div>

                  {/* Compact synchronized mast for mobile & tablet viewports */}
                  <AboutMast
                    carriageY={carriageY}
                    mastOpacity={mastOpacity}
                    className="pointer-events-none -mr-4 w-24 shrink-0 translate-x-[14%] sm:w-32 lg:hidden"
                  />
                </m.div>

                <div className="relative pt-6 lg:pt-9">
                  <VariantsBadge active={badgeActive} reduce={reduce} />
                  <m.div
                    style={{ opacity: photoOpacity, clipPath: photoClip, y: photoY }}
                    className="ml-4 overflow-hidden rounded-xl will-change-[clip-path,transform,opacity]"
                  >
                    <Image
                      src="/images/about.webp"
                      alt="Operator driving a loaded forklift in a warehouse"
                      width={1505}
                      height={1045}
                      sizes="(max-width:1024px) 100vw, 560px"
                      loading="eager"
                      className="aspect-[6/5] w-full object-cover"
                    />
                  </m.div>
                </div>

                <m.div
                  style={{ opacity: copyOpacity, y: copyY }}
                  className="mt-8 max-w-xl lg:mt-12 lg:pr-44 xl:pr-56 min-[1400px]:pr-64"
                >
                  <AboutCopyContent />
                </m.div>
              </div>
            </Container>
          </section>
        </m.div>
      </div>
    </div>
  );
}

export function About({ progress }: { progress?: MotionValue<number> }) {
  const reduce = useReducedMotion();
  if (progress) {
    return <SyncedAbout progress={progress} reduce={reduce} />;
  }
  return (
    <section className="relative overflow-x-clip py-12 lg:py-16">
      <AboutMast
        carriageY="0%"
        className="pointer-events-none absolute right-0 top-10 z-20 hidden w-[250px] translate-x-[15.5%] lg:block xl:w-[305px] min-[1400px]:w-[340px]"
      />
      <Container className="relative">
        <Image
          src="/images/watermark.webp"
          alt=""
          width={420}
          height={295}
          className="pointer-events-none absolute -bottom-12 right-6 hidden mix-blend-multiply lg:block"
        />
        <div className="relative grid gap-x-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <SectionLabel index="01">The UASHE Standard</SectionLabel>
          <Reveal>
            <AnimatedHeading
              as="h2"
              className="mb-10 font-display text-4xl font-semibold leading-tight lg:pr-44 lg:text-[2.15rem] xl:pr-56 xl:text-[2.85rem] min-[1400px]:pr-64 min-[1400px]:text-[3.25rem]"
              lines={[{ text: "Your Trusted Partner" }, { text: "In", accent: "Material Handling." }]}
            />
          </Reveal>
          <Reveal preset="clip" className="relative pt-9">
            <VariantsBadge reduce={reduce} />
            <Image
              src="/images/about.webp"
              alt="Operator driving a loaded forklift in a warehouse"
              width={1505}
              height={1045}
              sizes="(max-width:1024px) 100vw, 560px"
              className="ml-4 aspect-[6/5] w-[calc(100%-1rem)] rounded-xl object-cover"
            />
          </Reveal>
          <Reveal preset="right" delay={0.15} className="mt-8 max-w-xl lg:mt-12 lg:pr-44 xl:pr-56 min-[1400px]:pr-64">
            <AboutCopyContent />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
