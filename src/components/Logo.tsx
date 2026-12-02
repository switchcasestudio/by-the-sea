type Props = { className?: string };

/** Three stacked swells: the mark used in the logo and favicon. */
export function WaveMark({ className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 32 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M2 6c3.5-3 6.5-3 10 0s6.5 3 10 0 6.5-3 8 -1"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M2 12c3.5-3 6.5-3 10 0s6.5 3 10 0 6.5-3 8 -1"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity=".7"
      />
      <path
        d="M2 18c3.5-3 6.5-3 10 0s6.5 3 10 0 6.5-3 8 -1"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity=".45"
      />
    </svg>
  );
}

export function Logo({ className = "" }: Props) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <WaveMark className="h-5 w-7 text-glass-deep" />
      <span className="font-display text-[1.45rem] leading-none tracking-[-0.01em]">
        By the Sea
      </span>
    </span>
  );
}
