import { MERGED, positionOf } from "../data/merged";
import { type Vec3, core, joinAt } from "./rope";

/** The stops of the rope story. `pull` is the pull request whose thread stands out. */
export const STOPS = [
  { id: "start", pull: null },
  { id: "first", pull: 2114 },
  { id: "debugger", pull: 14108 },
  { id: "hang", pull: 68118 },
  { id: "twice", pull: 5127 },
  { id: "now", pull: null },
] as const;

export type Pose = { from: Vec3; at: Vec3; aside: number; drop: number; lift: number; thread: number | null };

function poseOf(stop: number, aspect: number): Pose {
  const pull = STOPS[stop].pull;
  // A tall screen sees less to each side, so the camera steps back.
  const back = Math.max(1, Math.min(1.9, 1.25 / aspect));
  if (pull === null) {
    return stop === 0
      ? { from: [42 - (back - 1) * 12, -2.4, 9 * back], at: [31 - (back - 1) * 4, 0.4, -0.5], aside: 0.16, drop: 0.04, lift: 0.16, thread: null }
      : { from: [36, 0.6, 8.5 * back], at: [38, 0.1, 0], aside: 0.06, drop: 0.2, lift: 0.17, thread: null };
  }
  const thread = positionOf(pull);
  const x = joinAt(thread, MERGED.length) - 1;
  const [, y, z] = core(x);
  return { from: [x + 2.2, y + 1, z + 8.5 * back], at: [x, y, z], aside: 0.12, drop: 0.14, lift: 0.18, thread };
}

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const mix3 = (a: Vec3, b: Vec3, t: number): Vec3 => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];

/** The stop that the words belong to at `progress`, from 0 to 1. */
export function stopAt(progress: number) {
  return Math.round(Math.min(1, Math.max(0, progress)) * (STOPS.length - 1));
}

/** The camera at `progress`. It rests at each stop and moves between them. */
export function poseAt(progress: number, aspect: number): Pose {
  const place = Math.min(1, Math.max(0, progress)) * (STOPS.length - 1);
  const from = Math.min(STOPS.length - 2, Math.floor(place));
  const t = Math.min(1, Math.max(0, (place - from - 0.2) / 0.6));
  const ease = t * t * (3 - 2 * t);
  const a = poseOf(from, aspect);
  const b = poseOf(from + 1, aspect);
  const middle = mix3(a.from, b.from, ease);
  // The long way back to the first thread swings out, so the whole rope passes by.
  if (from === 0) middle[2] += Math.sin(ease * Math.PI) * 9;
  return {
    from: middle,
    at: mix3(a.at, b.at, ease),
    aside: mix(a.aside, b.aside, ease),
    drop: mix(a.drop, b.drop, ease),
    lift: mix(a.lift, b.lift, ease),
    thread: ease < 0.25 ? a.thread : ease > 0.75 ? b.thread : null,
  };
}
