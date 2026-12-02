/**
 * Sea glass shapes. Each is a border-radius, so a photo can move from one
 * pebble to the next with a plain CSS transition.
 */
export const PEBBLES = [
  "58% 42% 47% 53% / 46% 54% 46% 54%",
  "42% 58% 60% 40% / 55% 40% 60% 45%",
  "50% 50% 38% 62% / 60% 48% 52% 40%",
  "63% 37% 52% 48% / 42% 58% 42% 58%",
] as const;

export const pebble = (i: number) => PEBBLES[i % PEBBLES.length];
