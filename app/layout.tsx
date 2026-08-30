import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getSite } from "@/lib/cms/queries";
import { pageMetadata } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export async function generateMetadata(): Promise<Metadata> {
  const site = getSite();
  return {
    ...pageMetadata({
      title: site.name,
      description: site.tagline,
      path: "/",
    }),
    title: {
      default: site.name,
      template: `%s · ${site.name}`,
    },
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3001",
    ),
    icons: {
      icon: "/brand/logo.jpg",
      apple: "/brand/logo.jpg",
    },
  };
}

export default async function RootLayout({
  children,
}: LayoutProps<"/">) {
  const site = getSite();

  return (
    <html lang="en" className={`${inter.variable} dark h-full`}>
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <SiteHeader gymName={site.name} />
        <main id="main" className="page-ambient flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
