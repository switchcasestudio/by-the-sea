"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { nav, site } from "@/content/site";
import { delay, INTRO } from "@/lib/intro";
import { cn } from "@/lib/utils";
import { Logo, WaveMark } from "./Logo";
import { MenuSheet } from "./MenuSheet";
import { WaveLink } from "./WaveLink";

/**
 * Two states. At the top, an open bar that belongs to the page. Once you are
 * out on the water, it gathers into a small floating capsule, a buoy, that
 * stays in reach with the links and the booking button.
 */
export function Header() {
  const pathname = usePathname();
  const home = pathname === "/";
  const [afloat, setAfloat] = useState(false);
  const [menu, setMenu] = useState(false);
  const closeMenu = useCallback(() => setMenu(false), []);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      setAfloat(window.scrollY > (home ? window.innerHeight * 0.75 : 140));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [home]);

  const onWater = home; // the home bar sits on the hero video
  const arrive = home ? { className: "animate-settle", style: delay(INTRO.header) } : { className: "", style: undefined };

  const menuButton = (extra: string) => (
    <button
      type="button"
      onClick={() => setMenu(true)}
      aria-haspopup="dialog"
      className={cn("h-10 cursor-pointer rounded-full px-4 text-ui transition-colors", extra)}
    >
      Menu
    </button>
  );

  return (
    <>
      {/* The open bar */}
      <header className={cn("absolute inset-x-0 top-3 z-40", onWater ? "text-foam" : "text-harbor", arrive.className)} style={arrive.style}>
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-6 pt-5 sm:px-12 sm:pt-7">
          <Link href="/" aria-label="By the Sea, home" className="shrink-0">
            <Logo tone={onWater ? "dark" : "light"} height={26} className="h-[22px] w-auto sm:h-[26px]" />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
            {nav.map((n) => (
              <WaveLink key={n.href} href={n.href} current={pathname === n.href}>
                {n.label}
              </WaveLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href={site.phoneHref} className="mr-3 hidden text-ui tabular-nums opacity-85 hover:opacity-100 xl:inline">
              {site.phone}
            </a>
            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "hidden h-10 items-center rounded-full px-5 text-ui font-medium transition-colors sm:flex",
                onWater ? "bg-foam text-harbor hover:bg-mist" : "bg-harbor text-foam hover:bg-glass-deep",
              )}
            >
              Book now<span className="sr-only"> (opens in a new tab)</span>
            </a>
            {menuButton(cn("lg:hidden", onWater ? "ring-1 ring-foam/60 hover:bg-foam/15" : "ring-1 ring-harbor/30 hover:bg-foam"))}
          </div>
        </div>
      </header>

      {/* The buoy */}
      <div
        inert={!afloat}
        className={cn(
          "fixed top-3 left-1/2 z-50 -translate-x-1/2 transition-[translate,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          afloat ? "translate-y-0 opacity-100" : "-translate-y-[140%] opacity-0",
        )}
      >
        <div className="flex items-center gap-1 rounded-full bg-foam/85 p-1.5 pl-3 text-harbor ring-1 ring-hairline backdrop-blur-md">
          <Link href="/" aria-label="By the Sea, home" className="flex size-10 items-center justify-center rounded-full hover:bg-mist">
            <WaveMark className="h-5 w-7 text-glass-deep" />
          </Link>
          <nav aria-label="Main, compact" className="hidden items-center md:flex">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={pathname === n.href ? "page" : undefined}
                className="rounded-full px-3.5 py-2 text-small transition-colors hover:bg-mist aria-[current=page]:bg-mist"
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <a
            href={site.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 flex h-10 items-center whitespace-nowrap rounded-full bg-harbor px-4 text-small font-medium text-foam hover:bg-glass-deep"
          >
            Book now<span className="sr-only"> (opens in a new tab)</span>
          </a>
          {menuButton("md:hidden hover:bg-mist")}
        </div>
      </div>

      <MenuSheet open={menu} onClose={closeMenu} />
    </>
  );
}
