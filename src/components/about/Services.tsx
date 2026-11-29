import Link from "next/link";
import { ArrowIcon } from "@/components/layout/Header";
import { services } from "@/data/services";
import { DrawLine, FadeUp, MaskedText } from "@/components/motion/Reveal";
import StampPills from "./StampPills";

export type ServicesProps = Record<string, never>;

export default function Services() {
  return (
    <section className="mt-24 sm:mt-32">
      <MaskedText
        as="h2"
        text="Lo que hacemos"
        className="font-serif text-3xl italic sm:text-4xl"
      />

      <ul className="mt-10 border-b border-black">
        {services.map((service, i) => (
          <li
            key={service.id}
            // Number on the left; title, subtitle, description and pills stacked
            // in one column at every width.
            className="relative grid gap-6 py-10 sm:grid-cols-[3rem_1fr] lg:grid-cols-[4rem_1fr] lg:gap-x-10 lg:py-14"
          >
            {/* Top rule draws itself from the left as the row scrolls in. */}
            <DrawLine className="absolute inset-x-0 top-0" />

            <FadeUp>
              <span className="font-serif text-lg text-black/40 italic tabular-nums">
                0{i + 1}
              </span>
            </FadeUp>

            <FadeUp delay={0.05}>
              <h3 className="text-3xl font-medium tracking-tight sm:text-5xl">
                {service.title}
              </h3>
              <p className="mt-2 font-serif text-xl text-black/50 italic sm:text-2xl">
                {service.subtitle}
              </p>
            </FadeUp>

            {/* Capped width so the description keeps a comfortable line length on wide screens. */}
            <div className="flex max-w-3xl flex-col gap-6 sm:col-start-2">
              <FadeUp delay={0.15}>
                <p className="text-lg leading-relaxed text-black/80">
                  {service.description}
                </p>
              </FadeUp>
              {/* Offset by service so each list starts on a different color. */}
              <StampPills items={service.includes} offset={i * 2} />
            </div>
          </li>
        ))}
      </ul>

      {/* Closing call to action: a full viewport-height block with the line and
          the button centered in it. svh keeps it stable as mobile toolbars move. */}
      <div className="flex min-h-svh flex-col items-center justify-center gap-10 text-center">
        {/* Words rise out of a mask on scroll-in, then the button fades up. */}
        <MaskedText
          as="p"
          text="Tu proyecto nos emociona."
          className="text-4xl leading-[1.05] font-medium tracking-tight text-balance sm:text-6xl lg:text-7xl"
        />
        <FadeUp delay={0.45}>
          {/* Arrow-fill button: black pill with a white circle holding the arrow.
            On hover the circle grows leftward until it fills the pill, and the
            label turns black where the fill covers it. Same height, padding and rounding as the navbar
            pills (h-12, px-5, rounded-full, text-lg). */}
          <Link
            href="/contact"
            className="group relative isolate inline-flex h-12 items-center overflow-hidden rounded-full border-2 border-black bg-black pr-14 pl-5 text-lg font-medium tracking-tight text-white"
          >
            {/* The fill: starts as the circle on the right, ends covering the pill. */}
            <span
              aria-hidden="true"
              className="absolute top-1 right-1 bottom-1 w-9 rounded-full bg-white transition-[width,top,right,bottom] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:top-0 group-hover:right-0 group-hover:bottom-0 group-hover:w-full group-focus-visible:top-0 group-focus-visible:right-0 group-focus-visible:bottom-0 group-focus-visible:w-full motion-reduce:transition-none"
            />
            {/* White text with difference blending: white over black, black over
              the white fill, split letter by letter as the fill passes. */}
            <span className="relative mix-blend-difference group-hover:font-normal group-focus-visible:font-normal">
              escríbenos
            </span>
            <span
              aria-hidden="true"
              className="absolute top-1 right-1 bottom-1 grid w-9 place-items-center text-black"
            >
              <ArrowIcon className="size-4 rotate-45" />
            </span>
          </Link>
        </FadeUp>
      </div>
    </section>
  );
}
