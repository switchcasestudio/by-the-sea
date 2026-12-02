"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { faqs, site } from "@/content/site";
import { softEase, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Container } from "../Container";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

export function Questions() {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState<string | null>(faqs[0].id);

  return (
    <section aria-labelledby="questions-title" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          id="questions-title"
          title="Before your first visit"
          description={
            <>
              Anything else, call{" "}
              <a href={site.phoneHref} className="text-harbor underline underline-offset-3 hover:text-glass-deep">
                {site.phone}
              </a>{" "}
              and a person will answer.
            </>
          }
        />
        <ul className="mt-12 flex flex-col gap-2 sm:mt-16">
          {faqs.map(({ id, question, answer }, i) => {
            const expanded = open === id;
            return (
              <li key={id}>
                <Reveal
                  delay={Math.min(i, 3) * 0.05}
                  className={cn(
                    "overflow-hidden rounded-[18px] transition-colors duration-300",
                    expanded ? "bg-foam" : "bg-foam/55 hover:bg-foam",
                  )}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={`answer-${id}`}
                      onClick={() => setOpen(expanded ? null : id)}
                      className="flex w-full cursor-pointer items-start justify-between gap-8 rounded-t-[18px] px-5 pt-6 pb-5 text-left focus-visible:-outline-offset-2 sm:px-7"
                    >
                      <span className="max-w-[32ch] font-display text-h3">{question}</span>
                      <span aria-hidden="true" className="relative mt-1.5 flex size-6 shrink-0 items-center justify-center">
                        <span className="absolute h-[1.5px] w-4 rounded-full bg-harbor" />
                        <span
                          className={cn(
                            "absolute h-4 w-[1.5px] rounded-full bg-harbor transition-transform duration-400 ease-out",
                            expanded ? "scale-y-0" : "scale-y-100",
                          )}
                        />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {expanded && (
                      <motion.div
                        id={`answer-${id}`}
                        initial={reduced ? { opacity: 0 } : { height: 0 }}
                        animate={reduced ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                        exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: reduced ? 0.1 : 0.4, ease: softEase }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[60ch] px-5 pr-12 pb-7 text-tide sm:px-7 sm:pr-16">{answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
