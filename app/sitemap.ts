import type { MetadataRoute } from "next"
import { PROJECTS } from "@/lib/site-data"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://maxitodev.com"
  const lastModified = new Date()

  const projectRoutes: MetadataRoute.Sitemap = PROJECTS.map((project) => ({
    url: `${baseUrl}/proyectos/${project.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.85,
  }))

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/skills`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/cv`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...projectRoutes,
  ]
}
