import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main
      id="main"
      className="mx-auto grid min-h-[70svh] max-w-page content-center px-gutter py-section"
    >
      <h1 className="max-w-[12em] text-title">This page is not here</h1>
      <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
        The address may have changed. Our areas of advice are all listed in one
        place.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/services">See all expertise</ButtonLink>
        <ButtonLink href="/" tone="outline">
          Go to the homepage
        </ButtonLink>
      </div>
    </main>
  );
}
