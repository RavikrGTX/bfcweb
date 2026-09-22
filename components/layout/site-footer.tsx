import Link from "next/link";
import { BrandLogo } from "@/components/brand/brand-logo";
import { Container } from "@/components/layout/container";
import { getSite } from "@/lib/gym/site";
import { NAV_LINKS } from "@/lib/nav";

export async function SiteFooter() {
  const site = getSite();

  return (
    <footer className="border-t border-white/10 bg-gradient-to-t from-[#0a0000] to-black">
      <Container className="flex flex-col gap-10 py-12 md:flex-row md:items-start md:justify-between md:py-16">
        <div className="max-w-sm">
          <div className="flex items-center gap-3">
            <BrandLogo className="h-14 w-14" />
            <p className="text-sm font-semibold tracking-[0.28em]">BFC</p>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {site.tagline}
          </p>
          {site.email || site.phone ? (
            <p className="mt-4 text-sm break-words text-muted-foreground">
              {site.email ? (
                <a href={`mailto:${site.email}`} className="hover:text-white">
                  {site.email}
                </a>
              ) : null}
              {site.email && site.phone ? " · " : ""}
              {site.phone ? (
                <a
                  href={`tel:${site.phone.replace(/\s+/g, "")}`}
                  className="hover:text-white"
                >
                  {site.phone}
                </a>
              ) : null}
            </p>
          ) : null}
        </div>
        <nav
          aria-label="Footer"
          className="grid w-full grid-cols-2 gap-x-6 gap-y-3 text-sm text-muted-foreground sm:w-auto sm:gap-x-12"
        >
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-white">
              {link.label}
            </Link>
          ))}
          <Link href="/join" className="hover:text-white">
            Join
          </Link>
        </nav>
      </Container>
    </footer>
  );
}
