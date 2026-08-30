import Image from "next/image";
import { cn } from "@/lib/utils";

function canOptimize(url: string) {
  try {
    const host = new URL(url).hostname;
    return host === "images.unsplash.com" || host.endsWith(".supabase.co");
  } catch {
    return false;
  }
}

export function CmsImage({
  src,
  alt,
  className,
  sizes = "100vw",
  priority = false,
}: {
  src: string | null | undefined;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  if (!src) {
    return (
      <div
        className={cn(
          "flex aspect-video items-center justify-center bg-muted text-sm text-muted-foreground",
          className,
        )}
      >
        Image unavailable
      </div>
    );
  }

  if (!canOptimize(src)) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt={alt} className={cn("h-full w-full object-cover", className)} />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={1600}
      height={900}
      sizes={sizes}
      priority={priority}
      className={cn("h-full w-full object-cover", className)}
    />
  );
}
