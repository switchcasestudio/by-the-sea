"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { nav, site } from "@/content/site";
import { softEase, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

const MORE = [
  { href: "/", label: "Home" },
  ...nav,
  { href: "/policies", label: "Appointment policies" },
] as const;

export function SiteMenu({ pill }: { pill: string }) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close whenever the page changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (e.target instanceof Node && root.current?.contains(e.target)) return;
      setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className="relative">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "flex size-[38px] cursor-pointer items-center justify-center rounded-full transition-[background-color,color,scale] duration-300 active:scale-95",
          pill,
        )}
      >
        <span className="relative block h-[11px] w-4" aria-hidden="true">
          <span
            className={cn(
              "absolute top-0 left-0 h-[1.75px] w-4 rounded-full bg-current transition-transform duration-300 ease-out",
              open && "translate-y-[4.6px] rotate-45",
            )}
          />
          <span
            className={cn(
              "absolute top-[4.6px] left-0 h-[1.75px] rounded-full bg-current transition-[width,opacity] duration-300 ease-out",
              open ? "w-4 opacity-0" : "w-3",
            )}
          />
          <span
            className={cn(
              "absolute top-[9.2px] left-0 h-[1.75px] rounded-full bg-current transition-[width,transform] duration-300 ease-out",
              open ? "w-4 -translate-y-[4.6px] -rotate-45" : "w-2",
            )}
          />
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.nav
            id={id}
            aria-label="All pages"
            className="absolute top-[46px] right-0 z-10 w-[min(20rem,calc(100vw-var(--frame)*2-28px))] origin-top-right rounded-[22px] bg-foam p-1.5 text-harbor ring-1 ring-hairline"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: reduced ? 0.1 : 0.28, ease: softEase }}
          >
            <ul>
              {MORE.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={pathname === href ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className="block rounded-[16px] px-4 py-3 font-display text-[22px] leading-none tracking-[-0.012em] transition-colors duration-200 hover:bg-mist aria-[current=page]:bg-mist"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-1.5 flex flex-col gap-1.5 border-t border-hairline px-1 pt-3 pb-1">
              <a
                href={site.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 items-center justify-center rounded-full bg-harbor text-ui font-medium text-foam hover:bg-glass-deep"
              >
                Book a treatment<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a
                href={site.phoneHref}
                className="flex h-12 items-center justify-center rounded-full text-ui text-harbor hover:bg-mist"
              >
                Call {site.phone}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
