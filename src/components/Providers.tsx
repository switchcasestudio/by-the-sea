"use client";

import type { ReactNode } from "react";
import { ReducedMotionProvider } from "@/lib/motion";
import { SmoothScroll } from "./SmoothScroll";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ReducedMotionProvider>
      <SmoothScroll />
      {children}
    </ReducedMotionProvider>
  );
}
