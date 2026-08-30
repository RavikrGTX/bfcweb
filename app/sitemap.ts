import type { MetadataRoute } from "next";
import { fetchEvents, fetchOffers } from "@/lib/cms/client";
import { getSiteUrl } from "@/lib/env";

const STATIC = [
  "",
  "/about",
  "/programs",
  "/coaches",
  "/events",
  "/offers",
  "/gallery",
  "/contact",
  "/join",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();
  const staticEntries: MetadataRoute.Sitemap = STATIC.map((path) => ({
    url: `${base}${path || "/"}`,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));

  try {
    const [events, offers] = await Promise.all([
      fetchEvents({ limit: 12 }),
      fetchOffers({ limit: 12 }),
    ]);

    return [
      ...staticEntries,
      ...events.map((item) => ({
        url: `${base}/events/${item.slug}`,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      })),
      ...offers.map((item) => ({
        url: `${base}/offers/${item.slug}`,
        changeFrequency: "weekly" as const,
        priority: 0.6,
      })),
    ];
  } catch {
    return staticEntries;
  }
}
