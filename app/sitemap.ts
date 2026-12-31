import type { MetadataRoute } from "next";
import { projects } from "./data/projects";

const siteUrl = "https://ajay-portfolio-rosy-two.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    ...projects.map((project) => ({
      url: siteUrl + "/projects/" + project.slug,
      changeFrequency: "monthly" as const,
      priority: project.featured ? 0.8 : 0.6,
    })),
  ];
}
