import type { CSSProperties } from "react";
import history from "@/data/codeforces.json";

const time = (date: string) => Date.parse(date);
const first = history[0];
const last = history[history.length - 1];
const LOW = 300;
const HIGH = 1200;

const points = history.map(({ rating }, i) => ({
  x: (i / (history.length - 1)) * 100,
  y: 100 - ((rating - LOW) / (HIGH - LOW)) * 100,
}));

const line = points
  .map(({ x, y }, i) => {
    if (i === 0) return `M${x} ${y}`;
    const before = points[i - 1];
    const middle = (before.x + x) / 2;
    return `C${middle} ${before.y} ${middle} ${y} ${x} ${y}`;
  })
  .join("");

const month = new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" });

/** The Codeforces rating after every contest, drawn as one thread. */
export default function Climb() {
  const end = points[points.length - 1];
  const at = ({ x, y }: { x: number; y: number }) => ({ left: `${x}%`, top: `${y}%` }) as CSSProperties;
  return (
    <figure className="climb">
      <div className="climb-plot" role="img" aria-label={`Codeforces rating after ${history.length} contests, from ${first.rating} to ${last.rating}`}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path className="climb-thread" d={line} />
          <path className="climb-ply" d={line} />
        </svg>
        <span className="climb-dot" style={at(points[0])} />
        <span className="climb-dot" style={at(end)} />
        <b className="climb-first" style={at(points[0])}>{first.rating}</b>
        <b className="climb-last" style={at(end)}>{last.rating}</b>
      </div>
      <figcaption>
        <span>{month.format(time(first.date))}</span>
        <span>{history.length} rated contests</span>
        <span>{month.format(time(last.date))}</span>
      </figcaption>
    </figure>
  );
}
