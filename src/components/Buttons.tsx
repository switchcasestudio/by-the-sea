import Link from "next/link";
import { site } from "@/content/site";

const base =
  "inline-flex items-center justify-center rounded-full px-6 py-3 text-[0.95rem] font-medium transition-colors";

type Tone = "dark" | "light";

const solid: Record<Tone, string> = {
  dark: "bg-harbor text-foam hover:bg-glass-deep",
  light: "bg-foam text-harbor hover:bg-mist",
};

const outline: Record<Tone, string> = {
  dark: "border border-harbor/25 text-harbor hover:border-harbor",
  light: "border border-foam/50 text-foam hover:border-foam hover:bg-foam/10",
};

export function BookButton({
  label = "Book a treatment",
  tone = "dark",
  className = "",
}: {
  label?: string;
  /** "light" is for use on photos and video. */
  tone?: Tone;
  className?: string;
}) {
  return (
    <a
      href={site.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${solid[tone]} ${className}`}
    >
      {label}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function QuietLink({
  href,
  children,
  tone = "dark",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <Link href={href} className={`${base} ${outline[tone]} ${className}`}>
      {children}
    </Link>
  );
}
