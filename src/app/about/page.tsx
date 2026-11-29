import type { Metadata } from "next";
import AboutIntro from "@/components/about/AboutIntro";
import Services from "@/components/about/Services";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Nosotros: estudio de diseño en Torreón, Coahuila",
  description:
    "unstudio es un estudio de diseño en Torreón, Coahuila. Hacemos mobiliario de autor, identidad de marca, packaging y presencia digital, del boceto a la entrega.",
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
