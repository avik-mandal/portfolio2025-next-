import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { blogPosts } from "@/lib/blog-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.brand.domain;
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/skills",
    "/projects",
    "/services",
    "/resume",
    "/contact",
    "/links",
    "/blog",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : route === "/links" || route === "/blog" ? 0.9 : 0.8,
  }));

  const projectRoutes = siteConfig.projects.map((p) => ({
    url: `${baseUrl}/projects/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const rideRoutes = siteConfig.rideStories.map((r) => ({
    url: `${baseUrl}/rides/${r.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const blogRoutes = blogPosts.map((b) => ({
    url: `${baseUrl}/blog/${b.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...projectRoutes, ...rideRoutes, ...blogRoutes];
}
