import { cn } from "@/lib/utils";

/**
 * The tide line: the one soft wave edge between sections. Each layer is twice
 * the width and drifts by half, so the loop is seamless. One cycle every 24s.
 * Stops for visitors who prefer reduced motion.
 */
const swell = "M0 30 Q200 8 400 30 T800 30 T1200 30 T1600 30 V60 H0 Z";
const ripple =
  "M0 36 Q100 26 200 36 T400 36 T600 36 T800 36 T1000 36 T1200 36 T1400 36 T1600 36 V60 H0 Z";

export function Tideline({
  to = "text-mist",
  back = "text-glass/40",
  className,
}: {
  /** Text color class for the front wave: match the section below. */
  to?: string;
  back?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none relative h-8 overflow-hidden sm:h-14", className)}
    >
      <svg
        viewBox="0 0 1600 60"
        preserveAspectRatio="none"
        className={cn("absolute inset-y-0 left-0 h-full w-[200%] animate-drift-slow", back)}
      >
        <path d={swell} fill="currentColor" />
      </svg>
      <svg
        viewBox="0 0 1600 60"
        preserveAspectRatio="none"
        className={cn("absolute inset-y-0 left-0 h-full w-[200%] animate-drift", to)}
      >
        <path d={ripple} fill="currentColor" />
      </svg>
    </div>
  );
}
