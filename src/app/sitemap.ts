import type { MetadataRoute } from "next";
import { packages } from "@/data/packages";
import { siteUrl } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/hajj",
    "/umrah",
    "/ziyarat",
    "/gallery",
    "/faqs",
    "/contact",
    "/privacy",
    "/terms",
  ];

  const packageRoutes = packages
    .filter((item) => item.kind !== "ziyarat")
    .map((item) =>
      item.kind === "hajj" ? `/hajj/${item.slug}` : `/umrah/${item.slug}`,
    );

  return [...staticRoutes, ...packageRoutes].map((path) => ({
    url: `${siteUrl}${path || "/"}`,
    lastModified: "2026-12-28",
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
