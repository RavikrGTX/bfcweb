import Image from "next/image";
import Link from "next/link";
import { FeaturedEvent } from "@/components/content/event-card";
import { SectionHeading } from "@/components/content/section-heading";
import { HomeHero } from "@/components/home/home-hero";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import { TiltCard } from "@/components/motion/tilt-card";
import { buttonVariants } from "@/components/ui/button";
import { getFeaturedEvent, getSite } from "@/lib/cms/queries";
import { BRAND, GALLERY_IMAGES } from "@/lib/gym/brand";
import { PROGRAMS } from "@/lib/gym/programs";
import { localBusinessJsonLd } from "@/lib/json-ld";
import { cn } from "@/lib/utils";

export default async function HomePage() {
  const [site, featured] = await Promise.all([
    Promise.resolve(getSite()),
    getFeaturedEvent(),
  ]);

  const heroEvent = featured.status === "success" ? featured.data : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessJsonLd(site)),
        }}
      />

      <HomeHero event={heroEvent} gymName={site.name} city={site.city} />

      <Container className="space-y-16 py-12 sm:space-y-20 sm:py-16 md:space-y-28 md:py-24">
        {featured.status === "success" ? (
          <Reveal>
            <section className="section-wash">
              <SectionHeading eyebrow="Events" title="Upcoming fight night" />
              <FeaturedEvent event={featured.data} />
            </section>
          </Reveal>
        ) : null}

        <Reveal>
          <section className="section-wash section-wash-right">
            <SectionHeading eyebrow="Training" title="The floor" />
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {PROGRAMS.map((program) => (
                <TiltCard key={program.slug}>
                  <Link
                    href="/programs"
                    className="group relative isolate block overflow-hidden"
                  >
                    <Image
                      src={program.image}
                      alt={program.name}
                      width={900}
                      height={1100}
                      className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.05] md:aspect-[4/5]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <h3 className="text-xl font-semibold">{program.name}</h3>
                      <p className="mt-1 text-sm text-white/75">{program.summary}</p>
                    </div>
                  </Link>
                </TiltCard>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <TiltCard>
            <section className="surface-glow grid items-center overflow-hidden border border-white/10 md:grid-cols-2">
              <div className="relative min-h-[220px] sm:min-h-[320px] md:min-h-[420px]">
                <Image
                  src={BRAND.bags}
                  alt="BFC heavy bags"
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="panel-glow px-5 py-8 sm:px-6 sm:py-10 md:px-10">
                <p className="text-[11px] tracking-[0.28em] text-muted-foreground uppercase">
                  Hyderabad
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">
                  Built for boxers. Equipped like a real gym.
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                  Ring, bags, strength, cardio. Same dark floor you see at fight night.
                </p>
                <Link
                  href="/about"
                  className="mt-8 inline-block text-sm text-white underline-offset-4 hover:underline"
                >
                  About the gym
                </Link>
              </div>
            </section>
          </TiltCard>
        </Reveal>

        <Reveal>
          <section className="section-wash">
            <SectionHeading eyebrow="Gallery" title="Inside BFC" />
            <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-3">
              {GALLERY_IMAGES.slice(0, 6).map((image, index) => (
                <TiltCard
                  key={image.src}
                  className={index === 0 ? "col-span-2 h-full md:row-span-2" : "h-full"}
                  innerClassName="rounded-xl"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={index === 0 ? 1600 : 800}
                    height={index === 0 ? 1200 : 600}
                    className={cn(
                      "w-full object-cover",
                      index === 0
                        ? "aspect-[4/3] h-full min-h-[180px] sm:min-h-[240px] md:min-h-[420px]"
                        : "aspect-[4/3]",
                    )}
                  />
                </TiltCard>
              ))}
            </div>
            <Link
              href="/gallery"
              className="mt-6 inline-block text-sm text-muted-foreground hover:text-white"
            >
              Full gallery
            </Link>
          </section>
        </Reveal>

        <Reveal>
          <section className="section-wash section-wash-right">
          <TiltCard innerClassName="rounded-3xl">
            <section className="relative isolate min-h-[280px] overflow-hidden">
              <Image
                src={BRAND.machines}
                alt=""
                fill
                className="object-cover"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-black/60" />
              <div className="hero-red-soft absolute inset-0" />
              <div className="relative z-10 px-4 py-12 text-center sm:px-6 sm:py-16 md:px-12 md:py-20">
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">
                  Walk in, ready to work.
                </h2>
                <p className="mx-auto mt-4 max-w-md text-[15px] text-white/75">
                  Membership and fight-night tickets start at the desk.
                </p>
                <Link
                  href="/join"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "mt-8 h-11 w-full max-w-xs rounded-full px-8 sm:w-auto",
                  )}
                >
                  Join the gym
                </Link>
              </div>
            </section>
          </TiltCard>
          </section>
        </Reveal>
      </Container>
    </>
  );
}
