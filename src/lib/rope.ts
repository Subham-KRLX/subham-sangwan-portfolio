/** The rope of merged pull requests: one thread for each, in the order they were merged. Pure maths, no 3D library. */

export type Vec3 = [number, number, number];

/** Where the first thread joins, where the last one does, and where the rope leaves the picture. */
export const FIRST = 2;
export const LAST = 32;
export const END = 46;
export const THREAD = 0.085;
const LOOSE = 5.5;

/** A repeatable random number from 0 to 1. */
function chance(seed: number) {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
}

export function joinAt(index: number, total: number) {
  return total < 2 ? FIRST : FIRST + (index / (total - 1)) * (LAST - FIRST);
}

/** Where a thread starts, still loose. */
export function looseAt(index: number, total: number) {
  return joinAt(index, total) - LOOSE * (0.75 + chance(index) * 0.35);
}

/** The middle of the rope. */
export function core(x: number): Vec3 {
  return [x, 0.4 * Math.sin(x * 0.2), 0.3 * Math.sin(x * 0.27 + 1)];
}

/** How many threads the rope holds at `x`. */
export function threadsAt(x: number, total: number) {
  const share = (x - FIRST) / (LAST - FIRST);
  return Math.min(total, Math.max(1, 1 + share * (total - 1)));
}

/** Three strands twisted together, each a bundle of threads. The rope thickens as threads join. */
export function threadPoint(index: number, total: number, x: number): Vec3 {
  const [, cy, cz] = core(x);
  const bundle = Math.sqrt(threadsAt(x, total) / 3) * THREAD * 1.02;
  const strand = (index % 3) * ((2 * Math.PI) / 3) + x * 0.75;
  const place = Math.floor(index / 3);
  const radius = THREAD * 1.02 * Math.sqrt(place + 0.2);
  const angle = place * 2.39996 - x * 1.1;
  let y = cy + Math.cos(strand) * bundle * 1.2 + Math.cos(angle) * radius;
  let z = cz + Math.sin(strand) * bundle * 1.2 + Math.sin(angle) * radius;

  const join = joinAt(index, total);
  if (x < join) {
    const away = (join - x) / LOOSE;
    // Most loose ends hang down, which leaves room for words above.
    const spread = index % 5 === 0 ? -0.6 - chance(index + 7) * 0.7 : 1.4 + chance(index + 7) * 2.8;
    y -= away * away * spread - Math.sin(x * 1.7 + index) * 0.22 * away;
    z += away * away * (chance(index + 13) * 2.4 - 0.5) + Math.cos(x * 1.3 + index * 2) * 0.2 * away;
  }
  return [x, y, z];
}
