import type { Variants } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;
const t = { duration: 0.6, ease };

/** basic: fade · standard: up/left/right · advanced: zoom/clip (see also Parallax) */
export const presets = {
  fade: { hidden: { opacity: 0 }, show: { opacity: 1, transition: t } },
  up: { hidden: { opacity: 0, y: 32 }, show: { opacity: 1, y: 0, transition: t } },
  left: { hidden: { opacity: 0, x: -40 }, show: { opacity: 1, x: 0, transition: t } },
  right: { hidden: { opacity: 0, x: 40 }, show: { opacity: 1, x: 0, transition: t } },
  zoom: { hidden: { opacity: 0, scale: 0.94 }, show: { opacity: 1, scale: 1, transition: t } },
  clip: { hidden: { clipPath: "inset(0 0 100% 0)" }, show: { clipPath: "inset(0 0 0% 0)", transition: { duration: 0.9, ease } } },
} satisfies Record<string, Variants>;

export type Preset = keyof typeof presets;
