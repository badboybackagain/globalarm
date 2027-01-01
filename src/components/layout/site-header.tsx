import Link from "next/link";

import { DesktopNav } from "@/components/layout/desktop-nav";
import { HeaderFrame } from "@/components/layout/header-frame";
import { Logo } from "@/components/layout/logo";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { Arrow } from "@/components/ui/arrow";
import { expertiseNav, expertisePhotos, mainNav } from "@/config/navigation";

export function SiteHeader() {
  return (
    <HeaderFrame>
      <div className="mx-auto flex h-full max-w-page items-stretch justify-between pl-gutter">
        <div className="flex items-center">
          <Logo />
        </div>
        <div className="hidden items-stretch lg:flex">
          <DesktopNav
            expertise={expertiseNav}
            photos={expertisePhotos}
            links={mainNav}
          />
          {/* Runs to the screen edge at any width, as the hero arrow does. */}
          <Link
            href="/contact"
            className="group relative -mt-4 mr-[min(0px,calc((var(--container-page)-100vw)/2))] -mb-px ml-4 flex items-center overflow-hidden bg-primary pt-4 pr-gutter pl-7 font-bold text-primary-foreground transition-colors duration-(--duration-base) hover:text-highlight-foreground focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-highlight xl:ml-7"
          >
            <span
              aria-hidden="true"
              className="arrow-fill absolute inset-0 bg-highlight"
            />
            <span className="relative flex items-center gap-4 whitespace-nowrap">
              Discuss your requirement
              <Arrow className="text-highlight transition-[color,translate] duration-(--duration-base) ease-standard group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-current" />
            </span>
          </Link>
        </div>
        <MobileMenu expertise={expertiseNav} links={mainNav} />
      </div>
    </HeaderFrame>
  );
}
