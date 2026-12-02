import Link from "next/link";
import { nav, site } from "@/content/site";
import { Logo } from "./Logo";
import { BookButton } from "./Buttons";

export function Header() {
  return (
    <header className="relative z-20 bg-mist">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-foam focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-5 sm:px-8">
        <Link href="/" aria-label="By the Sea, home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[0.95rem] text-tide transition-colors hover:text-harbor"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a href={site.phoneHref} className="text-[0.95rem] text-tide hover:text-harbor">
            {site.phone}
          </a>
          <BookButton label="Book now" className="px-5 py-2.5" />
        </div>

        {/* Mobile menu: works without JavaScript. */}
        <details className="group lg:hidden">
          <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full border border-harbor/25 px-4 py-2 text-[0.95rem] [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Menu</span>
            <span className="hidden group-open:inline">Close</span>
          </summary>
          <div className="absolute inset-x-0 top-full border-t border-harbor/10 bg-mist px-5 pb-8 pt-4 shadow-[0_20px_40px_-24px_rgba(30,51,70,0.35)]">
            <nav aria-label="Mobile" className="flex flex-col">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="border-b border-harbor/10 py-3.5 font-display text-2xl"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-6 flex flex-col gap-3">
              <BookButton label="Book now" />
              <a href={site.phoneHref} className="text-center text-tide">
                Call {site.phone}
              </a>
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}
