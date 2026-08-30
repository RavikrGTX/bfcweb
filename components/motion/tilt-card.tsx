"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";

export function TiltCard({
  children,
  className,
  innerClassName,
  intensity = 7,
}: {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  intensity?: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  function reset() {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    el.style.setProperty("--tilt-x", `${(0.5 - py) * intensity}deg`);
    el.style.setProperty("--tilt-y", `${(px - 0.5) * intensity}deg`);
    el.style.setProperty("--spot-x", `${px * 100}%`);
    el.style.setProperty("--spot-y", `${py * 100}%`);
  }

  return (
    <div className={cn("[perspective:900px]", className)}>
      <div
        ref={cardRef}
        className={cn("tilt-card relative h-full overflow-hidden rounded-2xl", innerClassName)}
        onPointerMove={onPointerMove}
        onPointerLeave={reset}
      >
        {children}
        <div
          className={cn(
            "tilt-shine pointer-events-none absolute inset-0 rounded-2xl",
            innerClassName,
          )}
        />
      </div>
    </div>
  );
}
