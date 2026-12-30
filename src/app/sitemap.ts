import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/profile";
import { featuredProjects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const caseStudyEntries: MetadataRoute.Sitemap = featuredProjects.map(
    (project) => ({
      url: `${SITE_URL}/work/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  return [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...caseStudyEntries,
  ];
}
