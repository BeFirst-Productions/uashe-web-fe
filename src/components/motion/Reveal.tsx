"use client";
import * as m from "motion/react-m";
import { presets, type Preset } from "@/lib/motion";

type Props = { children: React.ReactNode; className?: string; preset?: Preset; delay?: number };
const viewport = { once: true, amount: 0.15 };

export function Reveal({ children, className, preset = "up", delay = 0 }: Props) {
  // The outer node is observed, so a fully clipped child can still enter view.
  return (
    <m.div className={className} initial="hidden" whileInView="show" viewport={viewport} transition={{ delayChildren: delay }}>
      <m.div className="h-full" variants={presets[preset]}>{children}</m.div>
    </m.div>
  );
}

export function Stagger({ children, className }: Pick<Props, "children" | "className">) {
  return (
    <m.div className={className} initial="hidden" whileInView="show" viewport={viewport} variants={{ show: { transition: { staggerChildren: 0.1 } } }}>
      {children}
    </m.div>
  );
}

export function StaggerItem({ children, className, preset = "up" }: Omit<Props, "delay">) {
  return <m.div className={className} variants={presets[preset]}>{children}</m.div>;
}
