"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowIcon } from "@/components/layout/Header";
import StampPills from "@/components/about/StampPills";
import { DrawLine, FadeUp, MaskedText } from "@/components/motion/Reveal";
import {
  labelClass,
  primaryButtonClass,
  stepHeadingClass,
  textLinkClass,
} from "@/components/contact/ContactForm";

// Client component: the shared class strings come from ContactForm, a client
// module, so they only arrive as plain strings when read from the client.

const neutrals = [
  { name: "negro", value: "#000000", use: "header, bandas, botones, texto principal", className: "bg-black" },
  { name: "foreground", value: "#171717", use: "color de texto base (globals.css)", className: "bg-[#171717]" },
  { name: "blanco", value: "#ffffff", use: "fondo de página", className: "bg-white border border-black/10" },
  { name: "gris marco", value: "#ececec", use: "marco de las tarjetas del hero", className: "bg-[#ececec]" },
  { name: "black/5", value: "rgba(0,0,0,.05)", use: "pills de opción sin seleccionar", className: "bg-black/5" },
  { name: "black/50", value: "rgba(0,0,0,.5)", use: "texto secundario, eyebrows", className: "bg-black/50" },
];

const accents = [
  { name: "amarillo", value: "#FFF3A3" },
  { name: "rosa", value: "#FFD1E8" },
  { name: "azul", value: "#CDE9FF" },
  { name: "verde", value: "#DDF5C2" },
  { name: "lila", value: "#E6DAFF" },
  { name: "durazno", value: "#FFDDC2" },
];

const typeScale = [
  { token: "display", className: "text-5xl sm:text-7xl lg:text-8xl font-medium tracking-tight leading-[1.05]", sample: "branding y packaging", where: "bandas de capítulo (home)" },
  { token: "h1", className: "text-4xl sm:text-6xl font-medium tracking-tight leading-[1.05]", sample: "Tu proyecto nos emociona.", where: "títulos de página, CTA" },
  { token: "h2", className: stepHeadingClass, sample: "Identidad de marca", where: "pasos del formulario, servicios" },
  { token: "lead", className: "text-lg sm:text-2xl tracking-tight leading-snug", sample: "No es un studio, es EL estudio.", where: "hero" },
  { token: "body", className: "text-base md:text-lg leading-relaxed", sample: "Cada mueble empieza en papel. Probamos proporciones a mano.", where: "párrafos" },
  { token: "small", className: "text-sm text-black/70", sample: "Olive bookshelf, boceto", where: "pies de foto" },
];

const serifScale = [
  { token: "proyecto", className: "font-serif text-5xl italic md:text-7xl", sample: "Enyog", where: "títulos de proyecto" },
  { token: "tagline", className: "font-serif text-lg italic md:text-2xl", sample: "Marcas que se reconocen antes de leerse.", where: "bandas de capítulo" },
  { token: "label", className: labelClass, sample: "¿a qué se dedica?", where: "preguntas, eyebrows" },
  { token: "número", className: "font-serif text-2xl italic", sample: "01", where: "lista de servicios" },
];

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative pt-10">
      <DrawLine className="absolute inset-x-0 top-0" />
      <h2 id={`${id}-title`} className="font-serif text-3xl italic sm:text-4xl">
        {title}
      </h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}

function Specimen({ name, note, children, dark = false }: { name: string; note?: string; children: ReactNode; dark?: boolean }) {
  return (
    <div className="flex flex-col gap-3">
      <div className={`flex min-h-32 items-center justify-center rounded-2xl p-6 ${dark ? "bg-black" : "bg-black/[0.03]"}`}>
        {children}
      </div>
      <div>
        <p className="text-sm font-medium">{name}</p>
        {note && <p className="text-sm text-black/50">{note}</p>}
      </div>
    </div>
  );
}

const navPill = (active: boolean) =>
  `block rounded-full px-5 py-2.5 text-lg font-medium tracking-tight capitalize transition-colors duration-200 ${
    active ? "bg-white text-black" : "bg-white/10 text-white hover:bg-white hover:text-black"
  }`;

