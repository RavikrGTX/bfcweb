import { CmsSection } from "@/components/content/cms-section";
import { OfferCard } from "@/components/content/offer-card";
import { JoinForm } from "@/components/forms/join-form";
import { PageShell, PageTitle } from "@/components/layout/page-shell";
import { getOffers } from "@/lib/cms/queries";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Join",
  description: "Join Brutal Fight Club in Hyderabad.",
  path: "/join",
});

export default async function JoinPage() {
  const offers = await getOffers();

  return (
    <PageShell>
      <PageTitle description="Tell us what you want to train. We’ll follow up once enquiry delivery is connected.">
        Join the gym
      </PageTitle>
      <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <JoinForm />
        <CmsSection
          result={offers}
          emptyTitle="No offers"
          emptyDescription="Membership offers will show beside this form when published."
        >
          {(items) => (
            <div className="space-y-5">
              {items.map((offer) => (
                <OfferCard key={offer.slug} offer={offer} />
              ))}
            </div>
          )}
        </CmsSection>
      </div>
    </PageShell>
  );
}
