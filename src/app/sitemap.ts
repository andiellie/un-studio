import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { SITE_URL } from "@/lib/seo";

// Every public route. Add new pages here so search engines find them.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/about", "/projects", "/contact", "/legal"];
  return [
    ...pages.map((path) => ({
      url: new URL(path, SITE_URL).toString(),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.7,
    })),
    ...projects.map((project) => ({
      url: new URL(`/projects/${project.slug}`, SITE_URL).toString(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
