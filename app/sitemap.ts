import type { MetadataRoute } from "next";
import { solarServices } from "@/content/solar";
import { constructionServices } from "@/content/construction";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const staticPaths = [
    "/",
    "/solar",
    "/solar/about",
    "/solar/services",
    "/solar/projects",
    "/solar/contact",
    "/solar/thank-you",
    "/construction",
    "/construction/about",
    "/construction/services",
    "/construction/projects",
    "/construction/contact",
    "/construction/thank-you",
  ];
  const servicePaths = [
    ...solarServices.map((s) => `/solar/services/${s.slug}`),
    ...constructionServices.map((s) => `/construction/services/${s.slug}`),
  ];

  return [...staticPaths, ...servicePaths].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));
}
