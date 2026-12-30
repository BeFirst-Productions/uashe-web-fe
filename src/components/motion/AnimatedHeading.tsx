"use client";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

type Line = { text: string; accent?: string; className?: string };

type Props = {
  /** accent: trailing words on the same line, in blue */
  lines: Line[];
  as?: "h1" | "h2" | "h3";
  className?: string;
  /** Uses CSS 3D perspective masked reveal immediately on mount for Hero titles */
  onLoad?: boolean;
  /** Optional external trigger (for scroll-synced containers like About) */
  active?: boolean;
  /** Delay before decode starts after entering view, in seconds */
  delay?: number;
};

const GLYPHS_UPPER = "ABCDEFGHJKMNOPQRSTUVWXYZ23456789";
const GLYPHS_LOWER = "abcdefghknopqrstuvxyz23456789";
const GLYPHS_NARROW = "iltrfj1/|!:";
const GLYPHS_WIDE = "WMmwNH";

const NARROW_RE = /[iljtfJrI1|/:.,'’!-]/;
const WIDE_RE = /[WMmw]/;
const UPPER_RE = /[A-Z]/;
const LOWER_RE = /[a-z0-9]/;
const ARABIC_RE = /[\u0600-\u06FF]/;

function pickGlyph(ch: string, seed: number): string {
  if (ch === " " || !/[A-Za-z0-9]/.test(ch)) return ch;
  let pool = GLYPHS_LOWER;
  if (NARROW_RE.test(ch)) pool = GLYPHS_NARROW;
  else if (WIDE_RE.test(ch)) pool = GLYPHS_WIDE;
  else if (UPPER_RE.test(ch)) pool = GLYPHS_UPPER;
  else if (LOWER_RE.test(ch)) pool = GLYPHS_LOWER;
  return pool[Math.abs(seed) % pool.length];
}

const WAVE_CHARS = 4;
const SCRAMBLE_TICK_MS = 44;
const LINE_STAGGER_MS = 180;
const BASE_LINE_MS = 950;
const DEFAULT_DELAY_S = 0.2;

/**
 * Heading animation component:
 * - Hero headings (`onLoad`): 3D perspective masked rise + focus sharpen per word on initial paint.
 * - Section headings: zero-rerender DOM text scramble (decode) reveal triggered once clearly in view,
 *   with a slight delay so the animation plays smoothly while the section is visible.
 */
export function AnimatedHeading({
  lines,
  as = "h2",
  className,
  onLoad,
  active,
  delay,
}: Props) {
  const Tag = as;
  const headingRef = useRef<HTMLHeadingElement>(null);
  const charRefs = useRef<(HTMLSpanElement | null)[][]>([]);
  const reduce = useReducedMotion();

  // Require >=55% visibility and 10% inset past bottom viewport edge so animation never finishes off-screen
  const inView = useInView(headingRef, {
    once: true,
    amount: 0.55,
    margin: "0px 0px -10% 0px",
  });

  const linesKey = lines.map((l) => `${l.text}\0${l.accent ?? ""}\0${l.className ?? ""}`).join("\n");

  const parsedLines = useMemo(
    () =>
      lines.map((line) => {
        const combined = `${line.text} ${line.accent ?? ""}`.trim();
        const words = combined.split(" ");
        const baseWordCount = line.text.trim().split(" ").length;
        return { line, combined, words, baseWordCount };
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [linesKey],
  );

  const hasArabic = useMemo(
    () => parsedLines.some((p) => ARABIC_RE.test(p.combined)),
    [parsedLines],
  );

  const fullLabel = useMemo(
    () => parsedLines.map((p) => p.combined).join(" "),
    [parsedLines],
  );

  const shouldDecode = !onLoad && (active !== undefined ? active : inView);
  const [visible, setVisible] = useState(Boolean(onLoad));
  const startedRef = useRef(false);
  const doneRef = useRef(false);

  const startDelayMs = (delay ?? DEFAULT_DELAY_S) * 1000;

  useEffect(() => {
    if (onLoad) return;

    const restoreAll = () => {
      parsedLines.forEach((p, lineIdx) => {
        const lineNodes = charRefs.current[lineIdx];
        if (!lineNodes) return;
        let idx = 0;
        for (const word of p.words) {
          for (const ch of Array.from(word)) {
            const el = lineNodes[idx];
            if (el) {
              el.textContent = ch;
              el.style.opacity = "1";
              el.dataset.s = "1";
            }
            idx += 1;
          }
          idx += 1;
        }
      });
    };

    if (reduce || hasArabic) {
      doneRef.current = true;
      restoreAll();
      setVisible(true);
      return;
    }

    if (!shouldDecode || startedRef.current || doneRef.current) return;
    startedRef.current = true;

    // Mask all character spans cleanly before revealing container opacity
    parsedLines.forEach((_, lineIdx) => {
      const lineNodes = charRefs.current[lineIdx];
      if (!lineNodes) return;
      for (const el of lineNodes) {
        if (el) {
          el.style.opacity = "0";
          el.dataset.s = "";
        }
      }
    });
    setVisible(true);

    let rafId = 0;
    let lastTick = -SCRAMBLE_TICK_MS;
    const startTime = performance.now();
    const decodeDuration = (parsedLines.length - 1) * LINE_STAGGER_MS + BASE_LINE_MS;

    const frame = (now: number) => {
      const elapsed = now - startTime;
      if (elapsed < startDelayMs) {
        rafId = window.requestAnimationFrame(frame);
        return;
      }

      const decodeTime = elapsed - startDelayMs;
      if (decodeTime >= decodeDuration) {
        doneRef.current = true;
        restoreAll();
        return;
      }

      if (decodeTime - lastTick >= SCRAMBLE_TICK_MS) {
        lastTick = decodeTime;
        const tick = Math.floor(decodeTime / SCRAMBLE_TICK_MS);

        parsedLines.forEach((p, lineIdx) => {
          const lineNodes = charRefs.current[lineIdx];
          if (!lineNodes) return;

          const lineTime = decodeTime - lineIdx * LINE_STAGGER_MS;
          if (lineTime <= 0) return;

          const rawP = Math.min(1, lineTime / BASE_LINE_MS);
          const easedP = 1 - Math.pow(1 - rawP, 2.2);
          const lockedCount = Math.floor(easedP * p.combined.length);

          let idx = 0;
          for (const word of p.words) {
            for (const ch of Array.from(word)) {
              const el = lineNodes[idx];
              if (el) {
                if (idx < lockedCount) {
                  if (el.dataset.s !== "1") {
                    el.textContent = ch;
                    el.style.opacity = "1";
                    el.dataset.s = "1";
                  }
                } else if (idx < lockedCount + WAVE_CHARS) {
                  el.textContent = pickGlyph(ch, tick * 17 + idx * 31 + lineIdx * 7);
                  el.style.opacity = "0.72";
                  el.dataset.s = "0";
                }
              }
              idx += 1;
            }
            idx += 1;
          }
        });
      }

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);
    return () => {
      window.cancelAnimationFrame(rafId);
      if (!doneRef.current) startedRef.current = false;
    };
  }, [onLoad, shouldDecode, reduce, hasArabic, parsedLines, startDelayMs]);

  // Hero headings: immediate CSS 3D perspective + blur-sharpen masked reveal without scramble
  if (onLoad) {
    let wordCounter = 0;
    return (
      <Tag aria-label={fullLabel} className={className}>
        {parsedLines.map(({ line, words, baseWordCount }, lineIdx) => (
          <span key={`${line.text}-${lineIdx}`} className={`block ${line.className ?? ""}`} aria-hidden>
            {words.map((word, wordIdx) => {
              const isAccent = Boolean(line.accent) && wordIdx >= baseWordCount;
              const wordDelay = ((delay ?? 0) + 0.08 + wordCounter++ * 0.085).toFixed(3);
              return (
                <Fragment key={wordIdx}>
                  <span
                    className={`-mb-[0.16em] inline-block overflow-hidden pb-[0.16em] align-bottom [perspective:800px] ${
                      isAccent ? "text-blue" : ""
                    }`}
                  >
                    <span
                      className="inline-block animate-hero-word will-change-transform"
                      style={{ animationDelay: `${wordDelay}s` }}
                    >
                      {word}
                    </span>
                  </span>{" "}
                </Fragment>
              );
            })}
          </span>
        ))}
      </Tag>
    );
  }

  const showStaticWords = Boolean(reduce || hasArabic);

  return (
    <Tag
      ref={headingRef}
      aria-label={fullLabel}
      className={className}
      style={
        showStaticWords || visible
          ? {
              opacity: 1,
              transform: "translate3d(0, 0, 0)",
              transition: showStaticWords
                ? undefined
                : "opacity 0.45s cubic-bezier(0.22,1,0.36,1), transform 0.55s cubic-bezier(0.22,1,0.36,1)",
            }
          : { opacity: 0, transform: "translate3d(0, 12px, 0)" }
      }
    >
      {parsedLines.map(({ line, words, baseWordCount }, lineIdx) => {
        if (!charRefs.current[lineIdx]) charRefs.current[lineIdx] = [];
        let charCursor = 0;

        return (
          <span key={`${line.text}-${lineIdx}`} className={`block ${line.className ?? ""}`} aria-hidden>
            {words.map((word, wordIdx) => {
              const wordStart = charCursor;
              charCursor += word.length + 1;
              const isAccent = Boolean(line.accent) && wordIdx >= baseWordCount;

              if (showStaticWords) {
                return (
                  <Fragment key={wordIdx}>
                    <span className={isAccent ? "text-blue" : undefined}>{word}</span>{" "}
                  </Fragment>
                );
              }

              return (
                <Fragment key={wordIdx}>
                  <span className={`relative inline-block align-bottom ${isAccent ? "text-blue" : ""}`}>
                    <span className="invisible select-none">{word}</span>
                    <span className="absolute inset-y-0 left-0 whitespace-nowrap">
                      {Array.from(word).map((ch, cIdx) => {
                        const globalIdx = wordStart + cIdx;
                        return (
                          <span
                            key={cIdx}
                            ref={(el) => {
                              charRefs.current[lineIdx][globalIdx] = el;
                            }}
                          >
                            {ch}
                          </span>
                        );
                      })}
                    </span>
                  </span>{" "}
                </Fragment>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}
