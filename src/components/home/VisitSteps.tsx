"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import { visitSteps } from "@/content/site";
import { useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Container } from "../Container";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

const SHIFT = 48;

/** A photograph that drifts gently against its frame as the page scrolls. */
function Figure({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || reduced) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const seen = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      const amount = Math.min(Math.max(seen, 0), 1) - 0.5;
      node.style.setProperty("--drift", `${(-amount * SHIFT).toFixed(1)}px`);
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
    <div ref={ref} className="relative aspect-4/5 overflow-hidden rounded-[22px] bg-sand sm:aspect-3/2 lg:aspect-4/5">
      <div
        className="absolute inset-x-0 -top-[var(--shift)] -bottom-[var(--shift)]"
        style={{ "--shift": `${SHIFT}px`, transform: "translate3d(0, var(--drift, 0px), 0)" } as CSSProperties}
      >
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
      </div>
    </div>
  );
}

export function VisitSteps() {
  return (
    <section aria-labelledby="visit-title" className="pb-24 sm:pb-32">
      <Container>
        <SectionHeading
          id="visit-title"
          title="How a visit works"
          description="Three steps, at your pace. Every plan starts with the skin in front of us."
        />
        <div className="mt-14 flex flex-col gap-16 sm:mt-20 sm:gap-24">
          {visitSteps.map((s, i) => (
            <div
              key={s.id}
              className={cn(
                "grid items-center gap-8 lg:grid-cols-2 lg:gap-16",
                i % 2 === 1 && "lg:[&>*:first-child]:order-2",
              )}
            >
              <Reveal>
                <Figure src={s.image.src} alt={s.image.alt} />
              </Reveal>
              <Reveal delay={0.08}>
                <h3 className="max-w-[16ch] text-h2">{s.title}</h3>
                <p className="mt-5 max-w-[44ch] text-tide">{s.body}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
