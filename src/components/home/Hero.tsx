import Image from "next/image";
import { Fragment } from "react";
import { delay, INTRO } from "@/lib/intro";
import { BookButton, ButtonLink } from "../Buttons";
import { Tideline } from "../Tideline";
import { HeroReel } from "./HeroReel";

const HEADLINE = "Non-invasive facials and skin tightening on Main Street, Annapolis.";

/**
 * One window onto the water, below the open bar. The shots change behind the
 * headline. On load the tide comes in: a mist sheet with a wave hem draws back
 * and the headline surfaces word by word.
 */
export function Hero() {
  const words = HEADLINE.split(" ");
  return (
    <section aria-labelledby="hero-title" className="px-3 pt-[5.5rem] sm:pt-[6.5rem]">
      <div className="relative isolate flex h-[calc(100svh-6.25rem)] min-h-[600px] flex-col justify-end overflow-hidden rounded-[28px] bg-glass-deep text-foam sm:h-[calc(100svh-7.25rem)]">
        <Image src="/images/reel/sea.webp" alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10">
          <HeroReel />
        </div>

        <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-12">
          <h1 id="hero-title" className="max-w-[17ch] text-display">
            {words.map((w, i) => (
              <Fragment key={i}>
                <span className="inline-block animate-surface" style={delay(INTRO.words + i * INTRO.wordStep)}>
                  {w}
                </span>
                {i < words.length - 1 && " "}
              </Fragment>
            ))}
          </h1>
          <div className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-[30rem] text-foam/90 animate-settle" style={delay(INTRO.copy)}>
              Unhurried appointments, careful hands, and a treatment plan built around your skin. No
              surgery, no injectables.
            </p>
            <div className="flex flex-wrap gap-3 animate-settle sm:mr-28" style={delay(INTRO.action)}>
              <BookButton variant="light" />
              <ButtonLink href="/treatments" variant="photo">
                See treatments
              </ButtonLink>
            </div>
          </div>
        </div>
        <Tideline className="mt-10 sm:mt-14" />

        {/* The tide coming in. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 animate-ebb bg-mist">
          <svg viewBox="0 0 1600 80" preserveAspectRatio="none" className="absolute top-full left-0 h-20 w-full fill-mist">
            <path d="M0 0H1600V30Q1400 76 1200 34T800 34T400 34T0 30Z" />
          </svg>
        </div>
      </div>
    </section>
  );
}
