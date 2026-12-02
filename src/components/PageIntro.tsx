import type { ReactNode } from "react";
import { Container } from "./Container";
import { Reveal } from "./Reveal";

/** Title block for inner pages. Clears the open bar. */
export function PageIntro({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <section className="pt-36 pb-12 sm:pt-48 sm:pb-16">
      <Container>
        <Reveal>
          <h1 className="max-w-[16ch] text-display">{title}</h1>
        </Reveal>
        {children && (
          <Reveal delay={0.08} className="mt-6 max-w-[40rem] text-lead text-tide">
            {children}
          </Reveal>
        )}
      </Container>
    </section>
  );
}
