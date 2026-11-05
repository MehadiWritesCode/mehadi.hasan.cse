import type { MetadataRoute } from "next";
import { projectDetails } from "@/data/project.details";

const SITE = "https://mehadi-hasan-cse.netlify.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...Object.keys(projectDetails).map((slug) => ({
      url: `${SITE}/projects/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
