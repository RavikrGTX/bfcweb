import type { PublicEvent } from "@/types/cms";
import type { GymProfile } from "@/lib/gym/site";
import { absoluteUrl } from "@/lib/seo";

export function localBusinessJsonLd(site: GymProfile) {
  return {
    "@context": "https://schema.org",
    "@type": ["SportsActivityLocation", "LocalBusiness"],
    name: site.name,
    description: site.tagline,
    url: absoluteUrl("/"),
    telephone: site.phone ?? undefined,
    email: site.email ?? undefined,
    address: site.address
      ? {
          "@type": "PostalAddress",
          streetAddress: site.address,
          addressLocality: site.city,
        }
      : undefined,
  };
}

export function sportsEventJsonLd(event: PublicEvent) {
  return {
    "@context": "https://schema.org",
    "@type": "SportsEvent",
    name: event.title,
    description: event.description,
    startDate: event.startsAt,
    endDate: event.endsAt ?? undefined,
    eventStatus: "https://schema.org/EventScheduled",
    image: event.coverImageUrl ?? undefined,
    location: event.location
      ? { "@type": "Place", name: event.location }
      : undefined,
    url: absoluteUrl(`/events/${event.slug}`),
  };
}
