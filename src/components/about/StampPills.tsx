"use client";

import type { CSSProperties } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

export type StampPillsProps = {
  items: string[];
  // Shifts the color and tilt sequence so neighbouring lists don't start alike.
  offset?: number;
};

// Pastel bubble colors, cycled: yellow, pink, sky, green, lavender, peach.
const COLORS = ["#FFF3A3", "#FFD1E8", "#CDE9FF", "#DDF5C2", "#E6DAFF", "#FFDDC2"];
// Tilt each stamp comes in with, in degrees...
const ENTRY_TILTS = [-7.5, 7.5, -5, 7.5, -7.5, 5];
// ...and the slight tilt it rests at: a little off, like real stamps.
const REST_TILTS = [-1.5, 1.5, -1, 1.5, -1.5, 1];
// Small fixed jitter on the stagger so the bubbles don't pop in like a metronome.
const JITTER = [0, 0.04, -0.03, 0.05, -0.02, 0.03];

const STAGGER = 0.12;
const DURATION = 0.5;
// Stamp entrance: starts at 2x, presses slightly below its size, settles at 1.
const STAMP_FROM = 2;
const STAMP_PRESS = 0.92;
// Accelerating drop toward the page, then a small springy rebound.
const STAMP_DROP = [0.55, 0, 1, 0.45] as const;
const BACK_OUT = [0.34, 1.56, 0.64, 1] as const;

// Pastel bubble pills (styled after the React Bits Bubble Menu) that land like
// rubber stamps: large and tilted, pressed onto the page, then resting slightly off.
export default function StampPills({ items, offset = 0 }: StampPillsProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.ul
      className="flex flex-wrap gap-2 md:gap-3"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.6 }}
    >
      {items.map((item, i) => {
        const k = (i + offset) % COLORS.length;
        const delay = Math.max(0, i * STAGGER + JITTER[k]);

        const bubble: Variants = reduceMotion
          ? {
              hidden: { opacity: 0, rotate: REST_TILTS[k] },
              shown: { opacity: 1, rotate: REST_TILTS[k], transition: { duration: 0.3 } },
            }
          : {
              // Stamp: comes in large and tilted (about ±7°), presses down a bit
              // under its size on impact, then settles at its slight resting tilt.
              hidden: { scale: STAMP_FROM, opacity: 0, rotate: ENTRY_TILTS[k] },
              shown: {
                scale: [STAMP_FROM, STAMP_PRESS, 1],
                opacity: [0, 1, 1],
                rotate: REST_TILTS[k],
                transition: {
                  delay,
                  scale: { duration: DURATION, times: [0, 0.55, 1], ease: [STAMP_DROP, BACK_OUT] },
                  opacity: { duration: DURATION * 0.4, ease: "easeOut" },
                  rotate: { duration: DURATION * 0.55, ease: STAMP_DROP },
                },
              },
            };
        return (
          // Hover scale lives on the <li> as the CSS `scale` property, separate
          // from the transform Framer Motion animates on the bubble.
          <li
            key={item}
            style={{ "--pill-bg": COLORS[k] } as CSSProperties}
            className="transition-[scale] duration-300 ease-out hover:scale-125 motion-reduce:transition-none"
          >
            <motion.span
              variants={bubble}
              className="block rounded-full bg-(--pill-bg) px-4 py-1.5 text-sm font-medium tracking-tight text-black md:px-5 md:py-2"
            >
              {item}
            </motion.span>
          </li>
        );
      })}
    </motion.ul>
  );
}
