import Image from "next/image";
import { Fragment } from "react";
import { delay, INTRO } from "@/lib/intro";
import { cn } from "@/lib/utils";
import { BookButton, ButtonLink } from "../Buttons";
import { LoopVideo, type LoopSources } from "../LoopVideo";
import { Tideline } from "../Tideline";

const HEADLINE = "Non-invasive facials and skin tightening on Main Street, Annapolis.";

const clip = (name: string): LoopSources => ({
  av1: `/video/collage/${name}.av1.webm`,
  h264: `/video/collage/${name}.h264.mp4`,
});

/**
 * Six loops laid like a tide pool: the sea, then beauty, a woman in the wind,
 * confidence, skin, and a lifting facial. Each tile shows its still first,
 * plays only on screen, and stays still for reduced motion and Save-Data.
 * Placement is by grid area: mobile stacks, large screens make a mosaic.
 */
const TILES = [
  {
    id: "woman",
    poster: "/images/collage/woman.webp",
    sources: clip("woman"),
    focus: "object-[45%_35%]",
    area: "aspect-square lg:aspect-auto lg:col-[8/11] lg:row-[1/3]",
  },
  {
    id: "beauty",
    poster: "/images/collage/beauty.webp",
    sources: clip("beauty"),
    focus: "object-[48%_50%]",
    area: "aspect-square lg:aspect-auto lg:col-[11/13] lg:row-[1/3]",
  },
  {
    id: "skin",
    poster: "/images/collage/skin.webp",
    sources: clip("skin"),
    focus: "object-[34%_45%]",
    area: "aspect-square lg:aspect-auto lg:col-[8/10] lg:row-[3/5]",
  },
  {
    id: "antiaging",
    poster: "/images/collage/antiaging.webp",
    sources: clip("antiaging"),
    focus: "object-[50%_22%]",
    area: "aspect-square lg:aspect-auto lg:col-[10/13] lg:row-[3/4]",
  },
  {
    id: "confidence",
    poster: "/images/collage/confidence.webp",
    sources: clip("confidence"),
    focus: "object-[62%_40%]",
    area: "col-span-2 aspect-[16/9] lg:aspect-auto lg:col-[10/13] lg:row-[4/5]",
  },
];

/**
 * The tide comes in over the whole collage: a mist sheet with a wave hem
 * draws back, and the headline surfaces word by word on the sea tile.
 */
export function Hero() {
  const words = HEADLINE.split(" ");
  return (
    <section aria-labelledby="hero-title" className="px-3 pt-[5.5rem] sm:pt-[6.5rem]">
      <div className="relative isolate overflow-hidden">
        <div className="grid grid-cols-2 gap-2 lg:h-[calc(100svh-7.5rem)] lg:min-h-[600px] lg:grid-cols-12 lg:grid-rows-4">
          {/* The sea, with the headline on it */}
          <div className="relative col-span-2 flex min-h-[78svh] flex-col justify-end overflow-hidden rounded-[22px] bg-glass-deep text-foam lg:col-[1/8] lg:row-[1/5] lg:min-h-0">
            <Image src="/images/hero-poster.webp" alt="" fill priority sizes="(min-width: 1024px) 58vw, 100vw" className="-z-0 object-cover" />
            <LoopVideo
              sources={{ av1: "/video/hero.av1.webm", vp9: "/video/hero.vp9.webm", h264: "/video/hero.h264.mp4" }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(to_top,rgb(30_51_70/0.82)_0%,rgb(30_51_70/0.42)_45%,rgb(30_51_70/0.05)_85%)]"
            />
            <div className="relative px-6 pb-8 sm:px-10 sm:pb-10">
              <h1 id="hero-title" className="max-w-[16ch] text-h1">
                {words.map((w, i) => (
                  <Fragment key={i}>
                    <span className="inline-block animate-surface" style={delay(INTRO.words + i * INTRO.wordStep)}>
                      {w}
                    </span>
                    {i < words.length - 1 && " "}
                  </Fragment>
                ))}
              </h1>
              <p className="mt-5 max-w-[30rem] text-foam/90 animate-settle" style={delay(INTRO.copy)}>
                Unhurried appointments, careful hands, and a treatment plan built around your skin. No
                surgery, no injectables.
              </p>
              <div className="mt-7 flex flex-wrap gap-3 animate-settle" style={delay(INTRO.action)}>
                <BookButton variant="light" />
                <ButtonLink href="/treatments" variant="photo">
                  See treatments
                </ButtonLink>
              </div>
            </div>
          </div>

          {TILES.map((t) => (
            <div key={t.id} className={cn("relative overflow-hidden rounded-[22px] bg-sand", t.area)}>
              <Image src={t.poster} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className={cn("object-cover", t.focus)} />
              <LoopVideo sources={t.sources} className={t.focus} />
            </div>
          ))}
        </div>

        {/* The tide coming in. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 animate-ebb bg-mist">
          <svg viewBox="0 0 1600 80" preserveAspectRatio="none" className="absolute top-full left-0 h-20 w-full fill-mist">
            <path d="M0 0H1600V30Q1400 76 1200 34T800 34T400 34T0 30Z" />
          </svg>
        </div>
      </div>
      <Tideline className="-mx-3 mt-6" />
    </section>
  );
}
