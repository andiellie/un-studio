import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import Timeline from "@/components/home/Timeline";
import ServiceRows from "@/components/home/ServiceRows";
import Collabs from "@/components/home/Collabs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "unstudio · Estudio de mobiliario, branding y presencia digital",
  absoluteTitle: true,
  description:
    "Estudio creativo de mobiliario de autor, branding, packaging y redes sociales. Mira proyectos como NOA, Enyog y Olive, y empieza el tuyo con unstudio.",
  path: "/",
});

export default function HomePage() {
  return (
    <section>
      <Hero />
      <Timeline />
      <ServiceRows />
      <Collabs />
    </section>
  );
}
