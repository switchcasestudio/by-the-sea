/** The home page intro, as milliseconds from page load. One clock, one sequence. */
export const INTRO = {
  scrim: 120,
  nav: 360,
  navStep: 60,
  headline: 480,
  headlineStep: 130,
  copy: 860,
  action: 980,
} as const;

export const delay = (ms: number): { animationDelay: string } => ({
  animationDelay: `${ms}ms`,
});
