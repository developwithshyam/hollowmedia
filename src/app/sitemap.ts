import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/projects";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${site.url}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${site.url}/about`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${site.url}/services`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${site.url}/work`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${site.url}/contact`,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    ...PROJECTS.map((project) => ({
      url: `${site.url}/work/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
