"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { BrandLogo } from "@/components/brand/brand-logo";
import { Container } from "@/components/layout/container";
import { HEADER_LINKS, NAV_LINKS } from "@/lib/nav";
import { cn } from "@/lib/utils";

type Indicator = { left: number; width: number; opacity: number };

export function SiteHeader({ gymName }: { gymName: string }) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 pt-[max(0.75rem,env(safe-area-inset-top))]">
      <Container>
        <div className="flex h-12 min-w-0 items-center rounded-full bg-black/55 px-1.5 pl-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] backdrop-blur-xl sm:h-14 sm:px-2 sm:pl-3 md:h-[60px] md:pl-4">
          <Link
            href="/"
            className="flex min-w-0 shrink-0 items-center gap-2"
            aria-label={`${gymName} home`}
          >
            <BrandLogo priority className="h-8 w-8 sm:h-10 sm:w-10 md:h-11 md:w-11" />
            <span className="hidden text-[13px] font-semibold tracking-[0.28em] text-white sm:inline">
              BFC
            </span>
          </Link>

          <div className="ml-auto flex min-w-0 items-center gap-1">
            <DesktopNav />
            <Link
              href="/join"
              className={cn(
                buttonVariants({ size: "sm" }),
                "hidden h-8 rounded-full bg-white px-3 text-xs font-medium text-black hover:bg-white/90 sm:inline-flex sm:h-9 sm:px-4 sm:text-[13px] xl:px-5",
              )}
            >
              Book Now
            </Link>
            <MobileMenu />
          </div>
        </div>
      </Container>
    </header>
  );
}

function MobileMenu() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="size-9 shrink-0 rounded-full xl:hidden"
            aria-label="Open menu"
          >
            <MenuIcon />
          </Button>
        }
      />
      <SheetContent
        side="right"
        className="w-[min(20rem,calc(100vw-1rem))] border-white/10 bg-black"
      >
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <BrandLogo className="h-9 w-9" />
            <span className="tracking-[0.28em]">BFC</span>
          </SheetTitle>
        </SheetHeader>
        <nav className="mt-6 flex flex-col gap-4 px-4" aria-label="Mobile">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-lg text-muted-foreground"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/join"
            onClick={() => setOpen(false)}
            className={cn(buttonVariants(), "rounded-full")}
          >
            Book Now
          </Link>
        </nav>
      </SheetContent>
    </Sheet>
  );
}

function DesktopNav() {
  const pathname = usePathname();
  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [indicator, setIndicator] = useState<Indicator>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const moveTo = useCallback((el: HTMLElement | null) => {
    const parent = listRef.current;
    if (!parent || !el) return;
    const parentBox = parent.getBoundingClientRect();
    const box = el.getBoundingClientRect();
    setIndicator({
      left: box.left - parentBox.left,
      width: box.width,
      opacity: 1,
    });
  }, []);

  const activeIndex = HEADER_LINKS.findIndex(
    (link) => pathname === link.href || pathname.startsWith(`${link.href}/`),
  );

  useEffect(() => {
    if (activeIndex >= 0) {
      moveTo(itemRefs.current[activeIndex]);
    } else {
      setIndicator((prev) => ({ ...prev, opacity: 0 }));
    }
  }, [activeIndex, moveTo, pathname]);

  return (
    <nav
      ref={listRef}
      aria-label="Primary"
      className="relative hidden min-w-0 items-center xl:flex"
      onMouseLeave={() => {
        if (activeIndex >= 0) {
          moveTo(itemRefs.current[activeIndex]);
        } else {
          setIndicator((prev) => ({ ...prev, opacity: 0 }));
        }
      }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute top-1/2 h-8 -translate-y-1/2 rounded-full bg-white/[0.12] transition-[left,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          left: indicator.left,
          width: indicator.width,
          opacity: indicator.opacity,
        }}
      />
      {HEADER_LINKS.map((link, index) => {
        const isActive = index === activeIndex;
        return (
          <Link
            key={link.href}
            href={link.href}
            ref={(node) => {
              itemRefs.current[index] = node;
            }}
            onMouseEnter={(event) => moveTo(event.currentTarget)}
            className={cn(
              "relative z-10 px-2.5 py-2 text-[13px] tracking-wide whitespace-nowrap transition-colors duration-200 2xl:px-3.5",
              isActive ? "text-white" : "text-[#d1d1d1] hover:text-white",
            )}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
