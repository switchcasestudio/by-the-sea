/**
 * A fixed rounded window the page scrolls behind. The huge spread shadow paints
 * Sea Mist everywhere outside the window, so every section meets the frame with
 * the same 26px corner. On phones the frame has no bottom edge.
 */
export function SiteFrame() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-[var(--frame-top)] right-[var(--frame-right)] bottom-[var(--frame-bottom)] left-[var(--frame-left)] z-40 rounded-[26px] shadow-[0_0_0_100vmax_var(--color-mist),0_0_0_1px_rgb(30_51_70/0.07)] phone:-bottom-12"
    />
  );
}
