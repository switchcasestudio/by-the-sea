"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { setLenis } from "@/lib/lenis";
import { useReducedMotion } from "@/lib/motion";

/** Lenis smooth scrolling. Off for visitors who prefer reduced motion. */
export function SmoothScroll() {
  const reduced = useReducedMotion();
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      anchors: true,
    });
    lenisRef.current = lenis;
    setLenis(lenis);
    let frame = 0;
    const tick = (now: number) => {
      lenis.raf(now);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      lenisRef.current = null;
      setLenis(null);
    };
  }, [reduced]);

  // A new page has a new height; let Lenis measure it.
  useEffect(() => {
    lenisRef.current?.resize();
  }, [pathname]);

  return null;
}
