"use client";
import { cubicBezier, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { filters } from "./data";

const ease = cubicBezier(0.22, 1, 0.36, 1);

const barVariants = {
  hidden: { opacity: 0, y: 24, clipPath: "inset(0% 8% 0% 8% round 1rem)" },
  show: {
    opacity: 1,
    y: 0,
    clipPath: "inset(0% 0% 0% 0% round 1rem)",
    transition: { duration: 0.75, ease },
  },
};

const dividerVariants = {
  hidden: { scaleY: 0, opacity: 0 },
  show: {
    scaleY: 1,
    opacity: 1,
    transition: { duration: 0.55, delay: 0.2, ease },
  },
};

const fieldVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.96 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, delay: 0.24 + i * 0.1, ease },
  }),
};

const ctaVariants = {
  hidden: { opacity: 0, x: 18, scale: 0.94 },
  show: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.55, delay: 0.54, ease },
  },
};

const titleLines = [{ text: "Find your" }, { text: "forklift" }];

export function Finder() {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <Section>
        <form action="/products" className="flex flex-col gap-6 rounded-2xl bg-mist p-6 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="font-display text-2xl font-bold uppercase leading-tight lg:border-r lg:border-ink/30 lg:pr-6 lg:text-center">
            Find your<br />forklift
          </h2>
          {filters.map((f) => (
            <label key={f.name} className="text-sm font-semibold">
              {f.label}
              <select name={f.name} defaultValue="" className="mt-2 block w-full rounded-md border border-blue/40 bg-white p-1.5 text-xs font-normal lg:w-52">
                <option value="">Select {f.label}</option>
                {f.options.map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
          ))}
          <Button type="submit">Show Models</Button>
        </form>
      </Section>
    );
  }

  return (
    <Section>
      <m.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
      >
        <m.form
          action="/products"
          variants={barVariants}
          className="flex flex-col gap-6 rounded-2xl bg-mist p-6 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="flex items-center lg:gap-6">
            <AnimatedHeading
              as="h2"
              delay={0.28}
              className="font-display text-2xl font-bold uppercase leading-tight lg:text-center"
              lines={titleLines}
            />
            <m.span
              variants={dividerVariants}
              style={{ transformOrigin: "50% 0%" }}
              className="hidden h-12 w-px bg-ink/30 lg:block"
              aria-hidden
            />
          </div>

          {filters.map((f, i) => (
            <m.label key={f.name} custom={i} variants={fieldVariants} className="text-sm font-semibold">
              {f.label}
              <select
                name={f.name}
                defaultValue=""
                className="mt-2 block w-full rounded-md border border-blue/40 bg-white p-1.5 text-xs font-normal transition-colors focus:border-blue focus:outline-none focus:ring-2 focus:ring-blue/20 lg:w-52"
              >
                <option value="">Select {f.label}</option>
                {f.options.map((o) => <option key={o}>{o}</option>)}
              </select>
            </m.label>
          ))}

          <m.div variants={ctaVariants}>
            <Button type="submit">Show Models</Button>
          </m.div>
        </m.form>
      </m.div>
    </Section>
  );
}
