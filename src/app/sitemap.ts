import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.siteUrl.replace(/\/$/, "");
  const routes = ["/", "/about/", "/services/", "/portfolio/", "/films/", "/contact/"];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/portfolio/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.85,
  }));
}
