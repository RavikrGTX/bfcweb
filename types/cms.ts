import type { z } from "zod";
import type { publicEventSchema, publicOfferSchema } from "@/schemas";

export type PublicEvent = z.infer<typeof publicEventSchema>;
export type PublicOffer = z.infer<typeof publicOfferSchema>;

export type QueryResult<T> =
  | { status: "success"; data: T }
  | { status: "empty" };
