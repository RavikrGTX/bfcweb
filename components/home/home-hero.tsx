import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { BRAND } from "@/lib/gym/brand";
import { cn } from "@/lib/utils";

export function HomeHero({
  city,
}: {
  city: string;
}) {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden">
      <Image
        src={BRAND.hero}
        alt="Brutal Fight Club boxing ring"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="hero-red absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

      <Container className="relative z-10 flex w-full flex-col items-center px-4 py-24 text-center sm:px-5 md:py-32">
        <p className="text-sm tracking-wide text-white/75 md:text-[15px]">Welcome to</p>
        <h1 className="mt-3 max-w-4xl text-[clamp(2.2rem,10vw,5.5rem)] leading-[0.92] font-semibold tracking-tight text-white">
          Brutal Fight Club
        </h1>
        <p className="mt-5 max-w-md text-base text-white/80 sm:mt-6 sm:text-lg">
          Where warriors are built.
        </p>
        <p className="mt-3 text-sm text-white/55">{city}</p>
        <div className="mt-8 flex w-full max-w-sm flex-col items-stretch gap-3 sm:mt-10 sm:max-w-none sm:flex-row sm:justify-center">
          <Link
            href="/join"
            className={cn(buttonVariants({ size: "lg" }), "h-11 rounded-full px-6")}
          >
            Join the gym
          </Link>
          <Link
            href="/programs"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-11 rounded-full border-white/30 bg-black/30 px-6 text-white backdrop-blur-sm",
            )}
          >
            View programs
          </Link>
        </div>
      </Container>
    </section>
  );
}
