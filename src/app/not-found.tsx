import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Página no encontrada",
  description:
    "La página que buscas no existe o cambió de lugar. Vuelve al inicio para ver los proyectos de mobiliario, branding y presencia digital de unstudio.",
  path: "/404",
  noIndex: true,
});

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl">
      <h1 className="text-4xl leading-[1.05] font-medium tracking-tight sm:text-6xl">
        Página no encontrada
      </h1>
      <p className="mt-6 font-serif text-2xl text-black/60 italic">
        esta página no existe o cambió de lugar
      </p>
      <Link href="/" className="mt-10 inline-block rounded-full bg-black px-6 py-3 text-white">
        volver al inicio
      </Link>
    </section>
  );
}
