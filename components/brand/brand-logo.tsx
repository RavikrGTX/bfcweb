import Image from "next/image";
import { BRAND } from "@/lib/gym/brand";
import { cn } from "@/lib/utils";

export function BrandLogo({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={BRAND.logo}
      alt="Brutal Fight Club"
      width={160}
      height={160}
      priority={priority}
      className={cn("h-10 w-10 rounded-full object-cover md:h-11 md:w-11", className)}
    />
  );
}
