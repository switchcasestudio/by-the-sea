"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";
import { delay, INTRO } from "@/lib/intro";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { SiteMenu } from "./SiteMenu";

/** The tab cut out of the top of the frame. Its shoulders match the frame's curve. */
const NOTCH = "M0 0C32 0 32 56 64 56H236C268 56 268 0 300 0Z";

export function Nav() {
  const pathname = usePathname();
  const home = pathname === "/";
  const [pastHero, setPastHero] = useState(false);
  const solid = !home || pastHero;

  useEffect(() => {
    if (!home) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      setPastHero(window.scrollY > window.innerHeight - 140);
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
  }, [home]);

  // The intro plays on the home page only.
  const step = (i: number) => (home ? delay(INTRO.nav + i * INTRO.navStep) : undefined);
  const enter = home ? "animate-intro-fade" : undefined;

  const pill = solid
    ? "bg-foam text-harbor hover:bg-hairline/60"
    : "bg-foam/20 text-foam backdrop-blur-xl backdrop-saturate-150 hover:bg-foam/30";

  return (
    <header className="pointer-events-none fixed inset-x-0 top-[var(--frame-top)] z-50">
      <a
        href="#main"
        className="pointer-events-auto sr-only focus:not-sr-only focus:absolute focus:top-16 focus:left-6 focus:rounded-full focus:bg-foam focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      <Link
        href="/"
        aria-label="By the Sea, home"
        className="pointer-events-auto absolute top-0 left-1/2 flex h-[46px] w-[240px] -translate-x-1/2 justify-center focus-visible:outline-none sm:h-[56px] sm:w-[300px] [&:focus-visible>img]:outline-2 [&:focus-visible>img]:outline-offset-4 [&:focus-visible>img]:outline-glass-deep"
      >
        <svg
          viewBox="0 0 300 56"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 size-full fill-mist"
        >
          <path d={NOTCH} />
        </svg>
        <Logo height={22} className="relative mt-[9px] h-[19px] w-auto sm:mt-[13px] sm:h-[22px]" />
      </Link>

      <div className="flex items-start justify-between gap-3 p-[7px] pr-[calc(var(--frame-right)+7px)] pl-[calc(var(--frame-left)+7px)]">
        <nav aria-label="Main" className="pointer-events-auto flex gap-2 max-[1179px]:hidden">
          {nav.map(({ href, label }, i) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              style={step(i)}
              className={cn(
                "flex h-[38px] items-center rounded-full px-4 text-small transition-[background-color,color] duration-300 aria-[current=page]:font-medium",
                pill,
                enter,
              )}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="pointer-events-auto ml-auto flex items-center gap-2">
          <a
            href={site.phoneHref}
            style={step(4)}
            className={cn(
              "flex h-[38px] items-center rounded-full px-4 text-small tabular-nums transition-[background-color,color] duration-300 max-[1179px]:hidden",
              pill,
              enter,
            )}
          >
            {site.phone}
          </a>
          <a
            href={site.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={step(5)}
            className={cn(
              "flex h-[38px] items-center rounded-full px-4 text-small font-medium transition-[background-color,color,scale] duration-300 active:scale-[0.97] max-sm:hidden",
              solid ? "bg-harbor text-foam hover:bg-glass-deep" : "bg-foam text-harbor hover:bg-mist",
              enter,
            )}
          >
            Book now<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <div style={step(6)} className={enter}>
            <SiteMenu pill={pill} />
          </div>
        </div>
      </div>
    </header>
  );
}
