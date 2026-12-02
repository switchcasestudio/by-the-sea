import Link from "next/link";
import { site } from "@/content/site";

const base =
  "inline-flex items-center justify-center rounded-full px-6 py-3 text-[0.95rem] font-medium transition-colors";

export function BookButton({
  label = "Book a treatment",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <a
      href={site.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} bg-harbor text-foam hover:bg-glass-deep ${className}`}
    >
      {label}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function QuietLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`${base} border border-harbor/25 text-harbor hover:border-harbor ${className}`}
    >
      {children}
    </Link>
  );
}
