import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";

// Each project gets its own title, description, canonical URL and share card.
export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return pageMetadata({
      title: "Proyecto no encontrado",
      description:
        "Este proyecto no existe o se movió. Mira todos los proyectos de branding, packaging, mobiliario de autor y redes sociales de unstudio.",
      path: `/projects/${slug}`,
      noIndex: true,
    });
  }

  return pageMetadata({
    title: `${project.title}: proyecto de unstudio`,
    description: `${project.title}, un proyecto de unstudio. Mira el proceso y el resultado: identidad, packaging, mobiliario o contenido diseñado con criterio.`,
    path: `/projects/${project.slug}`,
  });
}

export default function ProjectDetailPage() {
  return <section />;
}
