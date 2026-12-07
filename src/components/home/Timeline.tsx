"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  timeline,
  type TimelineChapter,
  type TimelineImage,
  type TimelineRow,
} from "@/data/timeline";
import ScrollShowcase from "./ScrollShowcase";
import { FadeUp, MaskedText } from "@/components/motion/Reveal";

export type TimelineProps = Record<string, never>;

// Header is h-20 (80px) and sticky, so pinned layers sit right under it.
const PIN_TOP = "top-20";
const ease = [0.22, 1, 0.36, 1] as const;

// Image that wipes open when it enters the viewport and drifts against the
// scroll while it is on screen.
function ParallaxImage({ image, sizes }: { image: TimelineImage; sizes: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    // The observer sits on the figure: Chrome counts the image's own clip-path,
    // so a fully clipped element would never report as intersecting.
    <motion.figure initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
      <motion.div
        ref={ref}
        variants={{
          hidden: reduceMotion ? { opacity: 0 } : { clipPath: "inset(100% 0 0 0)" },
          show: reduceMotion ? { opacity: 1 } : { clipPath: "inset(0% 0 0 0)" },
        }}
        transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
        className="relative overflow-hidden bg-black/5"
        style={{ aspectRatio: image.ratio }}
      >
        <motion.div
          style={reduceMotion ? undefined : { y }}
          className="absolute inset-x-0 -inset-y-[10%]"
        >
          <Image src={image.src} alt={image.alt} fill sizes={sizes} className="object-cover" />
        </motion.div>
      </motion.div>
      <figcaption className="mt-3 text-sm text-black/70">{image.caption}</figcaption>
    </motion.figure>
  );
}

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.8, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Row({ row }: { row: TimelineRow }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  // The rule above each row draws itself from the left as the row comes up.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 25%"] });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  // Tablet (md): text 5 of 12 columns and image 7, so the text isn't squeezed.
  // Laptop and up (lg): the staggered editorial layout, 4 and 5 columns.
  const textCol = row.flip
    ? "md:col-span-5 md:col-start-8 md:row-start-1 lg:col-span-4 lg:col-start-8"
    : "md:col-span-5 md:col-start-1 lg:col-span-4 lg:col-start-2";
  const imageCol = row.flip
    ? "md:col-span-7 md:col-start-1 md:row-start-1 lg:col-span-5 lg:col-start-2"
    : "md:col-span-7 md:col-start-6 lg:col-span-5 lg:col-start-7";

  return (
    <div ref={ref} className="relative px-4 py-16 sm:px-8 md:py-24">
      {/* A row that starts a project shows its name in the Enyog style. From md
          up it stays pinned in a corner while the row scrolls by, on the image
          side (right for NOA, left when the row is flipped) so it never covers
          the sticky text. h-0 keeps it from taking space in the layout. */}
      {row.project && (
        <div
          className={`mb-10 md:pointer-events-none md:sticky md:top-24 md:z-10 md:mb-0 md:flex md:h-0 ${
            row.flip ? "md:justify-start" : "md:justify-end"
          }`}
        >
          <h1 className="font-serif text-5xl italic md:text-7xl">{row.project}</h1>
        </div>
      )}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: reduceMotion ? 1 : scaleX }}
        className="absolute inset-x-0 top-0 h-px origin-left bg-black"
      />
      <div className="grid grid-cols-1 gap-y-12 md:grid-cols-12 md:gap-x-8">
        {/* Sticky from md up: the text stays under the header and travels down
            beside the large image until the row ends. self-start keeps the grid
            from stretching it, which would leave it no room to move. */}
        <div className={`flex flex-col gap-6 md:sticky md:top-28 md:self-start ${textCol}`}>
          {row.small && (
            <ParallaxImage image={row.small} sizes="(min-width: 768px) 30vw, 100vw" />
          )}
          <Reveal>
            <p className="max-w-md text-base leading-relaxed text-pretty md:text-lg">{row.text}</p>
          </Reveal>
        </div>
        <div className={`${imageCol} ${row.flip ? "" : "md:mt-40"}`}>
          <ParallaxImage image={row.large} sizes="(min-width: 768px) 42vw, 100vw" />
        </div>
      </div>
    </div>
  );
}

// Full-screen chapter opener: 100% viewport width and height, title block
// centered vertically. The black opens left to right tied to scroll (always in
// step with the scroll position); the title words rise and the tagline fades up.
function ChapterBand({ chapter }: { chapter: TimelineChapter }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  // 0 when the band's top enters at the bottom of the screen, 1 when it
  // reaches 40% from the top.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 40%"] });
  const clipPath = useTransform(scrollYProgress, [0, 1], ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]);

  return (
    <div
      ref={ref}
      className="relative isolate left-1/2 flex min-h-svh w-screen -translate-x-1/2 items-center px-4 py-16 text-white sm:px-8"
    >
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { clipPath }}
        className="absolute inset-0 -z-10 bg-black"
      />
      <div className="relative mx-auto w-full max-w-screen-2xl">
        <MaskedText
          id={`chapter-${chapter.id}`}
          text={chapter.label}
          delay={0.1}
          className="text-5xl leading-[1.05] font-medium tracking-tight text-balance sm:text-7xl lg:text-8xl"
        />
        {chapter.tagline && (
          <FadeUp delay={0.5}>
            <p className="mt-4 max-w-xl font-serif text-lg text-white/70 italic md:mt-6 md:text-2xl">
              {chapter.tagline}
            </p>
          </FadeUp>
        )}
      </div>
    </div>
  );
}

function Chapter({ chapter }: { chapter: TimelineChapter }) {
  return (
    <article aria-labelledby={`chapter-${chapter.id}`}>
      <ChapterBand chapter={chapter} />

      {chapter.showcase && <ScrollShowcase {...chapter.showcase} />}

      {chapter.rows.map((row, i) => (
        <Row key={i} row={row} />
      ))}
    </article>
  );
}

export default function Timeline() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section ref={ref} aria-label="Lo que hacemos" className="relative -mx-4 mt-24 sm:-mx-8 md:mt-32">
      {/* Reading progress for the whole section, pinned under the header. */}
      <div className={`sticky ${PIN_TOP} z-30 h-0`}>
        <motion.div
          aria-hidden="true"
          style={{ scaleX: scrollYProgress }}
          className="h-0.5 w-full origin-left bg-white mix-blend-difference"
        />
      </div>
      {timeline.map((chapter) => (
        <Chapter key={chapter.id} chapter={chapter} />
      ))}
    </section>
  );
}
