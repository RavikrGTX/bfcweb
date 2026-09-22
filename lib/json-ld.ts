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
