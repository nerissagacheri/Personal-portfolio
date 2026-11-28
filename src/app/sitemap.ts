import type { MetadataRoute } from "next";
import { nav, siteUrl } from "@/content/profile";
import { projects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", ...nav.map((n) => n.href), ...projects.map((p) => `/work/${p.slug}`)];
  return routes.map((route) => ({ url: `${siteUrl}${route}` }));
}
