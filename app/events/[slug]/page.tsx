import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CmsImage } from "@/components/content/cms-image";
import { PageShell } from "@/components/layout/page-shell";
import { getEventBySlug, getEvents, getSite } from "@/lib/cms/queries";
import { formatEventDate, formatEventTime } from "@/lib/format";
import { sportsEventJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const result = await getEvents();
  if (result.status !== "success") return [];
  return result.data.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) return { title: "Event" };
  return pageMetadata({
    title: event.title,
    description: event.description,
    path: `/events/${event.slug}`,
    image: event.coverImageUrl,
  });
}

export default async function EventDetailPage({ params }: Props) {
  const { slug } = await params;
  const site = getSite();
  const event = await getEventBySlug(slug);
  if (!event) notFound();

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(sportsEventJsonLd(event)),
        }}
      />
      <p className="text-xs tracking-[0.28em] text-muted-foreground uppercase">
        {site.name}
      </p>
      <h1 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight break-words sm:text-4xl md:text-6xl">
        {event.title}
      </h1>
      <p className="mt-4 text-[15px] leading-relaxed break-words text-muted-foreground">
        {formatEventDate(event.startsAt)} · {formatEventTime(event.startsAt)}
        {event.location ? ` · ${event.location}` : ""}
      </p>
      <div className="mt-10 overflow-hidden rounded-2xl">
        <CmsImage
          src={event.coverImageUrl}
          alt={event.title}
          className="aspect-[4/3] sm:aspect-[16/9]"
          priority
          sizes="100vw"
        />
      </div>
      <p className="mt-10 max-w-2xl text-[17px] leading-relaxed text-muted-foreground">
        {event.description}
      </p>
      {event.galleryUrls.length > 0 ? (
        <div className="mt-12 grid gap-3 sm:grid-cols-2">
          {event.galleryUrls.map((url) => (
            <div key={url} className="overflow-hidden rounded-xl">
              <CmsImage src={url} alt="" className="aspect-[4/3]" />
            </div>
          ))}
        </div>
      ) : null}
    </PageShell>
  );
}
