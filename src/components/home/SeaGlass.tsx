"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { treatmentGroups } from "@/content/site";
import { pebble } from "@/lib/pebbles";
import { cn } from "@/lib/utils";
import { ButtonLink } from "../Buttons";
import { Container } from "../Container";
import { WaveMark } from "../Logo";
import { Reveal } from "../Reveal";

/**
 * Sea glass. Four groups on hairline rules. Pointing at one, or tabbing to it,
 * turns the photograph beside the list to that group, and the pebble it sits
 * in wears smooth into a new shape, the way glass does in the tide.
 */
export function SeaGlass() {
  const [active, setActive] = useState(0);
  const group = treatmentGroups[active];

  return (
    <section aria-labelledby="treatments-title" className="pt-20 pb-24 sm:pt-28 sm:pb-32">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Reveal>
            <h2 id="treatments-title" className="max-w-[16ch] text-h1">
              Start with what your skin needs
            </h2>
            <p className="mt-5 max-w-[44ch] text-tide">
              Thirteen treatments in four groups, every one of them non-invasive. Not sure which fits?
              Book a consultation and we&rsquo;ll plan it with you.
            </p>
          </Reveal>

          <ul className="mt-12 border-t border-hairline">
            {treatmentGroups.map((g, i) => (
              <li key={g.id}>
                <Reveal delay={Math.min(i, 3) * 0.05}>
                  <Link
                    href={`/treatments#${g.id}`}
                    data-active={active === i}
                    onPointerEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 border-b border-hairline py-7 focus-visible:outline-offset-4"
                  >
                    <span className="flex items-center font-display text-h2 transition-colors duration-500 group-data-[active=true]:text-glass-deep">
                      <span className="inline-flex max-w-0 overflow-hidden opacity-0 transition-[max-width,opacity] duration-500 group-data-[active=true]:max-w-12 group-data-[active=true]:opacity-100 max-lg:hidden">
                        <WaveMark className="mr-4 h-5 w-8 shrink-0" />
                      </span>
                      {g.name}
                    </span>
                    <span
                      className="relative size-16 shrink-0 overflow-hidden bg-sand lg:hidden"
                      style={{ borderRadius: pebble(i) }}
                    >
                      <Image src={g.image.src} alt="" fill sizes="64px" className="object-cover" />
                    </span>
                    <span className="col-span-2 max-w-[54ch] text-tide">
                      {g.forWhom}{" "}
                      <span className="text-harbor">{g.treatments.map((t) => t.name).join(", ")}.</span>
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal delay={0.1} className="mt-10">
            <ButtonLink href="/treatments">See every treatment</ButtonLink>
          </Reveal>
        </div>

        <div aria-hidden="true" className="hidden lg:col-span-5 lg:block">
          <div className="sticky top-28">
            <div
              className="relative aspect-[4/5] overflow-hidden bg-sand transition-[border-radius] duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ borderRadius: pebble(active) }}
            >
              {treatmentGroups.map((g, i) => (
                <Image
                  key={g.id}
                  src={g.image.src}
                  alt=""
                  fill
                  sizes="40vw"
                  className={cn(
                    "object-cover transition-[opacity,scale] duration-700 ease-out",
                    active === i ? "scale-100 opacity-100" : "scale-[1.06] opacity-0",
                  )}
                />
              ))}
            </div>
            <p className="mt-5 text-center text-small text-tide">
              <span className="font-medium text-harbor">{group.name}</span>, {group.treatments.length} treatments
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
