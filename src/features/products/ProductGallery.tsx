"use client";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { AnimatePresence, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import type { ProductGalleryImage } from "./data";

type Props = {
  images: readonly ProductGalleryImage[];
  productName: string;
  model: string;
  year: string;
};

export function ProductGallery({ images, productName, model, year }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const reduce = useReducedMotion();

  const total = images.length;
  const active = images[activeIndex] ?? images[0];

  const prev = useCallback(() => {
    setActiveIndex((i) => (i - 1 + total) % total);
  }, [total]);

  const next = useCallback(() => {
    setActiveIndex((i) => (i + 1) % total);
  }, [total]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen, prev, next]);

  if (!active) return null;

  return (
    <div className="space-y-3">
      {/* Main Studio Frame */}
      <div className="group relative animate-rise overflow-hidden rounded-3xl border border-ink/10 bg-[#e6e6e6] shadow-sm">
        {/* Top Metadata Pills */}
        <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/90 px-3 py-1 text-xs font-semibold text-navy shadow-xs backdrop-blur-xs">
            <span className="size-1.5 rounded-full bg-red" aria-hidden />
            {model}
          </span>
          <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-blue shadow-xs backdrop-blur-xs">
            Model Year {year}
          </span>
        </div>

        {/* Interactive Image Stage */}
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={`Open full-size view of ${productName} – ${active.label}`}
          className="relative block aspect-[4/5] w-full max-h-[560px] cursor-zoom-in overflow-hidden bg-[#e6e6e6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue lg:max-h-[620px]"
        >
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={active.src}
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.02 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-full w-full"
            >
              <Image
                src={active.src}
                alt={`${productName} (${model}) – ${active.label}`}
                fill
                preload={activeIndex === 0}
                sizes="(max-width:1024px) 100vw, 620px"
                className="object-contain object-center"
              />
            </m.div>
          </AnimatePresence>
        </button>

        {/* Prev / Next Controls */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-10 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-ink/10 bg-white/90 text-navy shadow-sm backdrop-blur-xs transition-all hover:bg-navy hover:text-white focus-visible:outline-2 focus-visible:outline-blue"
            >
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-10 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-ink/10 bg-white/90 text-navy shadow-sm backdrop-blur-xs transition-all hover:bg-navy hover:text-white focus-visible:outline-2 focus-visible:outline-blue"
            >
              <ChevronRight className="size-5" aria-hidden />
            </button>
          </>
        )}

        {/* Bottom Info & Expand Bar */}
        <div className="pointer-events-none absolute inset-x-4 bottom-4 z-10 flex items-center justify-between gap-2">
          <span className="rounded-full bg-navy/85 px-3 py-1 text-xs font-medium text-white backdrop-blur-xs">
            {active.label}
          </span>
          <div className="pointer-events-auto flex items-center gap-2">
            <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold tabular-nums text-navy shadow-xs backdrop-blur-xs">
              {activeIndex + 1} / {total}
            </span>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Expand image"
              className="grid size-7 cursor-pointer place-items-center rounded-full bg-white/90 text-navy shadow-xs backdrop-blur-xs transition-colors hover:bg-navy hover:text-white focus-visible:outline-2 focus-visible:outline-blue"
            >
              <Maximize2 className="size-3.5" aria-hidden />
            </button>
          </div>
        </div>
      </div>

      {/* All-Angles Thumbnail Strip */}
      <div
        role="group"
        aria-label={`${productName} image gallery`}
        className={clsx(
          "grid gap-2.5",
          images.length === 3
            ? "grid-cols-3"
            : images.length === 5
              ? "grid-cols-3 sm:grid-cols-5"
              : "grid-cols-3 sm:grid-cols-6",
        )}
      >
        {images.map((item, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={item.src}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-pressed={isSelected}
              aria-label={`View ${item.label}`}
              className={clsx(
                "group relative aspect-[4/5] cursor-pointer overflow-hidden rounded-xl bg-[#e6e6e6] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue",
                isSelected
                  ? "ring-2 ring-navy shadow-md"
                  : "opacity-75 ring-1 ring-ink/10 hover:opacity-100 hover:ring-blue/50",
              )}
            >
              <Image
                src={item.src}
                alt={`${productName} – ${item.label} thumbnail`}
                fill
                sizes="(max-width:640px) 30vw, 100px"
                className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
              />
            </button>
          );
        })}
      </div>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <m.div
            key="product-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${productName} – ${active.label}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-ink/92 p-4 backdrop-blur-sm sm:p-6"
          >
            {/* Top Bar */}
            <div
              className="mb-3 flex w-full max-w-4xl items-center justify-between text-white"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <p className="font-display text-base font-semibold sm:text-lg">{productName}</p>
                <p className="text-xs text-white/70">
                  {active.label} · {activeIndex + 1} / {total}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close lightbox"
                className="grid size-10 cursor-pointer place-items-center rounded-xl bg-white/10 text-white transition-colors hover:bg-red focus-visible:outline-2 focus-visible:outline-white"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>

            {/* Large Image */}
            <div
              className="relative flex w-full max-w-4xl flex-1 items-center justify-center overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-full max-h-[75vh] w-full">
                <Image
                  src={active.src}
                  alt={`${productName} (${model}) – ${active.label}`}
                  fill
                  sizes="(max-width:1024px) 100vw, 900px"
                  className="object-contain"
                />
              </div>
              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous image"
                    className="absolute left-2 top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/15 text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-navy sm:left-4"
                  >
                    <ChevronLeft className="size-6" aria-hidden />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next image"
                    className="absolute right-2 top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/15 text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-navy sm:right-4"
                  >
                    <ChevronRight className="size-6" aria-hidden />
                  </button>
                </>
              )}
            </div>

            {/* Lightbox Thumbnails */}
            <div
              className="mt-4 flex max-w-full items-center gap-2 overflow-x-auto pb-1"
              onClick={(e) => e.stopPropagation()}
            >
              {images.map((item, idx) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View ${item.label}`}
                  className={clsx(
                    "relative h-14 w-11 shrink-0 cursor-pointer overflow-hidden rounded-lg transition-all",
                    idx === activeIndex
                      ? "ring-2 ring-red opacity-100"
                      : "opacity-55 hover:opacity-90",
                  )}
                >
                  <Image
                    src={item.src}
                    alt={`${item.label}`}
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
