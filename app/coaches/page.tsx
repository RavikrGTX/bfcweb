import Image from "next/image";
import { PageShell, PageTitle } from "@/components/layout/page-shell";
import { BRAND } from "@/lib/gym/brand";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Coaches",
  description: "Coaching at Brutal Fight Club.",
  path: "/coaches",
});

export default function CoachesPage() {
  return (
    <PageShell>
      <PageTitle description="Staff portraits will go here. The floor is already live.">
        Coaches
      </PageTitle>
      <div className="relative overflow-hidden rounded-2xl">
        <Image
          src={BRAND.bags}
          alt="Training floor at Brutal Fight Club"
          width={1600}
          height={1000}
          className="aspect-[16/9] w-full object-cover"
        />
      </div>
      <p className="mt-8 max-w-xl text-[15px] text-muted-foreground">
        Drop named coach photos into public/brand/coaches when you have them.
      </p>
    </PageShell>
  );
}
