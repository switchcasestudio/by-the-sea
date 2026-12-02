"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { visitSteps } from "@/content/site";
import { useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Container } from "../Container";
import { Reveal } from "../Reveal";

/** A wavering shoreline, 0 to 1000 tall, that the scroll draws from top to bottom. */
const SHORE = (() => {
  let d = "M20 0 Q32 62.5 20 125";
  for (let y = 250; y <= 1000; y += 125) d += ` T20 ${y}`;
  return d;
})();

/**
 * How a visit goes, as a walk along the shore. A line draws itself down the
 * page as you read, a marker fills at each step you reach, and each photograph
 * comes into focus as it nears the middle of the screen, like looking through
 * still water.
 */
export function VisitSteps() {
  const wrap = useRef<HTMLDivElement>(null);
  const line = useRef<SVGPathElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const vh = window.innerHeight;
      const rect = el.getBoundingClientRect();
      const p = Math.min(Math.max((vh * 0.6 - rect.top) / rect.height, 0), 1);
      if (line.current) line.current.style.strokeDashoffset = String(reduced ? 0 : 1 - p);
      el.querySelectorAll<HTMLElement>("[data-step]").forEach((step) => {
        const r = step.getBoundingClientRect();
        step.dataset.reached = String(reduced || r.top < vh * 0.6);
      });
      el.querySelectorAll<HTMLElement>("[data-lens]").forEach((lens) => {
        if (reduced) return lens.style.setProperty("--blur", "0px");
        const r = lens.getBoundingClientRect();
        const off = Math.abs(r.top + r.height / 2 - vh / 2) / vh;
        lens.style.setProperty("--blur", `${Math.min(Math.max(off - 0.18, 0) * 14, 6).toFixed(2)}px`);
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [reduced]);

  return (
    <section aria-labelledby="visit-title" className="pb-24 sm:pb-32">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 id="visit-title" className="text-h1">
            How a visit works
          </h2>
          <p className="mt-5 text-tide">Three steps, at your pace. Every plan starts with the skin in front of us.</p>
        </Reveal>

        <div ref={wrap} className="relative mt-16 sm:mt-24">
          <svg
            aria-hidden="true"
            viewBox="0 0 40 1000"
            preserveAspectRatio="none"
            className="absolute top-0 left-0 h-full w-10 lg:left-1/2 lg:-translate-x-1/2"
          >
            <path d={SHORE} fill="none" stroke="var(--color-hairline)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            <path
              ref={line}
              d={SHORE}
              fill="none"
              stroke="var(--color-glass-deep)"
              strokeWidth="2"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset="1"
            />
          </svg>

          <ol className="flex flex-col gap-20 sm:gap-28">
            {visitSteps.map((s, i) => (
              <li
                key={s.id}
                data-step
                className="group relative grid items-center gap-8 pl-14 lg:grid-cols-2 lg:gap-28 lg:pl-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-2 left-[13px] size-3.5 rounded-full border-2 border-glass-deep bg-mist transition-colors duration-500 group-data-[reached=true]:bg-glass-deep lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2"
                />
                <div
                  data-lens
                  className={cn(
                    "relative aspect-[4/3] overflow-hidden rounded-[22px] bg-sand",
                    i % 2 === 1 && "lg:order-2",
                  )}
                >
                  <Image
                    src={s.image.src}
                    alt={s.image.alt}
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="scale-[1.03] object-cover [filter:blur(var(--blur,0px))] transition-[filter] duration-300"
                  />
                </div>
                <div className={cn(i % 2 === 1 && "lg:order-1 lg:text-right")}>
                  <h3 className={cn("max-w-[16ch] text-h2", i % 2 === 1 && "lg:ml-auto")}>{s.title}</h3>
                  <p className={cn("mt-5 max-w-[44ch] text-tide", i % 2 === 1 && "lg:ml-auto")}>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
