/**
 * The one moving thing on the site: a slow tide line where one section meets the next.
 * Each layer is twice the viewport wide and drifts by half its width, so the loop is seamless.
 * Stops entirely when the visitor prefers reduced motion.
 */
type Props = {
  /** Tailwind text color class for the front wave; match the section below. */
  to?: string;
  className?: string;
};

const swell =
  "M0 30 Q200 6 400 30 T800 30 T1200 30 T1600 30 V60 H0 Z";
const ripple =
  "M0 36 Q100 24 200 36 T400 36 T600 36 T800 36 T1000 36 T1200 36 T1400 36 T1600 36 V60 H0 Z";

export function Tideline({ to = "text-foam", className = "" }: Props) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative h-14 overflow-hidden sm:h-16 ${className}`}
    >
      <svg
        viewBox="0 0 1600 60"
        preserveAspectRatio="none"
        className="absolute inset-y-0 left-0 h-full w-[200%] animate-drift-slow text-glass/45"
      >
        <path d={swell} fill="currentColor" />
      </svg>
      <svg
        viewBox="0 0 1600 60"
        preserveAspectRatio="none"
        className={`absolute inset-y-0 left-0 h-full w-[200%] animate-drift ${to}`}
      >
        <path d={ripple} fill="currentColor" />
      </svg>
    </div>
  );
}
