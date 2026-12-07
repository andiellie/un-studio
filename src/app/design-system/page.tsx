import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DesignSystem from "@/components/design-system/DesignSystem";
import { pageMetadata } from "@/lib/seo";

// Internal reference of the site's visual language, built from the real
// components and classes. Local only: production returns 404 and it is never
// indexed. Open it at http://localhost:4001 (scripts/design-system-port.mjs)
// or http://localhost:3000/design-system.

export const metadata: Metadata = pageMetadata({
  title: "Design system",
  description:
    "Referencia interna de unstudio: colores, tipografías, botones, pills, formularios y animaciones del sitio, armada con los componentes reales.",
  path: "/design-system",
  noIndex: true,
});

export default function DesignSystemPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return <DesignSystem />;
}
