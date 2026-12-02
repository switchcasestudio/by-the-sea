import type Lenis from "lenis";

/** The page's one Lenis instance, so a sheet can pause it and a control can glide to a spot. */
let current: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  current = l;
};
export const getLenis = () => current;

export function glideTo(y: number) {
  if (current) current.scrollTo(y);
  else window.scrollTo({ top: y, behavior: "smooth" });
}
