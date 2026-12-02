"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** The shots, in order. Sea, then the treatment room, and back to the water. */
const SHOTS = ["sea", "silk", "facial", "gold", "shore", "water"] as const;
const HOLD = 5600; // ms each shot is on screen before the next fades in
const FADE = 1400; // ms crossfade

const noop = () => () => {};
const readSaveData = () =>
  (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;

/**
 * One hero, several shots. Each shot fades in over the last and drifts slowly
 * closer while it plays. Only the shot on screen and the next one load.
 * Everything stops off screen, for reduced motion, for Save-Data, and when the
 * visitor presses Pause.
 */
export function HeroReel() {
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const saveData = useSyncExternalStore(noop, readSaveData, () => false);
  const still = reduced || saveData;
  const running = !still && !paused && visible;

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Play the current shot, warm up the next, and rest the others once the fade is done.
  useEffect(() => {
    const current = videos.current[index];
    if (!current) return;
    if (!running) {
      current.pause();
      return;
    }
    current.preload = "auto";
    current.play().catch(() => setPaused(true));
    const next = videos.current[(index + 1) % SHOTS.length];
    if (next) next.preload = "auto";
    const rest = window.setTimeout(() => {
      videos.current.forEach((v, i) => {
        if (v && i !== index) {
          v.pause();
          v.currentTime = 0;
        }
      });
    }, FADE);
    return () => window.clearTimeout(rest);
  }, [index, running]);

  // Move on after HOLD, waiting a moment longer if the next shot isn't ready.
  useEffect(() => {
    if (!running || !started) return;
    let timer = 0;
    const advance = () => {
      const next = videos.current[(index + 1) % SHOTS.length];
      if (next && next.readyState < 3) {
        timer = window.setTimeout(advance, 400);
        return;
      }
      setIndex((i) => (i + 1) % SHOTS.length);
    };
    timer = window.setTimeout(advance, HOLD);
    return () => window.clearTimeout(timer);
  }, [index, running, started]);

  return (
    <div ref={box} className="absolute inset-0">
      {!still &&
        SHOTS.map((id, i) => (
          <video
            key={id}
            ref={(el) => {
              videos.current[i] = el;
            }}
            muted
            playsInline
            loop
            preload="none"
            aria-hidden="true"
            tabIndex={-1}
            onPlaying={i === 0 ? () => setStarted(true) : undefined}
            className={cn(
              "absolute inset-0 h-full w-full object-cover transition-[opacity,scale] ease-linear",
              i === index && started ? "scale-[1.06] opacity-100" : "scale-100 opacity-0",
            )}
            style={{ transitionDuration: `${FADE}ms, ${HOLD + FADE * 2}ms` }}
          >
            <source src={`/video/reel/${id}.av1.webm`} type='video/webm; codecs="av01.0.08M.08"' />
            <source src={`/video/reel/${id}.h264.mp4`} type='video/mp4; codecs="avc1.640028"' />
          </video>
        ))}

      {/* Scrim under the headline, above the footage, below the Pause button. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_top,rgb(30_51_70/0.78)_0%,rgb(30_51_70/0.36)_42%,rgb(30_51_70/0)_78%)]"
      />

      {!still && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="absolute right-5 bottom-16 z-10 flex h-9 cursor-pointer items-center gap-2 rounded-full bg-harbor/30 px-3.5 text-small text-foam ring-1 ring-foam/50 backdrop-blur-sm transition-colors hover:bg-foam hover:text-harbor sm:right-8 sm:bottom-20"
        >
          <span aria-hidden="true" className="flex h-3 w-3 items-center justify-center gap-[3px]">
            {paused ? (
              <span className="h-0 w-0 border-y-[6px] border-l-[9px] border-y-transparent border-l-current" />
            ) : (
              <>
                <span className="h-3 w-[3px] rounded-full bg-current" />
                <span className="h-3 w-[3px] rounded-full bg-current" />
              </>
            )}
          </span>
          {paused ? "Play" : "Pause"}
          <span className="sr-only"> background video</span>
        </button>
      )}
    </div>
  );
}
