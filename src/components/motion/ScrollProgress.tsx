"use client";
import { useScroll } from "motion/react";
import * as m from "motion/react-m";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return <m.div aria-hidden className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-red" style={{ scaleX: scrollYProgress }} />;
}
