"use client";

import { Fragment, type ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

// Shared entrance motion for content pages, matching the contact intro:
// words rise out of a mask, blocks fade up, all on the same ease.
// Reduced motion: plain opacity fades, no movement.

export const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, amount: 0.4 } as const;

type Trigger = "mount" | "inView";

// Props that start the animation on mount or when the element scrolls in.
function triggerProps(trigger: Trigger) {
  return trigger === "mount"
    ? { initial: "hidden", animate: "shown" }
    : { initial: "hidden", whileInView: "shown", viewport: VIEWPORT };
}

export type TextSegment = { text: string; className?: string };

export type MaskedTextProps = {
  id?: string;
  as?: "h1" | "h2" | "p";
  // Plain string, or segments so part of the line can be styled (e.g. italic).
  text: string | TextSegment[];
  className?: string;
  trigger?: Trigger;
  delay?: number;
};

// A heading whose words rise one by one from below their own line.
export function MaskedText({
  id,
  as = "h2",
  text,
  className = "",
  trigger = "inView",
  delay = 0,
}: MaskedTextProps) {
  const reduceMotion = useReducedMotion();
  const segments = typeof text === "string" ? [{ text }] : text;
  // Screen readers get the line as one sentence (line breaks become spaces).
  const label = segments
    .map((s) => s.text)
    .join("")
    .replace(/\s*\n\s*/g, " ");
  const Tag = motion[as];

  const container: Variants = {
    hidden: {},
    shown: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.07,
        delayChildren: delay,
      },
    },
  };
  const word: Variants = {
    hidden: reduceMotion ? { opacity: 0 } : { y: "110%" },
    shown: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.7, ease: REVEAL_EASE },
    },
  };

  // Words keep the spaces around them, so segments join exactly as written.
  const pieces = segments.flatMap((segment, s) =>
    segment.text
      .split(/(\s+)/)
      .map((piece, p) => ({
        piece,
        className: segment.className,
        key: `${s}-${p}`,
      })),
  );

  return (
    <Tag
      id={id}
      aria-label={label}
      variants={container}
      {...triggerProps(trigger)}
      className={className}
    >
      {pieces.map(({ piece, className: pieceClass, key }) =>
        // A "\n" in the text forces a line break.
        piece.includes("\n") ? (
          <br key={key} />
        ) : /^\s+$/.test(piece) || piece === "" ? (
          <Fragment key={key}>{piece}</Fragment>
        ) : (
          <span
            key={key}
            aria-hidden="true"
            className="inline-block overflow-hidden pb-[0.12em] align-bottom"
          >
            <motion.span
              variants={word}
              className={`inline-block ${pieceClass ?? ""}`}
            >
              {piece}
            </motion.span>
          </span>
        ),
      )}
    </Tag>
  );
}

export type FadeUpProps = {
  children: ReactNode;
  className?: string;
  trigger?: Trigger;
  delay?: number;
};

// A block that fades in while rising 14px.
export function FadeUp({
  children,
  className,
  trigger = "inView",
  delay = 0,
}: FadeUpProps) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      {...triggerProps(trigger)}
      variants={{
        hidden: { opacity: 0, y: reduceMotion ? 0 : 14 },
        shown: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: REVEAL_EASE, delay },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export type StaggerListProps = {
  as?: "ol" | "ul";
  children: ReactNode;
  className?: string;
  step?: number;
};

// A list whose <StaggerItem> children fade up one after another.
export function StaggerList({
  as = "ul",
  children,
  className,
  step = 0.1,
}: StaggerListProps) {
  const reduceMotion = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      {...triggerProps("inView")}
      variants={{
        hidden: {},
        shown: { transition: { staggerChildren: reduceMotion ? 0 : step } },
      }}
      className={className}
    >
      {children}
    </Tag>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.li
      variants={{
        hidden: { opacity: 0, y: reduceMotion ? 0 : 14 },
        shown: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: REVEAL_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.li>
  );
}

// A horizontal rule that draws itself from the left when it scrolls in.
export function DrawLine({ className = "" }: { className?: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      {...triggerProps("inView")}
      variants={{
        hidden: reduceMotion ? { opacity: 0 } : { scaleX: 0 },
        shown: {
          scaleX: 1,
          opacity: 1,
          transition: { duration: 0.9, ease: REVEAL_EASE },
        },
      }}
      className={`h-px origin-left bg-black ${className}`}
    />
  );
}
