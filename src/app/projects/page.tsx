import type { Metadata } from "next";
import MovingGrid from "@/components/projects/MovingGrid";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Proyectos: branding, packaging, mobiliario y redes",
  description:
    "Proyectos de unstudio: identidades de marca, packaging, mobiliario de autor y contenido para redes de marcas como NOA, Enyog, Cardenche, Olive y El Maizito.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <section>
      <MovingGrid />
    </section>
  );
}