const optionPill = (selected: boolean) =>
  `rounded-full px-5 py-2.5 text-base font-medium tracking-tight transition-colors duration-200 ${
    selected ? "bg-black text-white" : "bg-black/5 hover:bg-black hover:text-white"
  }`;

const fillCircle =
  "absolute top-1 right-1 bottom-1 w-9 rounded-full transition-[width,top,right,bottom] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:top-0 group-hover:right-0 group-hover:bottom-0 group-hover:w-full motion-reduce:transition-none";

export default function DesignSystem() {
  return (
    <article className="flex flex-col gap-24">
      <header>
        <p className="font-serif text-base text-black/50 italic">referencia interna</p>
        <MaskedText
          as="h1"
          trigger="mount"
          text="Design system"
          className="mt-4 text-5xl leading-[1.05] font-medium tracking-tight sm:text-7xl"
        />
        <nav aria-label="Secciones" className="mt-8 flex flex-wrap gap-1">
          {[
            ["color", "Color"],
            ["tipografia", "Tipografía"],
            ["botones", "Botones"],
            ["pills", "Pills"],
            ["formularios", "Formularios"],
            ["movimiento", "Movimiento"],
            ["layout", "Layout"],
          ].map(([id, label]) => (
            <a key={id} href={`#${id}`} className={optionPill(false)}>
              {label}
            </a>
          ))}
        </nav>
      </header>

      <Section id="color" title="Color">
        <h3 className={labelClass}>neutros</h3>
        <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {neutrals.map((c) => (
            <li key={c.name}>
              <div className={`aspect-square rounded-2xl ${c.className}`} />
              <p className="mt-3 text-sm font-medium">{c.name}</p>
              <p className="font-mono text-xs text-black/50">{c.value}</p>
              <p className="mt-1 text-xs text-black/50">{c.use}</p>
            </li>
          ))}
        </ul>

        <h3 className={`${labelClass} mt-12`}>pasteles · pills de servicios y correo</h3>
        <ul className="mt-4 grid grid-cols-3 gap-4 sm:grid-cols-6">
          {accents.map((c) => (
            <li key={c.value}>
              <div className="aspect-square rounded-full" style={{ background: c.value }} />
              <p className="mt-3 text-sm font-medium">{c.name}</p>
              <p className="font-mono text-xs text-black/50">{c.value}</p>
            </li>
          ))}
        </ul>

        <h3 className={`${labelClass} mt-12`}>estados</h3>
        <ul className="mt-4 flex flex-wrap gap-6 text-sm">
          <li className="flex items-center gap-2">
            <span className="size-5 rounded bg-sky-200" /> selección del hero <code className="font-mono text-xs text-black/50">sky-200 / sky-500</code>
          </li>
          <li className="flex items-center gap-2">
            <span className="size-5 rounded bg-red-600" /> error de formulario <code className="font-mono text-xs text-black/50">red-600</code>
          </li>
        </ul>
      </Section>

      <Section id="tipografia" title="Tipografía">
        <div className="grid gap-6 sm:grid-cols-3">
          <div className="rounded-2xl bg-black/[0.03] p-6">
            <p className="text-6xl font-medium tracking-tight">Aa</p>
            <p className="mt-4 text-sm font-medium">Geist</p>
            <p className="text-sm text-black/50">sans · todo el texto · font-sans</p>
          </div>
          <div className="rounded-2xl bg-black/[0.03] p-6">
            <p className="font-serif text-6xl italic">Aa</p>
            <p className="mt-4 text-sm font-medium">Instrument Serif italic</p>
            <p className="text-sm text-black/50">acentos, labels, proyectos · font-serif italic</p>
          </div>
          <div className="rounded-2xl bg-black/[0.03] p-6">
            <p className="font-mono text-6xl">Aa</p>
            <p className="mt-4 text-sm font-medium">Geist Mono</p>
            <p className="text-sm text-black/50">casi sin uso · font-mono</p>
          </div>
        </div>

        <ul className="mt-12 flex flex-col">
          {[...typeScale, ...serifScale].map((t) => (
            <li key={t.token} className="grid gap-2 border-t border-black/10 py-6 md:grid-cols-[10rem_1fr]">
              <div>
                <p className="text-sm font-medium">{t.token}</p>
                <p className="text-xs text-black/50">{t.where}</p>
              </div>
              <div>
                <p className={t.className}>{t.sample}</p>
                <code className="mt-2 block font-mono text-xs break-all text-black/40">{t.className}</code>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-sm text-black/50">
          Acento dentro de un título:{" "}
          <span className="text-2xl font-medium tracking-tight text-black">
            un equipo con una <span className="font-serif font-normal italic">obsesión</span>
          </span>
        </p>
      </Section>

      <Section id="botones" title="Botones">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <Specimen name="Nav pill" note="header · inactivo / activo" dark>
            <div className="flex gap-0.5">
              <span className={navPill(false)}>nosotros</span>
              <span className={navPill(true)}>inicio</span>
            </div>
          </Specimen>

          <Specimen name="Arrow-fill · claro" note="Contacto en el header · hover: el círculo llena" dark>
            <Link
              href="/contact"
              className="group relative isolate inline-flex h-12 items-center overflow-hidden rounded-full border-2 border-white bg-white pr-14 pl-5 text-lg font-medium tracking-tight capitalize text-white"
            >
              <span aria-hidden="true" className={`${fillCircle} bg-black`} />
              <span className="relative mix-blend-difference group-hover:font-normal">contacto</span>
              <span aria-hidden="true" className="absolute top-1 right-1 bottom-1 grid w-9 place-items-center text-white">
                <ArrowIcon className="size-4 rotate-45" />
              </span>
            </Link>
          </Specimen>

          <Specimen name="Arrow-fill · oscuro" note="escríbenos en Nosotros">
            <Link
              href="/contact"
              className="group relative isolate inline-flex h-12 items-center overflow-hidden rounded-full border-2 border-black bg-black pr-14 pl-5 text-lg font-medium tracking-tight text-white"
            >
              <span aria-hidden="true" className={`${fillCircle} bg-white`} />
              <span className="relative mix-blend-difference group-hover:font-normal">escríbenos</span>
              <span aria-hidden="true" className="absolute top-1 right-1 bottom-1 grid w-9 place-items-center text-black">
                <ArrowIcon className="size-4 rotate-45" />
              </span>
            </Link>
          </Specimen>

          <Specimen name="Primario de formulario" note="siguiente / enviar · hover y clic: negro">
            <button type="button" className={primaryButtonClass}>
              siguiente
            </button>
          </Specimen>

          <Specimen name="Pill negro" note="Te escribo (WhatsApp) · hover: contorno">
            <span className="group inline-flex items-center gap-1.5 rounded-full border-2 border-black bg-black px-6 py-3 text-base font-medium tracking-tight text-white transition-colors duration-200 hover:bg-white hover:text-black">
              Te escribo
              <ArrowIcon className="size-4 -translate-x-1 translate-y-1 opacity-0 transition-[opacity,translate] duration-200 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
            </span>
          </Specimen>

          <Specimen name="Link de texto" note="Lleno el formulario, atrás · hover: subrayado + flecha">
            <span className={`${textLinkClass} group inline-flex cursor-pointer items-center gap-1.5`}>
              Lleno el formulario
              <ArrowIcon className="size-4 -translate-x-1 translate-y-1 opacity-0 transition-[opacity,translate] duration-200 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
            </span>
          </Specimen>

          <Specimen name="Pill contorno" note="footer · hover: se llena de blanco" dark>
            <span className="group inline-flex items-center gap-3 rounded-full border border-white/40 px-5 py-3 text-sm font-medium tracking-tight text-white transition-colors duration-200 hover:border-white hover:bg-white hover:text-black">
              Empieza tu proyecto
              <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </span>
          </Specimen>

          <Specimen name="Back to top" note="fijo a la derecha, vertical, mix-blend-difference">
            <span className="inline-flex rotate-180 font-serif text-xl italic [writing-mode:vertical-rl]">
              back to top
            </span>
          </Specimen>
        </div>
      </Section>

      <Section id="pills" title="Pills">
        <div className="grid gap-8 lg:grid-cols-2">
          <Specimen name="Stamp pills" note="servicios en Nosotros · entran como sello, hover +25%">
            <StampPills items={["estrategia de marca", "logo y sistema visual", "packaging", "papelería y señalética"]} />
          </Specimen>
          <Specimen name="Pills de opción" note="formulario · sin seleccionar / seleccionada">
            <div className="flex flex-wrap gap-1">
              <span className={optionPill(false)}>alimenticio</span>
              <span className={optionPill(true)}>moda y estilo de vida</span>
              <span className={optionPill(false)}>otro</span>
            </div>
          </Specimen>
        </div>
      </Section>

      <Section id="formularios" title="Formularios">
        <div className="grid max-w-2xl gap-10">
          <div>
            <label htmlFor="ds-name" className={labelClass}>
              ¿cómo te llamas?
            </label>
            <input
              id="ds-name"
              placeholder="tu nombre"
              className="w-full bg-transparent py-3 text-base shadow-[inset_0_-1px_0_0_#000] outline-none transition-shadow duration-200 placeholder:text-black/30 focus:shadow-[inset_0_-2px_0_0_#000]"
            />
          </div>
          <div>
            <label htmlFor="ds-email" className={labelClass}>
              tu correo
            </label>
            <input
              id="ds-email"
              aria-invalid
              defaultValue="mariana@"
              className="w-full bg-transparent py-3 text-base shadow-[inset_0_-1px_0_0_#dc2626] outline-none"
            />
            <p className="mt-2 text-sm text-red-600">ese correo no parece válido</p>
          </div>
        </div>
      </Section>

      <Section id="movimiento" title="Movimiento">
        <p className="max-w-2xl text-base text-black/70">
          Una sola curva para todo: <code className="font-mono text-sm">cubic-bezier(0.22, 1, 0.36, 1)</code>.
          Las cortinas de imagen usan <code className="font-mono text-sm">(0.65, 0, 0.35, 1)</code>.
          Con movimiento reducido todo pasa a un fundido simple. Componentes en{" "}
          <code className="font-mono text-sm">components/motion/Reveal.tsx</code>.
        </p>
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <Specimen name="MaskedText" note="palabras suben desde una máscara · 0.7s, 0.07s entre palabras">
            <MaskedText text="Tu proyecto nos emociona." className="text-3xl font-medium tracking-tight" />
          </Specimen>
          <Specimen name="FadeUp" note="bloque aparece subiendo 14px · 0.6s">
            <FadeUp>
              <p className="font-serif text-2xl italic">aparece subiendo</p>
            </FadeUp>
          </Specimen>
          <Specimen name="DrawLine" note="línea se dibuja de izquierda a derecha · 0.9s">
            <DrawLine className="w-full" />
          </Specimen>
        </div>
      </Section>

      <Section id="layout" title="Layout">
        <ul className="grid gap-4 text-base sm:grid-cols-2">
          {[
            ["Contenedor", "max-w-screen-2xl, centrado"],
            ["Margen lateral", "px-4 · sm: px-8"],
            ["Header", "h-20 (80px), negro, sticky"],
            ["Separación de secciones", "py-24 · sm: py-32"],
            ["Bandas de capítulo", "100% ancho y alto de pantalla (w-screen, min-h-svh)"],
            ["Radios", "rounded-full (botones, pills) · rounded-xl/2xl (tarjetas)"],
            ["Breakpoints", "sm 640 · md 768 · lg 1024 · xl 1280 · 2xl 1536"],
            ["Grid editorial", "12 columnas desde md, texto 4–5, imagen 5–7"],
          ].map(([k, v]) => (
            <li key={k} className="rounded-2xl bg-black/[0.03] p-5">
              <p className="text-sm font-medium">{k}</p>
              <p className="mt-1 text-sm text-black/60">{v}</p>
            </li>
          ))}
        </ul>
      </Section>
    </article>
  );
}
