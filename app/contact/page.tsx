import { PageShell, PageTitle } from "@/components/layout/page-shell";
import { buttonVariants } from "@/components/ui/button";
import { getSite } from "@/lib/gym/site";
import { localBusinessJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";

export const metadata = pageMetadata({
  title: "Contact & Venue",
  description: "Visit Brutal Fight Club in Hyderabad. Boxing, strength, and serious combat training.",
  path: "/contact",
});

export default function ContactPage() {
  const site = getSite();
  const phoneDigits = site.phone?.replace(/\s+/g, "") ?? "919032274069";
  const whatsappUrl = `https://wa.me/${phoneDigits.replace("+", "")}?text=${encodeURIComponent(
    "Hi BFC, I have an inquiry regarding training and memberships.",
  )}`;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    "Brutal Fight Club, Sri Sai Shivani Complex, Kamala Nagar, Hyderabad",
  )}`;

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessJsonLd(site)),
        }}
      />
      <PageTitle description="Reach out directly to our team via WhatsApp, phone, or email. Or drop in during training hours.">
        Venue & Contact
      </PageTitle>

      <div className="grid gap-10 md:grid-cols-2 md:gap-14">
        {/* Venue Information */}
        <div className="space-y-6">
          <div className="panel-glow rounded-3xl border border-white/10 p-6 sm:p-8">
            <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
              Location & Hours
            </h2>

            <div className="mt-6 space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white">
                  <MapPin className="size-5" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-white">Facility Address</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {site.address}
                  </p>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    <Navigation className="size-3.5" />
                    Open in Google Maps
                  </a>
                </div>
              </div>

              <div className="border-t border-white/10 pt-5 flex items-start gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white">
                  <Clock className="size-5" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-white">Training Hours</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {site.hours}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Direct Connect Options */}
        <div className="space-y-4">
          {/* WhatsApp Primary Card */}
          <div className="group relative overflow-hidden rounded-3xl border border-[#25D366]/30 bg-gradient-to-br from-[#25D366]/15 via-black/80 to-black p-6 sm:p-8 shadow-[0_0_40px_-15px_rgba(37,211,102,0.3)] transition-all hover:border-[#25D366]/50">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366]/20 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#25D366] uppercase">
                <span className="size-1.5 rounded-full bg-[#25D366] animate-pulse" />
                Fastest Response
              </span>
              <span className="text-xs text-muted-foreground">Direct Chat</span>
            </div>

            <div className="mt-4 flex items-center gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#25D366] text-black">
                <svg className="size-7 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">Chat on WhatsApp</h3>
                <p className="text-xs text-white/70">Quick questions, timings, and training details.</p>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "lg" }),
                "mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] text-black font-semibold hover:bg-[#20bd5a]",
              )}
            >
              <span>Message on WhatsApp</span>
              <ArrowUpRight className="size-4" />
            </a>
          </div>

          {/* Call Direct Card */}
          <div className="surface-glow rounded-3xl border border-white/10 p-6 transition-all hover:border-white/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <div className="flex size-11 items-center justify-center rounded-2xl bg-white/10 text-white">
                  <Phone className="size-5" />
                </div>
                <div>
                  <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Phone</h3>
                  <p className="text-base font-semibold text-white">{site.phone}</p>
                </div>
              </div>
              {site.phone ? (
                <a
                  href={`tel:${phoneDigits}`}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "rounded-full border-white/20 hover:bg-white hover:text-black",
                  )}
                >
                  Call Now
                </a>
              ) : null}
            </div>
          </div>

          {/* Email Direct Card */}
          <div className="surface-glow rounded-3xl border border-white/10 p-6 transition-all hover:border-white/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <div className="flex size-11 items-center justify-center rounded-2xl bg-white/10 text-white">
                  <Mail className="size-5" />
                </div>
                <div>
                  <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Email</h3>
                  <p className="text-sm font-semibold text-white break-all">{site.email}</p>
                </div>
              </div>
              {site.email ? (
                <a
                  href={`mailto:${site.email}?subject=Inquiry%20-%20Brutal%20Fight%20Club`}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "rounded-full border-white/20 hover:bg-white hover:text-black",
                  )}
                >
                  Email Us
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
