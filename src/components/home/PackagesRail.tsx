"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import { formatPrice, packages } from "@/content/site";
import { useMediaQuery, useReducedMotion } from "@/lib/motion";
import { trackScroll } from "@/lib/scroll";
import { Badge, ButtonLink } from "../Buttons";
import { Container } from "../Container";

const PHOTOS = [
  "/images/facial-sea-glass.webp",
  "/images/serum-drop.webp",
  "/images/facial-mask.webp",
  "/images/facial-touch.webp",
  "/images/facial-brush.webp",
  "/images/hero-waves.webp",
  "/images/facial-touch.webp",
  "/images/hero-poster.webp",
];

const TITLE = "Plan a series, pay over time";
const DESCRIPTION =
  "Eight packages bundle a course of treatments at one price. Check out with Affirm to split the cost into monthly payments.";

/**
 * On a roomy desktop the section pins and the package cards slide sideways as
 * you scroll, while the count and price beside the heading follow along.
 * Everywhere else it is a rail you can swipe.
 */
export function PackagesRail() {
  const section = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const price = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const roomy = useMediaQuery("(min-width: 1024px) and (min-height: 640px)");
  const pinned = roomy && !reduced;

  useEffect(() => {
    const s = section.current;
    const r = rail.current;
    if (!s || !r || !pinned) return;
    return trackScroll(s, (progress) => {
      const travel = Math.max(r.scrollWidth - window.innerWidth, 1);
      r.style.setProperty("--slide", `${-(progress * travel).toFixed(1)}px`);
      const reached = Math.round(progress * (packages.length - 1));
      if (count.current) count.current.textContent = String(reached + 1);
      if (price.current) price.current.textContent = formatPrice(packages[reached].price);
    });
  }, [pinned]);

  const cards = packages.map((p, i) => (
    <article key={p.name} className="flex w-[272px] shrink-0 flex-col overflow-hidden rounded-[22px] bg-foam sm:w-[300px]">
      <div className="flex items-baseline justify-between gap-4 px-6 pt-6">
        <h3 className="text-h3">{p.name}</h3>
        <span className="font-medium tabular-nums">{formatPrice(p.price)}</span>
      </div>
      <p className="px-6 pt-1 text-small text-tide">A course of treatments at one price.</p>
      <div className="relative mx-[7px] mt-4 h-[clamp(88px,calc(100svh-600px),168px)] overflow-hidden rounded-[15px] bg-sand">
        <Image src={PHOTOS[i % PHOTOS.length]} alt="" fill sizes="300px" className="object-cover" />
      </div>
      <div className="p-[7px]">
        <ButtonLink href={p.affirmUrl} external variant="outline" className="w-full">
          Pay with Affirm
        </ButtonLink>
      </div>
    </article>
  ));

  const summary = (
    <dl className="flex gap-8 tabular-nums">
      <div>
        <dt className="text-small">Packages</dt>
        <dd className="mt-1 font-display text-h2">
          <span ref={count}>{pinned ? 1 : packages.length}</span>
          <span className="text-tide">/{packages.length}</span>
        </dd>
      </div>
      <div>
        <dt className="text-small">{pinned ? "Price" : "From"}</dt>
        <dd className="mt-1 font-display text-h2">
          <span ref={price}>{formatPrice(packages[0].price)}</span>
        </dd>
      </div>
    </dl>
  );

  const heading = (
    <div>
      <Badge>Affirm financing</Badge>
      <h2 id="packages-title" className="mt-4 max-w-[14ch] text-h1">
        {TITLE}
      </h2>
      <p className="mt-4 max-w-[46ch]">{DESCRIPTION}</p>
      <ButtonLink href="/packages" className="mt-6">
        Compare packages
      </ButtonLink>
    </div>
  );

  if (!pinned) {
    return (
      <section ref={section} aria-labelledby="packages-title" className="bg-sand py-20 sm:py-28">
        <Container>
          {heading}
          <div className="mt-8">{summary}</div>
        </Container>
        <div className="mt-10 flex snap-x gap-3 overflow-x-auto px-5 pb-4 sm:px-10 [&>*]:snap-start">{cards}</div>
      </section>
    );
  }

  return (
    <section
      ref={section}
      aria-labelledby="packages-title"
      className="relative bg-sand"
      style={{ height: `${packages.length * 22 + 90}svh` }}
    >
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden pt-[calc(var(--frame-top)+52px)] pb-[var(--frame-bottom)]">
        <Container className="flex items-end justify-between gap-10">
          {heading}
          {summary}
        </Container>
        <div
          ref={rail}
          className="mt-8 flex w-max gap-3 px-[max(1.25rem,calc((100vw-1200px)/2+2.5rem))] will-change-transform"
          style={{ transform: "translate3d(var(--slide, 0px), 0, 0)" } as CSSProperties}
        >
          {cards}
        </div>
      </div>
    </section>
  );
}
