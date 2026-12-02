"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { site } from "@/content/site";
import { softEase, useReducedMotion } from "@/lib/motion";
import { BookButton, ButtonLink } from "../Buttons";
import { Container } from "../Container";
import { WaveMark } from "../Logo";

/**
 * A postcard from the harbor. It lands on the page slightly turned and
 * straightens, with a stamp in the corner and the address on ruled lines.
 */
export function Closing() {
  const reduced = useReducedMotion();
  const { address } = site;
  const lines = [
    address.street,
    `${address.city}, Maryland ${address.postalCode}`,
    "A short walk from City Dock",
  ];

  return (
    <section aria-labelledby="closing-title" className="pb-24 sm:pb-32">
      <Container>
        <motion.article
          initial={reduced ? false : { opacity: 0, y: 40, rotate: -2.5 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 1.2, ease: softEase }}
          className="grid overflow-hidden rounded-[8px] bg-foam ring-1 ring-hairline md:grid-cols-2"
        >
          <div className="relative min-h-72 md:min-h-[540px]">
            <Image
              src="/images/hero-waves.webp"
              alt="Sea-glass water folding onto pale sand, seen from above"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-[50%_70%]"
            />
          </div>

          <div className="relative flex flex-col px-6 py-10 sm:px-12 sm:py-12">
            <div
              aria-hidden="true"
              className="absolute top-6 right-6 rotate-3 rounded-[4px] bg-harbor p-1.5 sm:top-8 sm:right-8"
            >
              <div className="flex size-16 items-center justify-center rounded-[2px] border border-dashed border-glass/70">
                <WaveMark className="h-6 w-9 text-glass" />
              </div>
            </div>

            <h2 id="closing-title" className="max-w-[11ch] pr-20 text-h1">
              Come and see us
            </h2>

            <ul className="mt-8">
              {lines.map((l) => (
                <li key={l} className="border-b border-hairline py-3 font-display text-h3">
                  {l}
                </li>
              ))}
            </ul>

            <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-small text-tide">
              {site.hours.map((h) => (
                <div key={h.days} className="contents">
                  <dt>{h.days}</dt>
                  <dd className="text-harbor">{h.time}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-auto flex flex-wrap gap-3 pt-10">
              <BookButton />
              <ButtonLink href={site.mapsUrl} external>
                Get directions
              </ButtonLink>
            </div>
            <a href={site.phoneHref} className="mt-4 text-small text-tide underline underline-offset-3 hover:text-harbor">
              Or call {site.phone}
            </a>
          </div>
        </motion.article>
      </Container>
    </section>
  );
}
