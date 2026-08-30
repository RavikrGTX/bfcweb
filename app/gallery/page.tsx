import { PageShell, PageTitle } from "@/components/layout/page-shell";
import { GALLERY_IMAGES } from "@/lib/gym/brand";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Gallery",
  description: "Inside Brutal Fight Club, Hyderabad.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <PageShell>
      <PageTitle description="The ring, the bags, the floor.">Gallery</PageTitle>
      <div className="columns-1 gap-3 sm:columns-2 md:columns-3">
        {GALLERY_IMAGES.map((image) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={image.src}
            src={image.src}
            alt={image.alt}
            className="mb-3 w-full break-inside-avoid rounded-xl object-cover"
          />
        ))}
      </div>
    </PageShell>
  );
}
