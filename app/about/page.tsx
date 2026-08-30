import Image from "next/image";
import { PageShell, PageTitle } from "@/components/layout/page-shell";
import { getSite } from "@/lib/cms/queries";
import { BRAND } from "@/lib/gym/brand";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description: "Brutal Fight Club — boxing gym in Hyderabad.",
  path: "/about",
});

export default function AboutPage() {
  const site = getSite();

  return (
    <PageShell>
      <PageTitle eyebrow="About">{site.name}</PageTitle>
      <div className="grid items-start gap-10 md:grid-cols-2 md:gap-14">
        <div className="relative overflow-hidden rounded-2xl">
          <Image
            src={BRAND.hero}
            alt="BFC boxing ring"
            width={1400}
            height={1000}
            className="aspect-[4/3] w-full object-cover"
            priority
          />
        </div>
        <div>
          <p className="text-lg leading-relaxed text-muted-foreground">
            {site.tagline} Ring, bags, strength, and cardio on one dark floor in Hyderabad.
          </p>
          {site.address ? (
            <p className="mt-8 text-sm text-muted-foreground">{site.address}</p>
          ) : null}
        </div>
      </div>
    </PageShell>
  );
}
