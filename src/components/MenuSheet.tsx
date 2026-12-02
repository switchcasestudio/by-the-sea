"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { nav, site } from "@/content/site";
import { getLenis } from "@/lib/lenis";
import { softEase, useReducedMotion } from "@/lib/motion";
import { Logo } from "./Logo";

const LINKS = [{ href: "/", label: "Home" }, ...nav, { href: "/policies", label: "Appointment policies" }];

/** The menu comes in like the tide: a Sea Mist sheet with a wave hem rolls down over the page. */
export function MenuSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      html.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          data-lenis-prevent
          className="fixed inset-0 z-[60] flex flex-col bg-mist text-harbor"
          initial={reduced ? { opacity: 0 } : { y: "-100%" }}
          animate={reduced ? { opacity: 1 } : { y: 0 }}
          exit={reduced ? { opacity: 0 } : { y: "-100%" }}
          transition={{ duration: reduced ? 0.15 : 0.75, ease: softEase }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 1600 80"
            preserveAspectRatio="none"
            className="absolute top-full left-0 h-16 w-full fill-mist"
          >
            <path d="M0 0H1600V30Q1400 76 1200 34T800 34T400 34T0 30Z" />
          </svg>
          <div className="flex items-center justify-between px-6 pt-6 sm:px-12 sm:pt-8">
            <Link href="/" onClick={onClose} aria-label="By the Sea, home" className="group">
              <Logo className="h-[22px]" />
            </Link>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="h-10 cursor-pointer rounded-full px-4 text-ui ring-1 ring-harbor/30 hover:bg-foam"
            >
              Close
            </button>
          </div>
          <nav aria-label="All pages" className="flex flex-1 flex-col justify-center px-6 sm:px-12">
            <ul>
              {LINKS.map(({ href, label }, i) => (
                <motion.li
                  key={href}
                  initial={reduced ? false : { opacity: 0, y: 16, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ delay: reduced ? 0 : 0.3 + i * 0.05, duration: 0.7, ease: softEase }}
                >
                  <Link
                    href={href}
                    onClick={onClose}
                    aria-current={pathname === href ? "page" : undefined}
                    className="block py-1.5 font-display text-h1 transition-colors hover:text-glass-deep aria-[current=page]:text-glass-deep"
                  >
                    {label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-wrap items-center gap-3 border-t border-hairline px-6 py-6 sm:px-12">
            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 items-center rounded-full bg-harbor px-6 text-ui font-medium text-foam hover:bg-glass-deep"
            >
              Book a treatment<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={site.phoneHref} className="text-ui underline underline-offset-3">
              Call {site.phone}
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
