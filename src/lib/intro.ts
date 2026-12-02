/** The home page arrival, in milliseconds from load. */
export const INTRO = {
  /** The mist sheet starts drawing back at once and takes 1.5s. */
  header: 900,
  words: 600,
  wordStep: 45,
  copy: 1300,
  action: 1420,
} as const;

export const delay = (ms: number): { animationDelay: string } => ({
  animationDelay: `${ms}ms`,
});
