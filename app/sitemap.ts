import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/env";

const STATIC = [
  "",
  "/programs",
  "/gallery",
  "/about",
  "/contact",
  "/join",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  return STATIC.map((path) => ({
    url: `${base}${path || "/"}`,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.8,
  }));
}
