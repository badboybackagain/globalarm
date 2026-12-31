import { Logo } from "@/components/layout/logo";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { DesktopNav } from "@/components/layout/desktop-nav";
import { ButtonLink } from "@/components/ui/button-link";
import { expertiseNav, mainNav } from "@/config/navigation";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-background">
      <div className="mx-auto flex h-19 max-w-page items-center justify-between px-gutter">
        <Logo />
        <div className="hidden items-center gap-4 lg:flex">
          <DesktopNav expertise={expertiseNav} links={mainNav} />
          <ButtonLink
            href="/contact"
            className="min-h-11 [&_[data-arrow]]:w-11"
          >
            Discuss your requirement
          </ButtonLink>
        </div>
        <MobileMenu expertise={expertiseNav} links={mainNav} />
      </div>
    </header>
  );
}
