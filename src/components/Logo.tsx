import { cn } from "@/lib/utils";

/** The brand kit's outlined lockup. 572.45 x 96. */
const RATIO = 572.45 / 96;

export function Logo({
  tone = "light",
  height = 22,
  className,
}: {
  /** "light" backgrounds get Deep Sea Glass waves and a Navy wordmark. */
  tone?: "light" | "dark";
  height?: number;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/brand/by-the-sea-horizontal-on-${tone}.svg`}
      alt="By the Sea"
      width={Math.round(height * RATIO)}
      height={height}
      className={cn("block", className)}
    />
  );
}

/** The three-wave mark alone. Strongest wave on top. */
export function WaveMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M2 6c6-4 12-4 18 0s12 4 18 0" />
      <path d="M2 14c6-4 12-4 18 0s12 4 18 0" opacity=".7" />
      <path d="M2 22c6-4 12-4 18 0s12 4 18 0" opacity=".45" />
    </svg>
  );
}
