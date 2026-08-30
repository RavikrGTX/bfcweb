import Link from "next/link";
import { CmsImage } from "@/components/content/cms-image";
import { TiltCard } from "@/components/motion/tilt-card";
import { buttonVariants } from "@/components/ui/button";
import { formatPrice, formatValidity } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { PublicOffer } from "@/types/cms";

export function OfferCard({ offer }: { offer: PublicOffer }) {
  const validity = formatValidity(offer.validFrom, offer.validUntil);
  const price = formatPrice(offer.price);

  return (
    <TiltCard className="h-full">
      <article className="surface-glow flex h-full flex-col border border-white/10">
      <div className="overflow-hidden">
        <CmsImage
          src={offer.imageUrl}
          alt={offer.title}
          className="aspect-[16/10]"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className="text-xl font-semibold tracking-tight break-words">{offer.title}</h3>
        {price ? (
          <p className="mt-2 text-base font-medium">
            {price}
            {offer.previousPrice ? (
              <span className="ml-2 text-sm font-normal text-muted-foreground line-through">
                {offer.previousPrice}
              </span>
            ) : null}
          </p>
        ) : (
          <p className="mt-2 text-sm text-muted-foreground">Contact gym</p>
        )}
        {validity ? (
          <p className="mt-1 text-sm text-muted-foreground">{validity}</p>
        ) : null}
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
          {offer.description}
        </p>
        <Link
          href={`/offers/${offer.slug}`}
          className={cn(buttonVariants(), "mt-6 w-fit rounded-full")}
        >
          View offer
        </Link>
      </div>
      </article>
    </TiltCard>
  );
}
