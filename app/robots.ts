import type { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://maxitodev.com/sitemap.xml",
    host: "https://maxitodev.com",
  }
}
