import { ImageResponse } from "next/og";

export const alt = "Subham Sangwan | Open-source and full-stack developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const THREADS = ["#86b7a5", "#7799c4", "#86b7a5", "#41828a", "#86b7a5", "#ecca85", "#86b7a5", "#d8929c"];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", padding: 72, background: "#e4ebe8", color: "#1c2f30", position: "relative" }}>
        <div style={{ display: "flex", fontSize: 104, fontWeight: 700, letterSpacing: -5, lineHeight: 1 }}>Subham Sangwan</div>
        <div style={{ display: "flex", fontSize: 36, marginTop: 28, maxWidth: 820 }}>
          60+ pull requests merged into Apache and Microsoft projects
        </div>
        <svg width="1200" height="300" viewBox="0 0 1200 300" style={{ position: "absolute", left: 0, bottom: 0 }} fill="none">
          {THREADS.map((color, i) => (
            <path
              key={i}
              d={`M-20 ${20 + i * 36} C 260 ${20 + i * 36}, 380 ${110 + i * 12}, 620 ${110 + i * 12} S 980 ${124 + (i % 2 ? 1 : -1) * 10 + i * 10}, 1220 ${124 + i * 10}`}
              stroke={color}
              strokeWidth="17"
              strokeLinecap="round"
            />
          ))}
        </svg>
      </div>
    ),
    size,
  );
}
