import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/** Brand kit UI: pill buttons, words only, no arrows. */
const base =
  "inline-flex h-12 shrink-0 items-center justify-center whitespace-nowrap rounded-full px-6 text-ui font-medium transition-[background-color,border-color,color,scale] duration-200 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-glass";

export const variants = {
  /** Harbor Navy pill, Foam label. */
  primary: "bg-harbor text-foam hover:bg-glass-deep",
  /** 1px Navy border. Hover fills with Sea Mist. */
  outline: "border border-harbor text-harbor hover:bg-mist",
  /** On photos and video: Foam border over a navy tint. */
  photo:
    "border border-foam bg-harbor/28 text-foam backdrop-blur-sm hover:bg-foam hover:text-harbor",
  /** Solid Foam on photos. */
  light: "bg-foam text-harbor hover:bg-mist",
} as const;

export type Variant = keyof typeof variants;

export function BookButton({
  label = "Book a treatment",
  variant = "primary",
  className,
}: {
  label?: string;
  variant?: Variant;
  className?: string;
}) {
  return (
    <a
      href={site.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(base, variants[variant], className)}
    >
      {label}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "outline",
  external = false,
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
}) {
  const cls = cn(base, variants[variant], className);
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

/** Kept for existing pages. */
export function QuietLink(props: {
  href: string;
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <ButtonLink
      href={props.href}
      variant={props.tone === "light" ? "photo" : "outline"}
      className={props.className}
    >
      {props.children}
    </ButtonLink>
  );
}

/** Sunlit Shell pill, Navy Medium label. One per view. */
export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-shell px-3 py-1 text-small font-medium text-harbor">
      {children}
    </span>
  );
}
