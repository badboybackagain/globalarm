"use client";

import Link from "next/link";

import { Arrow } from "@/components/ui/arrow";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export type ObjectiveView = {
  id: string;
  label: string;
  question: string;
  body: string;
  first: string;
  links: { href: string; label: string; summary: string }[];
};

export function ObjectivesTabs({
  objectives,
}: {
  objectives: ObjectiveView[];
}) {
  return (
    <Tabs
      defaultValue={objectives[0].id}
      orientation="vertical"
      className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-10"
    >
      <TabsList
        aria-label="Business objectives"
        className="flex flex-col items-start lg:col-span-5 lg:justify-between"
      >
        {objectives.map((objective) => (
          <TabsTrigger
            key={objective.id}
            value={objective.id}
            className="group relative w-full py-2.5 text-left text-[clamp(1.375rem,1.1rem+1.2vw,2.125rem)] leading-[1.1] font-medium tracking-[-0.035em] text-muted-foreground transition-colors duration-(--duration-fast) hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring data-active:text-foreground"
          >
            <span className="inline-flex items-baseline transition-transform duration-(--duration-base) ease-standard group-data-active:translate-x-[1.1em] motion-reduce:transition-none">
              <Arrow className="absolute -left-[1.1em] size-[0.62em] self-center text-highlight opacity-0 transition-opacity duration-(--duration-base) group-data-active:opacity-100" />
              {objective.label}
            </span>
          </TabsTrigger>
        ))}
      </TabsList>
      <div className="lg:col-span-7">
        {objectives.map((objective) => (
          <TabsContent
            key={objective.id}
            value={objective.id}
            keepMounted
            className="h-full bg-card p-6 transition-opacity duration-(--duration-base) focus-visible:outline-2 focus-visible:outline-ring data-starting-style:opacity-0 sm:p-9 lg:p-10 [&[hidden]]:hidden"
          >
            <h3 className="text-subheading">{objective.question}</h3>
            <p className="mt-4 max-w-prose text-muted-foreground">
              {objective.body}
            </p>
            <p className="mt-5 max-w-prose border-l-2 border-highlight pl-4">
              <strong className="font-bold">A sensible first step.</strong>{" "}
              {objective.first}
            </p>
            <ul className="mt-6 border-t">
              {objective.links.map((link) => (
                <li key={link.href} className="border-b">
                  <Link
                    href={link.href}
                    className="group/link flex items-center justify-between gap-6 py-3 focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    <span>
                      <span className="block font-bold group-hover/link:text-link">
                        {link.label}
                      </span>
                      <span className="block text-caption text-muted-foreground">
                        {link.summary}
                      </span>
                    </span>
                    <Arrow className="text-link transition-transform duration-(--duration-base) ease-standard group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </TabsContent>
        ))}
      </div>
    </Tabs>
  );
}
