"use client";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { AnimatePresence, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import * as m from "motion/react-m";

const SHOW_AFTER_PX = 360;

export function ScrollToTop() {
  const { scrollY, scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const shouldShow = latest > SHOW_AFTER_PX;
    setVisible((prev) => (prev === shouldShow ? prev : shouldShow));
  });

  useEffect(() => {
    setVisible(window.scrollY > SHOW_AFTER_PX);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <m.button
          key="scroll-to-top"
          type="button"
          onClick={handleClick}
          aria-label="Scroll to top"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.88 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="group fixed bottom-5 right-5 z-50 grid size-12 cursor-pointer place-items-center rounded-xl bg-navy text-white shadow-lg shadow-navy/30 ring-1 ring-white/10 transition-colors hover:bg-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue sm:bottom-6 sm:right-6"
        >
          <svg
            aria-hidden
            viewBox="0 0 48 48"
            fill="none"
            className="pointer-events-none absolute inset-0 size-full"
          >
            <rect
              x="1.5"
              y="1.5"
              width="45"
              height="45"
              rx="10.5"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="2.5"
            />
            <m.rect
              x="1.5"
              y="1.5"
              width="45"
              height="45"
              rx="10.5"
              stroke="#e31b23"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ pathLength: scrollYProgress }}
            />
          </svg>
          <ArrowUp
            aria-hidden
            className="relative size-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 motion-reduce:transition-none"
          />
        </m.button>
      )}
    </AnimatePresence>
  );
}
