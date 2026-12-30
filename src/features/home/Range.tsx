"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { AnimatePresence, cubicBezier, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { range } from "./data";

const ease = cubicBezier(0.22, 1, 0.36, 1);
const STEP_MS = 145;

type DeckCustom = { dir: number; fast: boolean };

const deckVariants = {
  enter: ({ dir }: DeckCustom) => ({
    y: dir >= 0 ? "104%" : "-104%",
    opacity: 1,
    scale: 1,
  }),
  center: ({ fast }: DeckCustom) => ({
    y: "0%",
    opacity: 1,
    scale: 1,
    transition: { duration: fast ? 0.36 : 0.56, ease },
  }),
  exit: ({ dir, fast }: DeckCustom) => ({
    y: dir >= 0 ? "-5%" : "5%",
    // Stay fully visible underneath while incoming cards overlap, then fade smoothly away.
    opacity: [1, 1, 0],
    scale: 0.94,
    transition: {
      duration: fast ? 0.44 : 0.6,
      times: [0, 0.58, 1],
      ease,
    },
  }),
};

function RangeCard({ item }: { item: (typeof range)[number] }) {
  const isPhoto = /\.(jpe?g)$/i.test(item.image);
  return (
    <article className="relative h-full overflow-hidden rounded-2xl bg-white text-white shadow-lg">
      <div className="relative h-full w-full">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width:1024px) 100vw, 620px"
          className={isPhoto ? "object-cover object-[50%_72%]" : "object-cover object-[50%_28%]"}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-navy/78 from-0% via-navy/38 via-32% to-transparent to-58%" />
      <div className="absolute inset-x-5 bottom-4 pr-14 drop-shadow-[0_1px_8px_rgba(7,18,44,0.85)]">
        <h3 className="text-2xl font-medium">{item.name}</h3>
        <p className="mb-3 max-w-sm text-xs text-white/95">{item.description}</p>
        <p className="border-t border-white/30 pt-1.5 text-[11px] text-white/90">{item.capacity}</p>
      </div>
      <Link
        href={item.href}
        aria-label={`Explore ${item.name}`}
        className="absolute bottom-6 right-5 grid size-10 place-items-center rounded-xl bg-white text-navy shadow-sm transition-transform hover:rotate-45"
      >
        <ArrowUpRight className="size-5" aria-hidden />
      </Link>
    </article>
  );
}

export function Range() {
  const [active, setActive] = useState(0);
  const [target, setTarget] = useState(0);
  const [dir, setDir] = useState(1);
  const [seq, setSeq] = useState(0);
  const [fast, setFast] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (active === target) return;
    if (reduce) {
      setActive(target);
      return;
    }
    const timer = window.setTimeout(() => {
      const stepDir = target > active ? 1 : -1;
      const next = active + stepDir;
      setDir(stepDir);
      setFast(next !== target);
      setSeq((s) => s + 1);
      setActive(next);
    }, STEP_MS);
    return () => window.clearTimeout(timer);
  }, [active, target, reduce]);

  const select = (i: number) => {
    if (i === target && i === active) return;
    setTarget(i);
    if (reduce) {
      setActive(i);
      return;
    }
    if (i === active) return;
    const stepDir = i > active ? 1 : -1;
    const next = active + stepDir;
    setDir(stepDir);
    setFast(next !== i);
    setSeq((s) => s + 1);
    setActive(next);
  };

  const first = range[active];
  const second = range[active + 1];

  return (
    <section className="py-12">
      <Container>
        <div className="grid gap-10 rounded-[2.5rem] bg-mist p-5 lg:grid-cols-2 lg:gap-24 lg:p-10">
          <div>
            <SectionLabel index="02">The Range</SectionLabel>
            <AnimatedHeading as="h2" className="mb-4 font-display text-4xl font-semibold lg:text-6xl" lines={[{ text: "Find Your", accent: "Lift." }]} />
            <p className="mb-6 max-w-md text-lg">United Al Saqer Heavy Equipment L.L.C. brings dependable lifting solutions to the industries that keep the region moving.</p>
            <Button href="/products">View All</Button>
            <ul className="mt-8">
              {range.map((p, i) => {
                const isSelected = i === target;
                const isPassing = i === active && active !== target;
                return (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => select(i)}
                      aria-pressed={isSelected}
                      className={clsx(
                        "flex w-full items-center justify-between border-b py-2.5 text-left transition-colors",
                        isSelected
                          ? "border-red text-blue"
                          : isPassing
                            ? "border-blue/40 text-blue/75"
                            : "border-ink/15 text-ink/50 hover:text-ink",
                      )}
                    >
                      <span>
                        <span className="block text-lg font-semibold">{p.name}</span>
                        <span className="text-xs">{p.capacity}</span>
                      </span>
                      <ChevronRight
                        className={clsx(
                          "size-5 transition-transform",
                          isSelected ? "translate-x-1 text-red" : isPassing ? "translate-x-0.5 text-blue/75" : "text-ink",
                        )}
                        aria-hidden
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Fixed 2-slot stage: cards overlap sequentially in flow; 5th item reserves slot 2 space */}
          <div className="relative h-[536px] overflow-hidden rounded-2xl sm:h-[624px]">
            {reduce ? (
              <div className="grid h-full grid-rows-2 gap-4">
                <RangeCard item={first} />
                {second ? <RangeCard item={second} /> : <div aria-hidden />}
              </div>
            ) : (
              <AnimatePresence initial={false} custom={{ dir, fast }}>
                <m.div
                  key={`${active}-${seq}`}
                  custom={{ dir, fast }}
                  variants={deckVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  style={{ zIndex: seq + 1 }}
                  className="absolute inset-0 grid grid-rows-2 gap-4 will-change-transform"
                >
                  <RangeCard item={first} />
                  {second ? <RangeCard item={second} /> : <div aria-hidden />}
                </m.div>
              </AnimatePresence>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
