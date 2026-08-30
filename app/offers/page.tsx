import { CmsSection } from "@/components/content/cms-section";
import { OfferCard } from "@/components/content/offer-card";
import { PageShell, PageTitle } from "@/components/layout/page-shell";
import { getOffers } from "@/lib/cms/queries";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Offers",
  description: "Current membership and training offers at Brutal Fight Club.",
  path: "/offers",
});

export default async function OffersPage() {
  const offers = await getOffers();

  return (
    <PageShell>
      <PageTitle description="Valid published offers only.">Offers</PageTitle>
      <CmsSection
        result={offers}
        emptyTitle="No offers"
        emptyDescription="When a promotion is live, it will show here."
      >
        {(items) => (
          <div className="grid gap-5 md:grid-cols-2">
            {items.map((offer) => (
              <OfferCard key={offer.slug} offer={offer} />
            ))}
          </div>
        )}
      </CmsSection>
    </PageShell>
  );
}
