"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";
import { industries, type IndustryItem } from "./data";

function useColumnCount() {
  const [cols, setCols] = useState(3);

  useEffect(() => {
    const lgQuery = window.matchMedia("(min-width: 1024px)");
    const smQuery = window.matchMedia("(min-width: 640px)");
    const update = () => setCols(lgQuery.matches ? 3 : smQuery.matches ? 2 : 1);
    update();
    lgQuery.addEventListener("change", update);
    smQuery.addEventListener("change", update);
    return () => {
      lgQuery.removeEventListener("change", update);
      smQuery.removeEventListener("change", update);
    };
  }, []);

  return cols;
}

function IndustryCard({ item, index }: { item: IndustryItem; index: number }) {
  const [open, setOpen] = useState(false);
  const timerRef = useRef<number | null>(null);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => clearTimer, []);

  const onPointerEnter = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch") return;
    clearTimer();
    timerRef.current = window.setTimeout(() => setOpen(true), 75);
  };

  const onPointerLeave = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch") return;
    clearTimer();
    timerRef.current = window.setTimeout(() => setOpen(false), 55);
  };

  return (
    <Reveal delay={Math.min(index * 0.05, 0.25)}>
      <article
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        className={clsx(
          "overflow-hidden rounded-2xl bg-mist transition-shadow duration-500 motion-reduce:transition-none",
          open && "shadow-lg shadow-navy/10 ring-1 ring-navy/10",
        )}
      >
        <button
          type="button"
          onClick={() => {
            clearTimer();
            setOpen((v) => !v);
          }}
          aria-expanded={open}
          className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
        >
          <span className="relative block aspect-[1.7] overflow-hidden rounded-t-2xl">
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 450px"
              className={clsx(
                "object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                open ? "scale-[1.03]" : "scale-100",
              )}
            />
          </span>

          <span className="flex items-center justify-between gap-3 px-4 pt-3.5 pb-3">
            <span className="block min-w-0">
              <span role="heading" aria-level={3} className="block text-xl font-semibold text-navy">
                {item.title}
              </span>
              <span className="mt-0.5 block text-xs font-medium text-ink">{item.text}</span>
            </span>
            <span className="shrink-0 whitespace-nowrap border-l-2 border-red py-1.5 pl-3 text-xl font-semibold text-blue">
              {item.capacity}
            </span>
          </span>

          {/* Expands vertically within this column only; asymmetric delays keep text reveal smooth */}
          <span
            style={{ transitionDelay: open ? "0ms" : "90ms" }}
            className={clsx(
              "grid transition-[grid-template-rows] duration-[460ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
              open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
            )}
          >
            <span className="block min-h-0 overflow-hidden">
              <span
                style={{ transitionDelay: open ? "150ms" : "0ms" }}
                className={clsx(
                  "block space-y-2 border-t border-ink/10 px-4 pt-3 pb-4 text-xs leading-relaxed text-ink/80 transition-[opacity,transform] motion-reduce:transition-none",
                  open
                    ? "translate-y-0 opacity-100 duration-300 ease-out"
                    : "translate-y-1.5 opacity-0 duration-150 ease-in",
                )}
              >
                {item.details.map((paragraph, pIdx) => (
                  <span key={pIdx} className="block">
                    {paragraph}
                  </span>
                ))}
                <span className="block pt-0.5 font-semibold text-navy">{item.recommended}</span>
              </span>
            </span>
          </span>
        </button>
      </article>
    </Reveal>
  );
}

export function IndustryGrid() {
  const cols = useColumnCount();
  const columns = Array.from({ length: cols }, (_, c) =>
    industries.map((item, i) => ({ item, i })).filter(({ i }) => i % cols === c),
  );

  return (
    <Section>
      <Reveal>
        <span className="mb-3 block h-1 w-16 bg-red" aria-hidden />
        <AnimatedHeading
          as="h2"
          className="font-display text-3xl font-semibold text-navy lg:text-5xl"
          lines={[{ text: "Solutions Across Every Industry." }]}
        />
        <p className="mt-2">Our forklift range supports a wide variety of industries and material handling applications.</p>
      </Reveal>

      <div
        className={clsx(
          "mt-10 grid items-start gap-x-5 gap-y-9",
          cols === 3 ? "grid-cols-3" : cols === 2 ? "grid-cols-2" : "grid-cols-1",
        )}
      >
        {columns.map((colItems, colIdx) => (
          <div key={colIdx} className="flex flex-col gap-y-9">
            {colItems.map(({ item, i }) => (
              <IndustryCard key={item.slug} item={item} index={i} />
            ))}
          </div>
        ))}
      </div>
    </Section>
  );
}
