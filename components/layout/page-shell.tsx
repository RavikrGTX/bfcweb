import type { ReactNode } from "react";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export function PageShell({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <Container className={cn("pt-24 pb-16 sm:pt-28 sm:pb-20 md:pt-32 md:pb-28", className)}>
      <Reveal>{children}</Reveal>
    </Container>
  );
}

export function PageTitle({
  eyebrow,
  children,
  description,
}: {
  eyebrow?: string;
  children: ReactNode;
  description?: string;
}) {
  return (
    <header className="mb-10 max-w-2xl md:mb-14">
      {eyebrow ? (
        <p className="mb-3 text-xs font-medium tracking-[0.28em] text-muted-foreground uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h1 className="text-3xl font-semibold tracking-tight break-words sm:text-4xl md:text-5xl">{children}</h1>
      {description ? (
        <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{description}</p>
      ) : null}
    </header>
  );
}
