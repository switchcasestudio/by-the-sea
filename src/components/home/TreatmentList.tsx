"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState, type PointerEvent } from "react";
import { treatmentGroups } from "@/content/site";
import { softEase, useMediaQuery, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { ButtonLink } from "../Buttons";
import { Container } from "../Container";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

const PREVIEW = { width: 240, height: 300 } as const;
const GAP = 28;
const TAG =
  "rounded-full bg-mist px-3 py-1 text-small text-harbor transition-colors duration-300 group-hover:bg-foam";

/** Four groups. On a desktop pointer, a photograph of each follows the cursor. */
export function TreatmentList() {
  const reduced = useReducedMotion();
  const fine = useMediaQuery("(min-width: 1024px) and (pointer: fine)");
  const floating = fine && !reduced;
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const left = useSpring(x, { stiffness: 320, damping: 32, mass: 0.6 });
  const top = useSpring(y, { stiffness: 320, damping: 32, mass: 0.6 });

  const place = (e: PointerEvent<HTMLElement>) => {
    if (!floating || e.pointerType === "touch") return null;
    const edge = window.innerWidth - PREVIEW.width - GAP - 44;
    const high = PREVIEW.height / 2 + GAP;
    return {
      x: Math.min(e.clientX, Math.max(edge, GAP)),
      y: Math.min(Math.max(e.clientY, high), Math.max(window.innerHeight - high, high)),
    };
  };

  const follow = (e: PointerEvent<HTMLElement>) => {
    const p = place(e);
    if (!p) return;
    x.set(p.x);
    y.set(p.y);
  };

  const reveal = (e: PointerEvent<HTMLElement>, i: number) => {
    const p = place(e);
    if (!p) return;
    if (active === null) {
      left.jump(p.x);
      top.jump(p.y);
    }
    x.set(p.x);
    y.set(p.y);
    setActive(i);
  };

  return (
    <section aria-labelledby="treatments-title" className="pt-16 pb-24 sm:pt-24 sm:pb-32" onPointerMove={follow}>
      <Container>
        <SectionHeading
          id="treatments-title"
          title="Start with what your skin needs"
          description="Thirteen treatments in four groups, every one of them non-invasive. Not sure which fits? Book a consultation and we'll plan it with you."
        />

        <ul className="mt-12 flex flex-col gap-2 sm:mt-16" onPointerLeave={() => setActive(null)}>
          {treatmentGroups.map((group, i) => (
            <li key={group.id}>
              <Reveal delay={Math.min(i, 3) * 0.05}>
                <Link
                  href={`/treatments#${group.id}`}
                  onPointerEnter={(e) => reveal(e, i)}
                  className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 rounded-[18px] bg-foam px-5 py-5 transition-colors duration-300 hover:bg-sand/60 focus-visible:-outline-offset-2 sm:px-7 sm:py-7 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)_auto] lg:gap-x-10"
                >
                  <span className="font-display text-h2 transition-transform duration-500 ease-out group-hover:translate-x-1">
                    {group.name}
                  </span>
                  <span className="col-span-2 max-w-[52ch] text-tide group-hover:text-harbor lg:col-span-1">
                    {group.forWhom}{" "}
                    <span className="text-harbor">
                      {group.treatments.map((t) => t.name).join(", ")}.
                    </span>
                  </span>
                  <span className="col-start-2 row-start-1 lg:col-start-3">
                    <span className={TAG}>
                      {group.treatments.length} treatments
                    </span>
                  </span>
                </Link>
              </Reveal>
              {!floating && (
                <Reveal className="mt-2 overflow-hidden rounded-[18px] lg:hidden">
                  <Image
                    src={group.image.src}
                    alt={group.image.alt}
                    width={800}
                    height={450}
                    sizes="(min-width: 640px) 90vw, 100vw"
                    className="h-44 w-full object-cover sm:h-60"
                  />
                </Reveal>
              )}
            </li>
          ))}
        </ul>

        <Reveal delay={0.1} className="mt-10 flex justify-center">
          <ButtonLink href="/treatments">See every treatment</ButtonLink>
        </Reveal>
      </Container>

      {floating && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-30 overflow-hidden rounded-[18px] bg-sand"
          style={{
            x: left,
            y: top,
            width: PREVIEW.width,
            height: PREVIEW.height,
            translateX: GAP,
            translateY: -PREVIEW.height / 2,
          }}
          initial={false}
          animate={{ opacity: active === null ? 0 : 1, scale: active === null ? 0.94 : 1 }}
          transition={{ duration: 0.32, ease: softEase }}
        >
          {treatmentGroups.map((g, i) => (
            <Image
              key={g.id}
              src={g.image.src}
              alt=""
              fill
              sizes={`${PREVIEW.width}px`}
              className={cn(
                "object-cover transition-opacity duration-300",
                active === i ? "opacity-100" : "opacity-0",
              )}
            />
          ))}
        </motion.div>
      )}
    </section>
  );
}
