import type { Metadata } from "next";
import AboutIntro from "@/components/about/AboutIntro";
import Services from "@/components/about/Services";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Nosotros: studio multidisciplinario entre México y EUA",
  description:
    "unstudio es un studio multidisciplinario entre el norte de México y el sur de EUA. Diseñamos identidad, mobiliario y presencia digital para tu negocio.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <section id="about">
      <AboutIntro />
      <Services />
    </section>
  );
}
