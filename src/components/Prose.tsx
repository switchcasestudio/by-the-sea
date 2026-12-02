import type { ReactNode } from "react";
import { Container } from "./Container";

/** Long-form text for policy pages, on a Foam panel. */
export function Prose({ children }: { children: ReactNode }) {
  return (
    <Container className="pb-24 sm:pb-32">
      <div className="max-w-3xl rounded-[22px] bg-foam px-6 py-10 sm:px-12 sm:py-14 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-glass-deep [&_h2]:mt-12 [&_h2]:text-h3 [&_h2:first-child]:mt-0 [&_li]:mt-2 [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </div>
    </Container>
  );
}
