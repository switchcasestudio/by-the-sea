"use client";

import { useState } from "react";
import { faqs, site } from "@/content/site";
import { cn } from "@/lib/utils";
import { Container } from "../Container";
import { Reveal } from "../Reveal";

/** Each question carries a small wave. Open it and the water goes still: the wave flattens to a line. */
export function Questions() {
  const [open, setOpen] = useState<string | null>(faqs[0].id);

  return (
    <section aria-labelledby="questions-title" className="py-24 sm:py-32">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <Reveal className="lg:sticky lg:top-28">
            <h2 id="questions-title" className="max-w-[12ch] text-h1">
              Before your first visit
            </h2>
            <p className="mt-5 max-w-[30ch] text-tide">
              Anything else, call{" "}
              <a href={site.phoneHref} className="text-harbor underline underline-offset-3 hover:text-glass-deep">
                {site.phone}
              </a>{" "}
              and a person will answer.
            </p>
          </Reveal>
        </div>

        <ul className="border-t border-hairline lg:col-span-8">
          {faqs.map(({ id, question, answer }, i) => {
            const expanded = open === id;
            return (
              <li key={id} className="border-b border-hairline">
                <Reveal delay={Math.min(i, 3) * 0.04}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={`answer-${id}`}
                      onClick={() => setOpen(expanded ? null : id)}
                      className="group flex w-full cursor-pointer items-center justify-between gap-8 py-6 text-left focus-visible:outline-offset-4"
                    >
                      <span className="font-display text-h3 transition-colors group-hover:text-glass-deep">{question}</span>
                      <svg viewBox="0 0 30 12" aria-hidden="true" className="h-3 w-8 shrink-0 overflow-visible text-glass-deep">
                        <path
                          d="M2 6c3-4.5 5.5-4.5 8.7 0s5.6 4.5 8.6 0 5.7-4.5 8.7 0"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          className={cn(
                            "origin-center transition-[scale,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-box:fill-box]",
                            expanded ? "scale-y-0 opacity-0" : "scale-y-100",
                          )}
                        />
                        <path
                          d="M2 6H28.6"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          className={cn("transition-opacity duration-700", expanded ? "opacity-100" : "opacity-0")}
                        />
                      </svg>
                    </button>
                  </h3>
                  <div
                    id={`answer-${id}`}
                    inert={!expanded}
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[60ch] pr-12 pb-7 text-tide">{answer}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
