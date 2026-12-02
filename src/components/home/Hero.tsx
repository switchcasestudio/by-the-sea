import Image from "next/image";
import { delay, INTRO } from "@/lib/intro";
import { BookButton, ButtonLink } from "../Buttons";
import { HeroVideo } from "../HeroVideo";
import { Tideline } from "../Tideline";

const LINES = ["Non-invasive facials and skin", "tightening on Main Street,", "Annapolis."];

/**
 * Full-height water loop inside the frame. The intro plays once on load:
 * scrim, then the nav one control at a time, then the headline a line at a time.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pr-[var(--frame-right)] pl-[var(--frame-left)]">
      <div className="relative isolate flex h-svh min-h-[600px] flex-col justify-end overflow-hidden bg-glass-deep text-foam">
        <Image
          src="/images/hero-poster.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-20">
          <HeroVideo />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 animate-intro-fade" style={delay(INTRO.scrim)}>
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(30_51_70/0.78)_0%,rgb(30_51_70/0.38)_42%,rgb(30_51_70/0)_80%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(30_51_70/0.45)_0%,rgb(30_51_70/0.12)_42%,rgb(30_51_70/0)_66%)]" />
        </div>

        <div className="mx-auto w-full max-w-[1200px] px-5 pb-4 sm:px-10 sm:pb-6">
          <h1 id="hero-title" className="text-display">
            {LINES.map((line, i) => (
              <span key={line} className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
                <span
                  className="block animate-intro-line"
                  style={delay(INTRO.headline + i * INTRO.headlineStep)}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>
          <p
            className="mt-6 max-w-[34rem] text-foam/90 animate-intro-rise sm:mt-7"
            style={delay(INTRO.copy)}
          >
            Unhurried appointments, careful hands, and a treatment plan built around your
            skin. No surgery, no injectables.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 animate-intro-rise sm:mt-9" style={delay(INTRO.action)}>
            <BookButton variant="light" />
            <ButtonLink href="/treatments" variant="photo">
              See treatments
            </ButtonLink>
          </div>
        </div>
        <Tideline className="mt-6 sm:mt-10" />
      </div>
    </section>
  );
}
