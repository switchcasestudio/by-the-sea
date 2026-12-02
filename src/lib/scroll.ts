const clamp = (value: number): number => Math.min(Math.max(value, 0), 1);

/** Reports 0 to 1 as a tall element scrolls through the viewport. */
export function trackScroll(
  element: HTMLElement,
  onProgress: (progress: number) => void,
): () => void {
  let frame = 0;
  const measure = (): void => {
    frame = 0;
    const rect = element.getBoundingClientRect();
    const travel = Math.max(rect.height - window.innerHeight, 1);
    onProgress(clamp(-rect.top / travel));
  };
  const schedule = (): void => {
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
}
