import Image from "next/image";
import { Fragment } from "react";
import { delay, INTRO } from "@/lib/intro";
import { BookButton, ButtonLink } from "../Buttons";
import { HeroVideo } from "../HeroVideo";
import { Tideline } from "../Tideline";

const HEADLINE = "Non-invasive facials and skin tightening on Main Street, Annapolis.";

/**
 * A window onto the water, set into the page with Sea Mist around it.
 * On load the tide comes in: a mist sheet with a wave hem draws back off the
 * picture, and the headline surfaces word by word, out of a soft blur.
 */
export function Hero() {
  const words = HEADLINE.split(" ");
  return (
    <section aria-labelledby="hero-title" className="px-3 pt-3">
      <div className="relative isolate flex h-[calc(100svh-0.75rem)] min-h-[620px] flex-col justify-end overflow-hidden rounded-t-[28px] bg-glass-deep text-foam">
        <Image src="/images/hero-poster.webp" alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-20">
          <HeroVideo />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(30_51_70/0.8)_0%,rgb(30_51_70/0.4)_40%,rgb(30_51_70/0.05)_78%),linear-gradient(to_bottom,rgb(30_51_70/0.35)_0%,rgb(30_51_70/0)_22%)]"
        />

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
              Unhurried appointments, careful hands, and a treatment plan built around your skin.
              No surgery, no injectables.
            </p>
            <div className="flex flex-wrap gap-3 animate-settle" style={delay(INTRO.action)}>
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
