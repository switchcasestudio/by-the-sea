"use client";

import { useEffect, useRef, useState } from "react";
import { formatPrice, packages } from "@/content/site";
import { glideTo } from "@/lib/lenis";
import { useMediaQuery, useReducedMotion } from "@/lib/motion";
import { trackScroll } from "@/lib/scroll";
import { cn } from "@/lib/utils";
import { Badge, ButtonLink } from "../Buttons";
import { Container } from "../Container";

/* Chart geometry. One column per package; the tide's height is the price. */
const W = 1000;
const H = 220;
const TOP = 24;
const FLOOR = 200;
const n = packages.length;
const max = packages[n - 1].price;
const PTS = packages.map((p, i) => ({
  x: ((i + 0.5) * W) / n,
  y: FLOOR - (p.price / max) * (FLOOR - TOP),
}));

/** A smooth line through every point (Catmull-Rom as cubic Béziers). */
const LINE = (() => {
  const f = (v: number) => v.toFixed(1);
  let d = `M${f(PTS[0].x)} ${f(PTS[0].y)}`;
  for (let i = 0; i < n - 1; i++) {
    const p0 = PTS[i - 1] ?? PTS[i];
    const p1 = PTS[i];
    const p2 = PTS[i + 1];
    const p3 = PTS[i + 2] ?? p2;
    d += ` C${f(p1.x + (p2.x - p0.x) / 6)} ${f(p1.y + (p2.y - p0.y) / 6)} ${f(p2.x - (p3.x - p1.x) / 6)} ${f(p2.y - (p3.y - p1.y) / 6)} ${f(p2.x)} ${f(p2.y)}`;
  }
  return d;
})();
const WATER = `${LINE} L${PTS[n - 1].x} ${H} L${PTS[0].x} ${H} Z`;

/**
 * The packages as a tide chart. On a roomy screen the section holds still while
 * you scroll and the water comes in from the left, package by package, with the
 * one it has reached described above. Elsewhere the chart is full and you pick
 * a package by tapping it.
 */
export function TideChart() {
  const section = useRef<HTMLElement>(null);
  const reveal = useRef<SVGRectElement>(null);
  const reduced = useReducedMotion();
  const roomy = useMediaQuery("(min-width: 1024px) and (min-height: 680px)");
  const pinned = roomy && !reduced;
  const [active, setActive] = useState(0);
  const pkg = packages[active];

  useEffect(() => {
    const s = section.current;
    if (!s || !pinned) {
      reveal.current?.setAttribute("width", String(W));
      return;
    }
    return trackScroll(s, (p) => {
      const x = PTS[0].x + p * (PTS[n - 1].x - PTS[0].x);
      reveal.current?.setAttribute("width", (x + 1).toFixed(1));
      const i = Math.round(p * (n - 1));
      setActive((prev) => (prev === i ? prev : i));
    });
  }, [pinned]);

  const choose = (i: number) => {
    const s = section.current;
    if (pinned && s) {
      glideTo(s.offsetTop + (i / (n - 1)) * (s.offsetHeight - window.innerHeight));
    } else {
      setActive(i);
    }
  };

  return (
    <section
      ref={section}
      aria-labelledby="packages-title"
      className="relative bg-sand"
      style={pinned ? { height: "320svh" } : undefined}
    >
      <div className={pinned ? "sticky top-0 flex h-svh flex-col justify-center pt-20 pb-6" : "py-20 sm:py-28"}>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Badge>Affirm financing</Badge>
              <h2 id="packages-title" className="mt-5 max-w-[14ch] text-h1">
                Plan a series, pay over time
              </h2>
              <p className="mt-4 max-w-[46ch]">
                Eight packages bundle a course of treatments at one price. Check out with Affirm to split
                the cost into monthly payments.
              </p>
            </div>
            <div className="rounded-[22px] bg-foam p-6 sm:p-7 lg:col-span-5">
              <div className="flex items-baseline justify-between gap-6">
                <p className="font-display text-h2">{pkg.name}</p>
                <p className="text-lead tabular-nums">{formatPrice(pkg.price)}</p>
              </div>
              <p className="mt-1 text-small text-tide">A course of treatments at one price.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <ButtonLink href={pkg.affirmUrl} external variant="primary" className="h-11">
                  Pay with Affirm<span className="sr-only"> for the {pkg.name} package</span>
                </ButtonLink>
                <ButtonLink href="/packages" className="h-11">
                  Compare packages
                </ButtonLink>
              </div>
            </div>
          </div>

          <div className="mt-8 lg:mt-10">
            <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className="block h-auto w-full overflow-visible">
              <defs>
                <clipPath id="tide-reveal">
                  <rect ref={reveal} x="0" y="0" height={H} width={pinned ? PTS[0].x : W} />
                </clipPath>
              </defs>
              {[0.25, 0.5, 0.75].map((f) => (
                <line
                  key={f}
                  x1="0"
                  x2={W}
                  y1={FLOOR - f * (FLOOR - TOP)}
                  y2={FLOOR - f * (FLOOR - TOP)}
                  stroke="var(--color-harbor)"
                  strokeOpacity="0.1"
                  strokeDasharray="2 6"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
              <path d={WATER} fill="var(--color-glass)" fillOpacity="0.45" clipPath="url(#tide-reveal)" />
              <path d={LINE} fill="none" stroke="var(--color-harbor)" strokeOpacity="0.15" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
              <path
                d={LINE}
                fill="none"
                stroke="var(--color-glass-deep)"
                strokeWidth="2.5"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                clipPath="url(#tide-reveal)"
              />
              {PTS.map((p, i) => (
                <circle
                  key={i}
                  cx={p.x}
                  cy={p.y}
                  r={i === active ? 9 : 5}
                  className="transition-[r] duration-300"
                  fill={i <= active ? "var(--color-harbor)" : "var(--color-foam)"}
                  stroke="var(--color-harbor)"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </svg>

            <ol className="mt-4 grid grid-cols-4 gap-1.5 sm:grid-cols-8">
              {packages.map((p, i) => (
                <li key={p.name}>
                  <button
                    type="button"
                    aria-pressed={i === active}
                    onClick={() => choose(i)}
                    className={cn(
                      "flex w-full cursor-pointer flex-col items-center rounded-[14px] px-1 py-2.5 text-center transition-colors",
                      i === active ? "bg-harbor text-foam" : "hover:bg-foam/70",
                    )}
                  >
                    <span className="text-small font-medium">{p.name}</span>
                    <span className="text-small tabular-nums opacity-80">{formatPrice(p.price)}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </div>
    </section>
  );
}
