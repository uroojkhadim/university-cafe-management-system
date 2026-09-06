import type { MetadataRoute } from "next";
import { apartments } from "@/data/apartments";
import { blogPosts } from "@/data/blog";
import { siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.seo.siteUrl;

  const staticRoutes = [
    "",
    "/apartments",
    "/booking",
    "/gallery",
    "/about",
    "/location",
    "/faq",
    "/contact",
    "/blog",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const apartmentRoutes = apartments.map((apartment) => ({
    url: `${base}/apartments/${apartment.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...apartmentRoutes, ...blogRoutes];
}
