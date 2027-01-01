import Link from "next/link";
import type { ReactNode } from "react";

import { Photo } from "@/components/ui/photo";
import type { PhotoKey } from "@/content/photos";
import { cn } from "@/lib/utils";

const tones = {
  paper: "",
  mist: "bg-surface-mist",
  ink: "bg-surface-ink surface-dark",
  deep: "bg-surface-deep surface-dark",
  teal: "bg-surface-teal surface-dark",
} as const;

export type HeaderTone = keyof typeof tones;
export const isDark = (tone: HeaderTone) => tones[tone].includes("dark");

function Trail({ trail }: { trail: { href: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol className="flex flex-wrap gap-x-2 text-base">
        {trail.map((item, index) => (
          <li key={item.href} className="flex gap-x-2">
            {index > 0 && <span aria-hidden="true">/</span>}
            <Link
              href={item.href}
              className="text-link underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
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
 * Opening of every inner page. With a photograph it sets the two side by side,
 * and the photograph runs off the right edge. `wide` runs it underneath instead.
 */
export function PageHeader({
  title,
  tagline,
  intro,
  photo,
  tone = "paper",
  wide = false,
  trail,
  children,
}: {
  title: string;
  tagline?: string;
  intro: string;
  photo?: PhotoKey;
  tone?: HeaderTone;
  wide?: boolean;
  trail?: { href: string; label: string }[];
  children?: ReactNode;
}) {
  const text = (
    <>
      {trail && <Trail trail={trail} />}
      <h1 className="text-title">{title}</h1>
      {tagline && (
        <p className="mt-4 text-[clamp(1.25rem,1.1rem+0.6vw,1.625rem)] leading-snug font-medium tracking-[-0.02em] text-link">
          {tagline}
        </p>
      )}
    </>
  );
  const lead = (
    <>
      <p className="text-lg leading-relaxed text-muted-foreground">{intro}</p>
      {children && <div className="mt-7">{children}</div>}
    </>
  );

  if (!photo || wide) {
    return (
      <header className={tones[tone]}>
        <div className="mx-auto grid max-w-page items-end gap-x-10 gap-y-6 px-gutter pt-10 pb-10 lg:grid-cols-12 lg:pt-14 lg:pb-12">
          <div className="lg:col-span-7">{text}</div>
          <div className="lg:col-span-4 lg:col-start-9">{lead}</div>
        </div>
        {photo && (
          <div className="pl-[calc(max(0px,(100vw-var(--container-page))/2)+var(--page-gutter))]">
            <Photo
              name={photo}
              decorative
              lead
              sizes="95vw"
              className="aspect-[16/10] [--notch:clamp(2.5rem,6vw,6rem)] sm:aspect-auto sm:h-[clamp(18rem,30vw,27rem)]"
            />
          </div>
        )}
      </header>
    );
  }

  return (
    <header className={cn("overflow-clip", tones[tone])}>
      <div className="mx-auto grid max-w-page gap-x-16 gap-y-9 pt-10 lg:min-h-[31rem] lg:grid-cols-12 lg:pt-0">
        <div className="px-gutter lg:col-span-7 lg:self-center lg:py-14 lg:pr-0">
          {text}
          <div className="mt-5 max-w-xl">{lead}</div>
        </div>
        <div className="pl-gutter lg:col-span-5 lg:mr-[min(0px,calc((var(--container-page)-100vw)/2))] lg:pl-0">
          <Photo
            name={photo}
            decorative
            lead
            sizes="(min-width: 64rem) 40vw, 95vw"
            className="aspect-[16/10] [--notch:clamp(3rem,7vw,6.5rem)] lg:aspect-auto lg:h-full lg:min-h-[31rem]"
          />
        </div>
      </div>
    </header>
  );
}
