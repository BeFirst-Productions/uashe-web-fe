"use client";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion, useScroll } from "motion/react";
import { About } from "./About";
import { HeroStage, StaticHero } from "./Hero";

function AnimatedHeroStory() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({
    target: trackRef,
    offset: ["start 80px", "end end"],
  });

  return (
    <div className="relative">
      <div ref={trackRef} className="relative h-[185vh]">
        <HeroStage progress={p} />
      </div>
      <div className="relative z-10 -mt-[85vh]">
        <About progress={p} />
      </div>
    </div>
  );
}

/**
 * Coordinates the Hero video shrink, overhead crane hoist & pendulum swing,
 * and simultaneous reveal of `01 / The UASHE Standard` (`About`).
 */
export function HeroStory() {
  const reduce = useReducedMotion();
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(Boolean(reduce));
  }, [reduce]);

  if (reduced) {
    return (
      <>
        <StaticHero />
        <About />
      </>
    );
  }

  return <AnimatedHeroStory />;
}
