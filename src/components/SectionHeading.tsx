import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

/** Headline left, short description right, on one baseline. */
export function SectionHeading({
  id,
  title,
  description,
  className,
}: {
  id: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-5 lg:grid-cols-12 lg:gap-10", className)}>
      <Reveal className="lg:col-span-7">
        <h2 id={id} className="max-w-[18ch] text-h1">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.08} className="lg:col-span-5 lg:self-end lg:pb-1.5">
          <div className="max-w-[42ch] text-tide">{description}</div>
        </Reveal>
      )}
    </div>
  );
}
