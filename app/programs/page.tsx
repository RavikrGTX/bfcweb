import Image from "next/image";
import { PageShell, PageTitle } from "@/components/layout/page-shell";
import { PROGRAMS } from "@/lib/gym/programs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Programs",
  description: "Boxing, fight prep, and strength at Brutal Fight Club.",
  path: "/programs",
});

export default function ProgramsPage() {
  return (
    <PageShell>
      <PageTitle description="How the floor is used.">Programs</PageTitle>
      <div className="grid gap-5 md:grid-cols-3">
        {PROGRAMS.map((program) => (
          <article
            key={program.slug}
            className="surface-glow overflow-hidden rounded-2xl border border-white/10"
          >
            <Image
              src={program.image}
              alt={program.name}
              width={900}
              height={700}
              className="aspect-[16/11] w-full object-cover"
            />
            <div className="p-6">
              <h2 className="text-lg font-medium">{program.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {program.summary}
              </p>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
