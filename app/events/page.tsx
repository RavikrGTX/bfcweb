import { EventCard } from "@/components/content/event-card";
import { CmsSection } from "@/components/content/cms-section";
import { PageShell, PageTitle } from "@/components/layout/page-shell";
import { getEvents } from "@/lib/cms/queries";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Events",
  description: "Fight nights, workshops, and gym events at Brutal Fight Club.",
  path: "/events",
});

export default async function EventsPage() {
  const events = await getEvents();

  return (
    <PageShell>
      <PageTitle description="Fight nights and gym events. Live list comes from the CMS.">
        Events
      </PageTitle>
      <CmsSection
        result={events}
        emptyTitle="No events"
        emptyDescription="Upcoming fight nights will list here when published."
      >
        {(items) => (
          <div className="grid gap-5 md:grid-cols-2">
            {items.map((event) => (
              <EventCard key={event.slug} event={event} />
            ))}
          </div>
        )}
      </CmsSection>
    </PageShell>
  );
}
