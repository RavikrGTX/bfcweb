import { JoinForm } from "@/components/forms/join-form";
import { PageShell, PageTitle } from "@/components/layout/page-shell";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Join",
  description: "Join Brutal Fight Club in Hyderabad. Boxing, strength, and serious combat training.",
  path: "/join",
});

const PERKS = [
  {
    title: "Full Gym Access",
    desc: "Boxing ring, heavy bags, cardio machines, and dedicated free weight areas.",
  },
  {
    title: "Coached Sessions",
    desc: "From beginners learning stance and footwork to fighters preparing for combat.",
  },
  {
    title: "Flexible Timings",
    desc: "Open Monday through Saturday from 6:00 AM to 10:00 PM.",
  },
  {
    title: "Direct Community",
    desc: "Train alongside disciplined members in a raw, focused fight club atmosphere.",
  },
];

export default function JoinPage() {
  return (
    <PageShell>
      <PageTitle description="Start your journey at Hyderabad's premier fight club. Fill out the inquiry below to get started.">
        Join the gym
      </PageTitle>

      <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
            Train with purpose.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Whether you want to build fight fitness, learn technical boxing, or step into the ring, BFC provides the coaches and equipment to reach your peak.
          </p>

          <div className="mt-8 space-y-6">
            {PERKS.map((perk) => (
              <div key={perk.title} className="flex gap-4">
                <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <span className="text-xs font-bold">✓</span>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-white">{perk.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{perk.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel-glow rounded-3xl border border-white/10 p-6 sm:p-8">
          <JoinForm />
        </div>
      </div>
    </PageShell>
  );
}
