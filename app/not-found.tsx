import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { PageShell } from "@/components/layout/page-shell";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <PageShell className="text-center">
      <h1 className="text-4xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-4 text-muted-foreground">That URL is not on the public site.</p>
      <Link href="/" className={cn(buttonVariants(), "mt-8 rounded-full")}>
        Home
      </Link>
    </PageShell>
  );
}
