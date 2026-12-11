import { MERGED, colorOf } from "@/data/merged";
import { END, THREAD, type Vec3, looseAt, threadPoint } from "@/lib/rope";
import { poseAt } from "@/lib/ropeStory";

const WIDTH = 1600;
const HEIGHT = 1000;

/** A drawing of the rope from the first camera position, for the moment before the 3D loads and for when it cannot. */
export default function RopeStill() {
  const { from, at } = poseAt(0, WIDTH / HEIGHT);
  const minus = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const unit = (a: Vec3): Vec3 => {
    const length = Math.hypot(...a);
    return [a[0] / length, a[1] / length, a[2] / length];
  };
  const forward = unit(minus(at, from));
  const right = unit([-forward[2], 0, forward[0]]);
  const up: Vec3 = [
    right[1] * forward[2] - right[2] * forward[1],
    right[2] * forward[0] - right[0] * forward[2],
    right[0] * forward[1] - right[1] * forward[0],
  ];
  const zoom = HEIGHT / 2 / Math.tan((16 * Math.PI) / 180);
  const pieces: { depth: number; width: number; color: string; d: string }[] = [];
  MERGED.forEach((pull, thread) => {
    const start = looseAt(thread, MERGED.length);
    const points = Array.from({ length: 41 }, (_, i) => {
      const away = minus(threadPoint(thread, MERGED.length, start + ((END - 4 - start) * i) / 40), from);
      const depth = dot(away, forward);
      return { x: WIDTH * 0.66 + (dot(away, right) / depth) * zoom, y: HEIGHT * 0.54 - (dot(away, up) / depth) * zoom, depth };
    });
    for (let i = 0; i < 40; i += 8) {
      const piece = points.slice(i, i + 9);
      const depth = piece[4].depth;
      if (piece.some((point) => point.depth < 2)) continue;
      pieces.push({
        depth,
        width: (2 * THREAD * zoom) / depth,
        color: colorOf(pull.repo),
        d: "M" + piece.map((point) => `${point.x.toFixed(0)} ${point.y.toFixed(0)}`).join("L"),
      });
    }
  });
  pieces.sort((a, b) => b.depth - a.depth);
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="xMidYMid slice" fill="none" strokeLinecap="round" strokeLinejoin="round">
      {pieces.map((piece, i) => (
        <path key={i} d={piece.d} stroke={piece.color} strokeWidth={piece.width.toFixed(1)} />
      ))}
    </svg>
  );
}
