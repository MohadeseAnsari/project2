import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const routes: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/products", priority: 0.9 },
    { path: "/products/asiyab", priority: 0.8 },
    { path: "/products/bejoor", priority: 0.8 },
    { path: "/products/ravi", priority: 0.8 },
    { path: "/products/sepidar-assistant", priority: 0.8 },
    { path: "/infrastructure", priority: 0.8 },
    { path: "/solutions", priority: 0.8 },
    { path: "/about", priority: 0.6 },
    { path: "/demo", priority: 0.9 },
    { path: "/workspace", priority: 0.8 },
    { path: "/workspace/assistant", priority: 0.4 },
  ];
  return routes.map(({ path, priority }) => ({
    url: `${base}${path}`,
    lastModified: new Date("2026-12-30"),
    changeFrequency: "monthly",
    priority,
  }));
}
