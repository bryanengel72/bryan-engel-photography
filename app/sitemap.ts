import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/portfolio", "/services", "/about", "/contact", "/privacy"];
  const lastModified = new Date() // build time, so it updates on every deploy;

  return routes.map((path) => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/portfolio" ? 0.9 : path === "/privacy" ? 0.2 : 0.7,
  }));
}
