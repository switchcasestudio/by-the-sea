"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type LoopSources = { av1: string; vp9?: string; h264: string };

/**
 * A silent background loop over a still poster (the parent renders the poster).
 * Visitors who prefer reduced motion, or have Save-Data on, never download it.
 * It only plays while on screen.
 */
export function LoopVideo({ sources, className }: { sources: LoopSources; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const saveData =
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;

    const start = () => {
      if (motion.matches || saveData) return;
      video.preload = "auto";
      video.play().catch(() => {
        /* Autoplay blocked: the poster stays. */
      });
    };
    const stop = () => {
      if (motion.matches) {
        video.pause();
        setPlaying(false);
      }
    };
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) start();
      else video.pause();
    });
    io.observe(video);
    motion.addEventListener("change", stop);
    return () => {
      io.disconnect();
      motion.removeEventListener("change", stop);
    };
  }, []);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={() => setPlaying(true)}
      className={cn(
        "absolute inset-0 h-full w-full object-cover transition-opacity duration-1000",
        playing ? "opacity-100" : "opacity-0",
        className,
      )}
    >
      <source src={sources.av1} type='video/webm; codecs="av01.0.08M.08"' />
      {sources.vp9 && <source src={sources.vp9} type='video/webm; codecs="vp09.00.40.08"' />}
      <source src={sources.h264} type='video/mp4; codecs="avc1.640028"' />
    </video>
  );
}
