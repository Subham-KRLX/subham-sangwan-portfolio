# Subham Sangwan

My portfolio: **[subham-sangwan-portfolio-kappa.vercel.app](https://subham-sangwan-portfolio-kappa.vercel.app/)**

![The home page: a rope of coloured threads that starts frayed on the left and gets thicker to the right](docs/home.webp)

Every thread in the rope is one of my pull requests merged into an Apache or Microsoft project. It starts with the first one and gets thicker with each one after. Scroll to follow it, and click a thread to open its pull request.

## Run it

You need Node.js 20.9 or newer.

```bash
git clone https://github.com/Subham-KRLX/subham-sangwan-portfolio.git
cd subham-sangwan-portfolio
npm install
npm run dev
```

Then open http://localhost:3000.

## How it works

| File | What it does |
| --- | --- |
| `src/data/merged.json` | The pull requests, oldest first |
| `src/data/codeforces.json` | My Codeforces rating after each contest |
| `src/lib/rope.ts` | Where each thread goes |
| `src/lib/ropeStory.ts` | Where the camera goes as you scroll |
| `src/components/rope/RopeScene.tsx` | Draws the rope in 3D |
| `src/components/rope/RopeStill.tsx` | Draws it as a picture when there is no 3D |
| `src/app/projects/` | How I built the Porsche and wine projects |

Built with Next.js, React, TypeScript and Three.js.

## Check it

```bash
npm run lint
npm test
npm run build
npm run check:links
```

When a pull request merges, add it to the end of `src/data/merged.json` and the total updates itself. Every ten, also change it in `layout.tsx` and `opengraph-image.tsx`; a test fails if you forget.
