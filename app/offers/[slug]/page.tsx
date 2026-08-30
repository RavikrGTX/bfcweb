import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CmsImage } from "@/components/content/cms-image";
import { PageShell } from "@/components/layout/page-shell";
import { getOfferBySlug } from "@/lib/cms/queries";
import { formatPrice, formatValidity } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const offer = await getOfferBySlug(slug);
  if (!offer) return { title: "Offer" };
  return pageMetadata({
    title: offer.title,
    description: offer.description,
    path: `/offers/${offer.slug}`,
    image: offer.imageUrl,
  });
}

export default async function OfferDetailPage({ params }: Props) {
  const { slug } = await params;
  const offer = await getOfferBySlug(slug);
  if (!offer) notFound();
  const validity = formatValidity(offer.validFrom, offer.validUntil);
  const price = formatPrice(offer.price);

  return (
    <PageShell>
      <h1 className="text-3xl font-semibold tracking-tight break-words sm:text-4xl md:text-6xl">{offer.title}</h1>
      {price ? (
        <p className="mt-4 text-xl">
          {price}
          {offer.previousPrice ? (
            <span className="ml-3 text-base text-muted-foreground line-through">
              {offer.previousPrice}
            </span>
          ) : null}
        </p>
      ) : (
        <p className="mt-4 text-muted-foreground">Contact gym</p>
      )}
      {validity ? (
        <p className="mt-2 text-sm text-muted-foreground">{validity}</p>
      ) : null}
      <div className="mt-10 overflow-hidden rounded-2xl">
        <CmsImage src={offer.imageUrl} alt={offer.title} className="aspect-[4/3] sm:aspect-[16/9]" priority />
      </div>
      <p className="mt-10 max-w-2xl text-[17px] leading-relaxed text-muted-foreground">
        {offer.description}
      </p>
    </PageShell>
  );
}
