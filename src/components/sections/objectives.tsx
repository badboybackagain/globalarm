"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

import { useRotation } from "@/components/sections/use-rotation";
import { Arrow } from "@/components/ui/arrow";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export type ObjectiveView = {
  id: string;
  label: string;
  question: string;
  body: string;
  first: string;
  links: { href: string; label: string; summary: string }[];
};

const INTERVAL = 3000;
/** Long enough to cross other rows on the way to the panel without choosing them. */
const HOVER_DELAY = 100;

export function ObjectivesTabs({
  objectives,
}: {
  objectives: ObjectiveView[];
}) {
  const [active, setActive] = useState(objectives[0].id);
  const next = useCallback(
    () =>
      setActive((current) => {
        const index = objectives.findIndex(({ id }) => id === current);
        return objectives[(index + 1) % objectives.length].id;
      }),
    [objectives],
  );
  const rotation = useRotation({
    step: active,
    next,
    delay: INTERVAL,
  });

  const hover = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(hover.current), []);

  return (
    <div {...rotation} data-objectives>
      <Tabs
        value={active}
        onValueChange={(id) => {
          // A click or key press wins over a hover still waiting to take effect.
          clearTimeout(hover.current);
          setActive(id);
        }}
        orientation="vertical"
        className="grid gap-y-5 lg:grid-cols-12 lg:gap-x-10"
      >
        <TabsList
          aria-label="Business objectives"
          className="grid auto-rows-fr lg:col-span-5"
        >
          {objectives.map((objective) => (
            <TabsTrigger
              key={objective.id}
              value={objective.id}
              onPointerEnter={(event) => {
                if (event.pointerType === "touch") return;
                hover.current = setTimeout(
                  () => setActive(objective.id),
                  HOVER_DELAY,
                );
              }}
              onPointerLeave={() => clearTimeout(hover.current)}
              className="group relative flex min-h-11 w-full cursor-pointer items-center py-1.5 pl-[1.3em] text-left text-[clamp(1.25rem,0.98rem+1.05vw,1.75rem)] leading-tight font-medium tracking-[-0.03em] text-muted-foreground transition-colors duration-(--duration-fast) hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring data-active:text-foreground"
            >
              {/* The arrow's column is always there, so nothing shifts sideways. */}
              <Arrow className="absolute left-0 size-[0.72em] -translate-x-1 translate-y-1 text-highlight opacity-0 transition-[opacity,translate] duration-(--duration-fast) ease-standard group-data-active:translate-0 group-data-active:opacity-100 motion-reduce:transition-none" />
              {objective.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {/* All panels share one cell, so the tallest sets a height that never changes. */}
        <div className="grid bg-card lg:col-span-7">
          {objectives.map((objective) => {
            const current = objective.id === active;
            return (
              <TabsContent
                key={objective.id}
                value={objective.id}
                keepMounted
                // `hidden` would take the panel out of the layout. Invisible content
                // is equally out of reach for the keyboard and screen readers.
                render={(props) => <div {...props} hidden={undefined} />}
                className={cn(
                  "p-5 [grid-area:1/1] focus-visible:outline-2 focus-visible:outline-ring sm:p-7 lg:p-8",
                  // The old text goes at once and the new text eases in. They never mix.
                  current
                    ? "transition-[opacity,translate] duration-(--duration-base) ease-entrance motion-reduce:transition-opacity"
                    : "invisible translate-y-2.5 opacity-0 motion-reduce:translate-y-0",
                )}
              >
                <h3 className="text-subheading">{objective.question}</h3>
                <p className="mt-3 max-w-prose text-muted-foreground">
                  {objective.body}
                </p>
                <p className="mt-4 max-w-prose border-l-2 border-highlight pl-4">
                  <strong className="font-bold">A sensible first step.</strong>{" "}
                  {objective.first}
                </p>
                <ul className="mt-5 border-t">
                  {objective.links.map((link) => (
                    <li key={link.href} className="border-b">
                      <Link
                        href={link.href}
                        className="group/link flex items-center justify-between gap-6 py-2.5 focus-visible:outline-2 focus-visible:outline-ring"
                      >
                        <span>
                          <span className="block font-bold transition-colors duration-(--duration-fast) group-hover/link:text-link">
                            {link.label}
                          </span>
                          <span className="block text-caption text-muted-foreground">
                            {link.summary}
                          </span>
                        </span>
                        <Arrow className="text-link transition-transform duration-(--duration-fast) ease-standard group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </TabsContent>
            );
          })}
        </div>
      </Tabs>
    </div>
  );
}
