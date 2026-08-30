import { ContactForm } from "@/components/forms/contact-form";
import { PageShell, PageTitle } from "@/components/layout/page-shell";
import { getSite } from "@/lib/cms/queries";
import { localBusinessJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Visit Brutal Fight Club in Hyderabad.",
  path: "/contact",
});

export default async function ContactPage() {
  const site = getSite();

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessJsonLd(site)),
        }}
      />
      <PageTitle>Venue</PageTitle>
      <div className="grid gap-12 md:grid-cols-2 md:gap-16">
        <div className="space-y-4 text-[15px] leading-relaxed text-muted-foreground">
          {site.address ? <p>{site.address}</p> : null}
          {site.hours ? <p>{site.hours}</p> : null}
          {site.phone ? <p>{site.phone}</p> : null}
          {site.email ? <p>{site.email}</p> : null}
        </div>
        <ContactForm />
      </div>
    </PageShell>
  );
}
