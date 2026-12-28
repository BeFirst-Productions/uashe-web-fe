"use client";
import { useRef } from "react";
import clsx from "clsx";
import {
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import * as m from "motion/react-m";

type TiltCardProps = {
  children: React.ReactNode;
  className?: string;
  wrapperClassName?: string;
  maxTilt?: number;
};

// Overdamped springs (zeta > 1.15) prevent overshoot below 0, avoiding Z-plane flicker on exit.
const pointerSpring = { stiffness: 220, damping: 34, mass: 0.7 };
const activeSpring = { stiffness: 180, damping: 32, mass: 1 };

/**
 * Pure mouse-position 3D tilt & depth container.
 * Tilts smoothly toward the pointer with subtle directional navy shadow and Z-depth separation,
 * with monotonic overdamped return to rest on pointer leave.
 */
export function TiltCard({
  children,
  className,
  wrapperClassName,
  maxTilt = 6.5,
}: TiltCardProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const depthHostRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const active = useMotionValue(0);

  const sx = useSpring(mx, pointerSpring);
  const sy = useSpring(my, pointerSpring);
  const sa = useSpring(active, activeSpring);

  useMotionValueEvent(sa, "change", (latest) => {
    if (reduce) return;
    const safe = latest <= 0.0005 ? 0 : latest;
    depthHostRef.current?.style.setProperty("--tz", safe.toFixed(4));
  });

  const rotateX = useTransform([sy, sa], ([y, a]: number[]) => {
    const safeA = a <= 0.0005 ? 0 : a;
    return (0.5 - y) * 2 * maxTilt * safeA;
  });
  const rotateY = useTransform([sx, sa], ([x, a]: number[]) => {
    const safeA = a <= 0.0005 ? 0 : a;
    return (x - 0.5) * 2 * maxTilt * safeA;
  });

  const shadowX = useTransform([sx, sa], ([x, a]: number[]) => {
    const safeA = a <= 0.0005 ? 0 : a;
    return (0.5 - x) * 18 * safeA;
  });
  const shadowY = useTransform([sy, sa], ([y, a]: number[]) => {
    const safeA = a <= 0.0005 ? 0 : a;
    return 10 * safeA + (0.5 - y) * 14 * safeA;
  });
  const shadowAlpha = useTransform(sa, (a) => {
    const safeA = a <= 0.0005 ? 0 : a;
    return Number((safeA * 0.2).toFixed(3));
  });
  const boxShadow = useMotionTemplate`${shadowX}px ${shadowY}px 28px -8px rgba(23, 52, 107, ${shadowAlpha})`;

  const getCoords = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = outerRef.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    return {
      nx: Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)),
      ny: Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)),
    };
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const coords = getCoords(e);
    if (coords) {
      if (sa.get() <= 0.02) {
        sx.jump(coords.nx);
        sy.jump(coords.ny);
      }
      mx.set(coords.nx);
      my.set(coords.ny);
    }
    active.set(1);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const coords = getCoords(e);
    if (!coords) return;
    mx.set(coords.nx);
    my.set(coords.ny);
  };

  const handlePointerLeave = () => {
    // Keep mx/my at exit coordinates while active decays monotonically to 0 (prevents corner snap/wobble).
    active.set(0);
  };

  return (
    <div
      ref={outerRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
      style={{ perspective: "950px" }}
      className={clsx("relative h-full", wrapperClassName)}
    >
      <m.div
        style={reduce ? undefined : { rotateX, rotateY, boxShadow }}
        className={clsx(
          "relative h-full will-change-transform",
          !reduce && "[transform-style:preserve-3d]",
          className,
        )}
      >
        <div
          ref={depthHostRef}
          className={clsx("relative h-full", !reduce && "[transform-style:preserve-3d]")}
        >
          {children}
        </div>
      </m.div>
    </div>
  );
}

/**
 * Child layer inside TiltCard that separates smoothly along Z in response to mouse tilt.
 */
export function TiltLayer({
  children,
  depth = 18,
  className,
}: {
  children: React.ReactNode;
  depth?: number;
  className?: string;
}) {
  return (
    <div style={{ transform: `translateZ(calc(${depth}px * var(--tz, 0)))` }} className={className}>
      {children}
    </div>
  );
}
