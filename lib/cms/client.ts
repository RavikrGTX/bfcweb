import type { ZodType } from "zod";
import { getCmsUrl } from "@/lib/env";
import {
  publicEventDetailSchema,
  publicEventListSchema,
  publicOfferDetailSchema,
  publicOfferListSchema,
} from "@/schemas";
import type { PublicEvent, PublicOffer } from "@/types/cms";

const REVALIDATE = 60;

export const CMS_TAGS = {
  events: "events",
  offers: "offers",
} as const;

type ListQuery = {
  featured?: boolean;
  limit?: number;
};

function publicPath(resource: string, query?: ListQuery) {
  const params = new URLSearchParams();
  if (query?.featured === true) params.set("featured", "true");
  if (query?.featured === false) params.set("featured", "false");
  if (query?.limit != null) params.set("limit", String(query.limit));
  const qs = params.toString();
  return `/api/v1/public/${resource}${qs ? `?${qs}` : ""}`;
}

async function cmsGet<T>(path: string, schema: ZodType<T>, tags: string[]): Promise<T | null> {
  const cms = getCmsUrl();
  if (!cms) {
    return null;
  }

  try {
    const res = await fetch(`${cms}${path}`, {
      headers: { Accept: "application/json" },
      next: { revalidate: REVALIDATE, tags },
    });

    if (res.status === 404) return null;
    if (!res.ok) {
      console.error(`CMS ${res.status} ${path}`);
      return null;
    }

    const json: unknown = await res.json();
    const parsed = schema.safeParse(json);
    if (!parsed.success) {
      console.error(`Invalid CMS payload ${path}`, parsed.error.flatten());
      return null;
    }
    return parsed.data;
  } catch (error) {
    console.error(`CMS fetch failed ${path}`, error);
    return null;
  }
}

export async function fetchEvents(query?: ListQuery): Promise<PublicEvent[]> {
  const envelope = await cmsGet(
    publicPath("events", query),
    publicEventListSchema,
    [CMS_TAGS.events],
  );
  return envelope?.data ?? [];
}

export async function fetchEventBySlug(slug: string): Promise<PublicEvent | null> {
  const envelope = await cmsGet(
    `/api/v1/public/events/${slug}`,
    publicEventDetailSchema,
    [CMS_TAGS.events, `event:${slug}`],
  );
  return envelope?.data ?? null;
}

export async function fetchOffers(query?: ListQuery): Promise<PublicOffer[]> {
  const envelope = await cmsGet(
    publicPath("offers", query),
    publicOfferListSchema,
    [CMS_TAGS.offers],
  );
  return envelope?.data ?? [];
}

export async function fetchOfferBySlug(slug: string): Promise<PublicOffer | null> {
  const envelope = await cmsGet(
    `/api/v1/public/offers/${slug}`,
    publicOfferDetailSchema,
    [CMS_TAGS.offers, `offer:${slug}`],
  );
  return envelope?.data ?? null;
}
