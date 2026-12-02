import { cn } from "@/lib/utils";
import { WORDMARK } from "./wordmark";

/*
 * The brand kit lockup, inlined so the waves can move. Put the logo inside an
 * element with the `group` class: on hover or keyboard focus each wave flows
 * out to the right and rolls back in from the left, top wave first.
 * At rest it is identical to the kit's SVG.
 */

const WAVES = [
  { d: "M4 8c6-4 12-4 18 0s12 4 18 0", opacity: 1 },
  { d: "M4 16c6-4 12-4 18 0s12 4 18 0", opacity: 0.7 },
  { d: "M4 24c6-4 12-4 18 0s12 4 18 0", opacity: 0.45 },
];

function Waves() {
  return (
    <>
      {WAVES.map((w) => (
        <path key={w.d} d={w.d} opacity={w.opacity} pathLength={1} />
      ))}
    </>
  );
}

export function Logo({
  tone = "light",
  className,
}: {
  /** "light" backgrounds: Deep Sea Glass waves, Navy wordmark. "dark": Sea Glass waves, Foam wordmark. */
  tone?: "light" | "dark";
  height?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 572.45 96"
      role="img"
      aria-label="By the Sea"
      className={cn("block h-[22px] w-auto", tone === "light" ? "text-harbor" : "text-foam", className)}
    >
      <g
        transform="translate(0 -3.99) scale(2.76)"
        fill="none"
        strokeWidth="2.6"
        strokeLinecap="round"
        className={cn("wave-mark", tone === "light" ? "stroke-glass-deep" : "stroke-glass")}
      >
        <Waves />
      </g>
      <path d={WORDMARK} fill="currentColor" transform="translate(145.73 70.56)" />
    </svg>
  );
}

/** The three-wave mark alone. Strongest wave on top. */
export function WaveMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="2 2 40 26"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      aria-hidden="true"
      className={cn("wave-mark overflow-visible", className)}
    >
      <Waves />
    </svg>
  );
}
