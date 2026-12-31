import Link from "next/link";
import type { ReactNode } from "react";

import { Photo } from "@/components/ui/photo";
import type { PhotoKey } from "@/content/photos";
import { cn } from "@/lib/utils";

export type HeaderLayout = "split" | "ink" | "band";

function Trail({
  trail,
  ink,
}: {
  trail: { href: string; label: string }[];
  ink: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap gap-x-2 text-base">
        {trail.map((item, index) => (
          <li key={item.href} className="flex gap-x-2">
            {index > 0 && <span aria-hidden="true">/</span>}
            <Link
              href={item.href}
              className={cn(
                "underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2",
                ink
                  ? "text-surface-ink-muted focus-visible:outline-highlight"
                  : "text-link focus-visible:outline-ring",
              )}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * Three openings for inner pages. `split` sets the photograph beside the
 * heading, `ink` does so on ocean, and `band` runs it wide underneath.
 */
export function PageHeader({
  title,
  intro,
  photo,
  layout = "split",
  trail,
  children,
}: {
  title: string;
  intro: string;
  photo?: PhotoKey;
  layout?: HeaderLayout;
  trail?: { href: string; label: string }[];
  children?: ReactNode;
}) {
  const ink = layout === "ink";
  const text = (
    <>
      {trail && <Trail trail={trail} ink={ink} />}
      <h1 className="text-title">{title}</h1>
    </>
  );
  const lead = (
    <>
      <p
        className={cn(
          "text-lg leading-relaxed",
          ink ? "text-surface-ink-muted" : "text-muted-foreground",
        )}
      >
        {intro}
      </p>
      {children && <div className="mt-8">{children}</div>}
    </>
  );

  // The photograph starts on the page margin and runs off the right edge.
  if (!photo || layout === "band") {
    return (
      <header>
        <div className="mx-auto grid max-w-page gap-x-10 gap-y-8 px-gutter pt-12 pb-14 lg:grid-cols-12 lg:pt-20 lg:pb-20">
          <div className="lg:col-span-7">{text}</div>
          <div className="self-end lg:col-span-4 lg:col-start-9">{lead}</div>
        </div>
        {photo && (
          <div className="pl-[calc(max(0px,(100vw-var(--container-page))/2)+var(--page-gutter))]">
            <Photo
              name={photo}
              decorative
              lead
              sizes="95vw"
              className="aspect-[4/3] sm:aspect-[21/9] sm:max-h-[36rem] sm:w-full"
            />
          </div>
        )}
      </header>
    );
  }

  return (
    <header
      className={cn(
        "overflow-clip",
        ink && "bg-surface-ink text-surface-ink-foreground",
      )}
    >
      <div className="mx-auto grid max-w-page gap-x-16 gap-y-10 pt-12 lg:min-h-[34rem] lg:grid-cols-12 lg:pt-0">
        <div className="px-gutter lg:col-span-7 lg:self-center lg:py-20 lg:pr-0">
          {text}
          <div className="mt-7 max-w-xl">{lead}</div>
        </div>
        <div className="pl-gutter lg:col-span-5 lg:mr-[min(0px,calc((var(--container-page)-100vw)/2))] lg:pl-0">
          <Photo
            name={photo}
            decorative
            lead
            sizes="(min-width: 64rem) 40vw, 95vw"
            className="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[38rem]"
          />
        </div>
      </div>
    </header>
  );
}
