import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** A text link whose underline is a small wave that draws itself on hover and on the current page. */
export function WaveLink({
  href,
  current,
  children,
  className,
}: {
  href: string;
  current?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={cn("group relative inline-flex flex-col items-center pb-2 text-ui", className)}
    >
      {children}
      <svg
        viewBox="0 0 40 6"
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 h-1.5 w-[calc(100%+4px)] -translate-x-1/2 overflow-visible"
      >
        <path
          d="M1 3c4-3 6-3 9.5 0s6 3 9.5 0 6-3 9.5 0 6 3 9.5 0"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          vectorEffect="non-scaling-stroke"
          className="[stroke-dashoffset:1] transition-[stroke-dashoffset] duration-700 ease-out group-hover:[stroke-dashoffset:0] group-focus-visible:[stroke-dashoffset:0] group-aria-[current=page]:[stroke-dashoffset:0]"
        />
      </svg>
    </Link>
  );
}
