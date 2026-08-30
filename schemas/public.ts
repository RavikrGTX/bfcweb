/**
 * Public CMS contract — GET ${NEXT_PUBLIC_CMS_URL}/api/v1/public/*
 * Envelope: { data: T }. Errors: { error: string }.
 */
import { z } from "zod";

export const publicEventSchema = z.object({
  slug: z.string(),
  title: z.string(),
  description: z.string(),
  location: z.string().nullable(),
  startsAt: z.string(),
  endsAt: z.string().nullable(),
  featured: z.boolean(),
  coverImageUrl: z.string().nullable(),
  galleryUrls: z.array(z.string()).default([]),
});

export const publicOfferSchema = z.object({
  slug: z.string(),
  title: z.string(),
  description: z.string(),
  price: z.union([z.string(), z.number()]).nullable().transform((value) =>
    value == null ? null : String(value),
  ),
  previousPrice: z.union([z.string(), z.number()]).nullable().transform((value) =>
    value == null ? null : String(value),
  ),
  validFrom: z.string().nullable(),
  validUntil: z.string().nullable(),
  featured: z.boolean(),
  imageUrl: z.string().nullable(),
});

export const publicEventListSchema = z.object({
  data: z.array(publicEventSchema),
});
export const publicEventDetailSchema = z.object({
  data: publicEventSchema,
});
export const publicOfferListSchema = z.object({
  data: z.array(publicOfferSchema),
});
export const publicOfferDetailSchema = z.object({
  data: publicOfferSchema,
});
