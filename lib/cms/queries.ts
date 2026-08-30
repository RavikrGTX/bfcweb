import {
  fetchEventBySlug,
  fetchEvents,
  fetchOfferBySlug,
  fetchOffers,
} from "@/lib/cms/client";
import { GYM } from "@/lib/gym/site";
import type { PublicEvent, PublicOffer, QueryResult } from "@/types/cms";

function toListResult<T>(items: T[]): QueryResult<T[]> {
  if (items.length === 0) return { status: "empty" };
  return { status: "success", data: items };
}

export function getSite() {
  return GYM;
}

export async function getFeaturedEvents(): Promise<QueryResult<PublicEvent[]>> {
  return toListResult(await fetchEvents({ featured: true, limit: 6 }));
}

export async function getFeaturedEvent(): Promise<QueryResult<PublicEvent>> {
  const featured = await fetchEvents({ featured: true, limit: 6 });
  const pool = featured.length > 0 ? featured : await fetchEvents({ limit: 12 });
  const first = pool.find(isLiveOrUpcoming);
  if (!first) return { status: "empty" };
  return { status: "success", data: first };
}

function isLiveOrUpcoming(event: PublicEvent) {
  const start = Date.parse(event.startsAt);
  if (Number.isNaN(start)) return false;
  const end = event.endsAt ? Date.parse(event.endsAt) : start + 6 * 60 * 60 * 1000;
  return (Number.isNaN(end) ? start : end) >= Date.now();
}

export async function getEvents(): Promise<QueryResult<PublicEvent[]>> {
  return toListResult(await fetchEvents({ limit: 12 }));
}

export async function getEventBySlug(slug: string) {
  return fetchEventBySlug(slug);
}

export async function getFeaturedOffers(): Promise<QueryResult<PublicOffer[]>> {
  return toListResult(await fetchOffers({ featured: true, limit: 6 }));
}

export async function getOffers(): Promise<QueryResult<PublicOffer[]>> {
  return toListResult(await fetchOffers({ limit: 12 }));
}

export async function getOfferBySlug(slug: string) {
  return fetchOfferBySlug(slug);
}
