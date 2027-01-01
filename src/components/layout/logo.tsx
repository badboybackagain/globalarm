import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Logo({
  reversed = false,
  className,
}: {
  reversed?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      className="inline-block shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <Image
        src={
          reversed
            ? "/brand/globalarm-logo-reversed.svg"
            : "/brand/globalarm-logo.svg"
        }
        alt={`${siteConfig.name}, home`}
        width={147}
        height={48}
        unoptimized
        loading="eager"
        className={cn("h-11 w-auto", className)}
      />
    </Link>
  );
}
