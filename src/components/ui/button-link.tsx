import Link from "next/link";
import type { ComponentProps } from "react";

import { Arrow } from "@/components/ui/arrow";
import { cn } from "@/lib/utils";

const tones = {
  ink: "bg-primary text-primary-foreground hover:bg-surface-deep [&_[data-arrow]]:bg-highlight [&_[data-arrow]]:text-highlight-foreground",
  emerald:
    "bg-highlight text-highlight-foreground hover:bg-background [&_[data-arrow]]:bg-background [&_[data-arrow]]:text-foreground",
  inkOnColor:
    "bg-primary text-primary-foreground hover:bg-surface-deep [&_[data-arrow]]:bg-background [&_[data-arrow]]:text-foreground",
  outline: "text-foreground ring-1 ring-input ring-inset hover:bg-surface-mist",
  outlineInk:
    "text-surface-ink-foreground ring-1 ring-surface-ink-muted ring-inset hover:bg-surface-ink-border",
} as const;

export const buttonStyle = (tone: keyof typeof tones, className?: string) =>
  cn(
    "group/button inline-flex min-h-13 items-stretch text-base font-bold transition-[background-color,translate,scale] duration-(--duration-fast) focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring active:scale-[0.985]",
    tones[tone],
    className,
  );

export function ButtonLabel({
  children,
  arrow = true,
}: {
  children: React.ReactNode;
  arrow?: boolean;
}) {
  return (
    <>
      <span className="flex items-center px-6 py-3">{children}</span>
      {arrow && (
        <span
          data-arrow
          className="grid w-13 shrink-0 place-items-center overflow-hidden"
        >
          <Arrow className="transition-transform duration-(--duration-base) ease-standard group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5" />
        </span>
      )}
    </>
  );
}

export function ButtonLink({
  tone = "ink",
  className,
  children,
  ...props
}: ComponentProps<typeof Link> & { tone?: keyof typeof tones }) {
  const solid = !tone.startsWith("outline");
  return (
    <Link className={buttonStyle(tone, className)} {...props}>
      <ButtonLabel arrow={solid}>{children}</ButtonLabel>
    </Link>
  );
}
