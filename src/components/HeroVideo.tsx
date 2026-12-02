"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Full-bleed background loop. The still poster (rendered by the parent) is always underneath,
 * so the hero looks finished before the video arrives, without JavaScript, with Save-Data on,
 * and for visitors who prefer reduced motion. Those visitors never download the video at all.
 *
 * Sources, best first: AV1 WebM (~230 KB), VP9 WebM (~270 KB), H.264 MP4 (~1.8 MB, Safari fallback).
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const saveData =
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
        ?.saveData === true;

    const start = () => {
      if (motion.matches || saveData) return;
      video.preload = "auto";
      video.play().catch(() => {
        /* Autoplay blocked: the poster stays visible. */
      });
    };
    const stop = () => {
      if (motion.matches) {
        video.pause();
        setPlaying(false);
      }
    };

    // Pause while off screen to save battery.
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
      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
        playing ? "opacity-100" : "opacity-0"
      }`}
    >
      <source src="/video/hero.av1.webm" type='video/webm; codecs="av01.0.08M.08"' />
      <source src="/video/hero.vp9.webm" type='video/webm; codecs="vp09.00.40.08"' />
      <source src="/video/hero.h264.mp4" type='video/mp4; codecs="avc1.640028"' />
    </video>
  );
}
