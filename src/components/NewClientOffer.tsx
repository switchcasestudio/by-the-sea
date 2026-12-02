"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { newClientOffer } from "@/content/site";
import { getLenis } from "@/lib/lenis";
import { Badge, variants } from "./Buttons";
import { cn } from "@/lib/utils";

const KEY = "bts-new-client-offer";
const AWAY_DAYS = 14; // after a close, stay quiet this long
const DELAY = 7000; // ms after arrival

/**
 * The new client special. It rises once, a few seconds after a first visit,
 * as a native modal dialog (focus kept inside, Escape closes). Closing it or
 * booking keeps it away for two weeks.
 */
export function NewClientOffer() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    try {
      const last = Number(localStorage.getItem(KEY) || 0);
      if (Date.now() - last < AWAY_DAYS * 864e5) return;
    } catch {
      return;
    }
    const t = window.setTimeout(() => {
      const d = ref.current;
      if (!d || d.open || document.querySelector('[role="dialog"][aria-label="Menu"]')) return;
      d.showModal();
      getLenis()?.stop();
    }, DELAY);
    return () => window.clearTimeout(t);
  }, []);

  const remember = () => {
    try {
      localStorage.setItem(KEY, String(Date.now()));
    } catch {}
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby="offer-title"
      onClose={() => {
        remember();
        getLenis()?.start();
      }}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      className={cn(
        "m-auto w-[min(100%-1.5rem,52rem)] max-w-none overflow-visible bg-transparent p-0 text-harbor",
        "max-sm:mb-3 max-sm:self-end",
        "opacity-0 translate-y-6 transition-[opacity,translate,display,overlay] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] transition-discrete",
        "open:opacity-100 open:translate-y-0 starting:open:opacity-0 starting:open:translate-y-6",
        "backdrop:bg-harbor/0 backdrop:backdrop-blur-0 backdrop:transition-[background-color,backdrop-filter,display,overlay] backdrop:duration-500 backdrop:transition-discrete",
        "open:backdrop:bg-harbor/45 open:backdrop:backdrop-blur-[3px] starting:open:backdrop:bg-harbor/0",
      )}
    >
      <div className="relative grid overflow-hidden rounded-[28px] bg-foam sm:grid-cols-[0.9fr_1fr]">
        <div className="relative h-44 bg-sand sm:h-auto sm:min-h-[26rem]">
          <Image
            src="/images/reel/facial.webp"
            alt=""
            fill
            sizes="(min-width: 640px) 24rem, 100vw"
            className="object-cover object-[60%_40%]"
          />
        </div>

        <div className="flex flex-col p-7 sm:p-10">
          <div>
            <Badge>New clients</Badge>
          </div>
          <h2 id="offer-title" className="mt-5 text-h2">
            {newClientOffer.name}
          </h2>
          <p className="mt-4 flex items-baseline gap-3">
            <span className="font-display text-display leading-none">${newClientOffer.price}</span>
            <span className="text-tide">your first facial with us</span>
          </p>
          <p className="mt-5 max-w-[30ch] text-tide">
            Our signature anti-aging facial with a collagen boost, at a special price for your first visit.
          </p>

          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-8">
            <a
              href={newClientOffer.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => ref.current?.close()}
              className={cn(
                "inline-flex h-12 items-center justify-center whitespace-nowrap rounded-full px-6 text-ui font-medium transition-colors",
                variants.primary,
              )}
            >
              Book for ${newClientOffer.price}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="cursor-pointer text-ui text-tide underline-offset-4 hover:text-harbor hover:underline"
            >
              No thanks
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => ref.current?.close()}
          autoFocus
          aria-label="Close"
          className="absolute top-3 right-3 flex size-10 cursor-pointer items-center justify-center rounded-full bg-foam/90 text-harbor ring-1 ring-hairline backdrop-blur-sm transition-colors hover:bg-mist"
        >
          <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path d="M3 3l10 10M13 3L3 13" />
          </svg>
        </button>
      </div>
    </dialog>
  );
}
