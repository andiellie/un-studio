import type { Metadata } from "next";
import AboutIntro from "@/components/about/AboutIntro";
import Services from "@/components/about/Services";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Nosotros: un estudio con obsesión por los detalles",
  description:
    "Conoce a unstudio: cómo trabajamos del boceto a la entrega y lo que hacemos en mobiliario de autor, identidad de marca, redes sociales y contenido.",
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
