import Link from "next/link";
import { CmsImage } from "@/components/content/cms-image";
import { TiltCard } from "@/components/motion/tilt-card";
import { buttonVariants } from "@/components/ui/button";
import { formatEventDate, formatEventTime } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { PublicEvent } from "@/types/cms";

function eventMeta(event: PublicEvent) {
  const when = `${formatEventDate(event.startsAt)} · ${formatEventTime(event.startsAt)}`;
  return event.location ? `${when} · ${event.location}` : when;
}

export function EventCard({ event }: { event: PublicEvent }) {
  return (
    <TiltCard className="h-full">
      <article className="surface-glow flex h-full flex-col border border-white/10">
        <div className="overflow-hidden">
          <CmsImage
            src={event.coverImageUrl}
            alt={event.title}
            className="aspect-[16/10] transition duration-500"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
        <div className="flex flex-1 flex-col p-5 md:p-6">
          <h3 className="text-xl font-semibold tracking-tight break-words">{event.title}</h3>
          <p className="mt-2 text-sm leading-relaxed break-words text-muted-foreground">{eventMeta(event)}</p>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
            {event.description}
          </p>
          <Link
            href={`/events/${event.slug}`}
            className={cn(buttonVariants({ variant: "outline" }), "mt-6 w-fit rounded-full")}
          >
            View event
          </Link>
        </div>
      </article>
    </TiltCard>
  );
}

export function FeaturedEvent({ event }: { event: PublicEvent }) {
  return (
    <article className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
      <TiltCard>
        <CmsImage
          src={event.coverImageUrl}
          alt={event.title}
          className="aspect-[4/3]"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      </TiltCard>
      <div className="panel-glow rounded-2xl p-6 md:p-8">
        <h3 className="text-2xl font-semibold tracking-tight break-words sm:text-3xl md:text-4xl">{event.title}</h3>
        <p className="mt-4 text-[15px] text-muted-foreground">
          {formatEventDate(event.startsAt)} · {formatEventTime(event.startsAt)}
        </p>
        {event.location ? (
          <p className="mt-2 text-[15px] text-muted-foreground">{event.location}</p>
        ) : null}
        <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted-foreground">
          {event.description}
        </p>
        <Link
          href={`/events/${event.slug}`}
          className={cn(buttonVariants(), "mt-8 rounded-full px-6")}
        >
          View event
        </Link>
      </div>
    </article>
  );
}
