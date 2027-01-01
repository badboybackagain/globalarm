"use client";

import { useRef } from "react";

import { coastline } from "@/content/coastline";
import { gsap, useGSAP } from "@/lib/motion/gsap";

// Positions are true to longitude and latitude, on the coastline's scale.
const longitudes = [50, 60, 70, 80].map((value) => ({
  value,
  x: (value - 46) * 25,
}));
const latitudes = [10, 20, 30].map((value) => ({
  value,
  y: (33 - value) * 26.5,
}));

const label =
  "fill-surface-ink-foreground text-[30px] font-medium lg:text-[21px]";

/**
 * The three cities on GlobalARM's card, with capital arriving and business going
 * out. Conceptual: not a map of offices, coverage or transactions.
 */
export function RouteMap({ className }: { className?: string }) {
  const scope = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: scope.current,
              start: "top 75%",
              end: "center 45%",
              scrub: 0.6,
            },
          })
          .from("[data-route]", {
            strokeDashoffset: 1,
            strokeDasharray: 1,
            stagger: 0.7,
          })
          .from("[data-return]", { autoAlpha: 0 }, 1)
          .from(
            "[data-city]:not(:first-of-type)",
            { autoAlpha: 0, stagger: 0.15, duration: 0.2 },
            0.85,
          );
      });
    },
    { scope },
  );

  return (
    <svg
      ref={scope}
      viewBox="120 60 720 480"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Map of the Arabian Sea with an arc each way between Dubai and Mumbai, and on to Pune"
      className={className}
    >
      <g className="fill-none stroke-surface-ink-border" strokeWidth="1">
        {longitudes.map(({ value, x }) => (
          <path key={value} d={`M${x} -400V1100`} />
        ))}
        {latitudes.map(({ value, y }) => (
          <path key={value} d={`M-200 ${y}H1300`} />
        ))}
        <path d={coastline} className="stroke-brand-teal" strokeWidth="1.5" />
      </g>
      <g className="fill-none stroke-highlight" strokeWidth="3">
        <path data-route pathLength={1} d="M232 207C330 120 590 190 672 369" />
        <path data-route pathLength={1} d="M672 369L696 384" />
      </g>
      <path
        data-return
        d="M672 369C560 400 330 360 232 207"
        className="fill-none stroke-surface-ink-foreground"
        strokeWidth="2"
        strokeDasharray="3 9"
        strokeLinecap="round"
      />
      <g>
        <g data-city>
          <circle cx="232" cy="207" r="7" className="fill-highlight" />
          <text x="222" y="247" className={label}>
            Dubai
          </text>
        </g>
        <g data-city>
          <circle cx="672" cy="369" r="7" className="fill-highlight" />
          <text x="655" y="366" textAnchor="end" className={label}>
            Mumbai
          </text>
        </g>
        <g data-city>
          <circle cx="696" cy="384" r="7" className="fill-highlight" />
          <text x="714" y="402" className={label}>
            Pune
          </text>
        </g>
      </g>
    </svg>
  );
}
