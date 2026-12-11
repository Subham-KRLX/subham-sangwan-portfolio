import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";
import ts from "typescript";

function load(path, modules = {}) {
  const { outputText } = ts.transpileModule(readFileSync(new URL(path, import.meta.url), "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true },
  });
  const compiled = { exports: {} };
  runInNewContext(outputText, { module: compiled, exports: compiled.exports, require: (id) => modules[id] });
  return compiled.exports;
}

const list = JSON.parse(readFileSync(new URL("../src/data/merged.json", import.meta.url), "utf8"));
const rope = load("../src/lib/rope.ts");
const merged = load("../src/data/merged.ts", { "./merged.json": { default: list, __esModule: true } });
const story = load("../src/lib/ropeStory.ts", { "../data/merged": merged, "./rope": rope });

test("every thread is a different pull request, oldest first, in a listed project", () => {
  assert.equal(new Set(list.map((pull) => pull.repo + pull.number)).size, list.length);
  const repos = merged.PROJECTS.map((project) => project.repo);
  for (const [i, pull] of list.entries()) {
    assert.match(pull.repo, /^(apache|microsoft)\//);
    assert.ok(repos.includes(pull.repo), pull.repo);
    assert.ok(i === 0 || list[i - 1].date <= pull.date, `out of order: ${pull.number}`);
    assert.ok(pull.title && !pull.title.includes("\u2026"), `bad title: ${pull.title}`);
  }
});

test("the total in the page descriptions matches the list", () => {
  for (const file of ["../src/app/layout.tsx", "../src/app/opengraph-image.tsx"]) {
    assert.ok(readFileSync(new URL(file, import.meta.url), "utf8").includes(`${merged.TOTAL} pull requests merged`), file);
  }
});

test("every thread starts loose and ends inside the rope, without a jump", () => {
  for (let i = 0; i < list.length; i++) {
    const join = rope.joinAt(i, list.length);
    assert.ok(rope.looseAt(i, list.length) < join);
    let last = rope.threadPoint(i, list.length, rope.looseAt(i, list.length));
    for (let x = last[0]; x < rope.END; x += 0.05) {
      const point = rope.threadPoint(i, list.length, x);
      assert.ok(point.every(Number.isFinite));
      assert.ok(Math.hypot(...point.map((value, k) => value - last[k])) < 0.6, `thread ${i} jumps at ${x}`);
      last = point;
    }
    const [, y, z] = rope.threadPoint(i, list.length, rope.END);
    const [, cy, cz] = rope.core(rope.END);
    assert.ok(Math.hypot(y - cy, z - cz) < 1.6);
  }
});

test("the story stops on pull requests that exist and the camera moves without a jump", () => {
  for (const stop of story.STOPS) if (stop.pull !== null) assert.ok(merged.positionOf(stop.pull) >= 0, `${stop.pull}`);
  for (const aspect of [0.46, 1.6, 2.3]) {
    let last = story.poseAt(0, aspect);
    for (let p = 0; p <= 1.001; p += 0.001) {
      const pose = story.poseAt(p, aspect);
      assert.ok(Math.hypot(...pose.from.map((value, k) => value - last.from[k])) < 1, `jump at ${p}`);
      last = pose;
    }
  }
  assert.equal(story.stopAt(-1), 0);
  assert.equal(story.stopAt(2), story.STOPS.length - 1);
});

test("the rating chart is in date order and the page shows its best rating", () => {
  const history = JSON.parse(readFileSync(new URL("../src/data/codeforces.json", import.meta.url), "utf8"));
  for (let i = 1; i < history.length; i++) assert.ok(history[i - 1].date <= history[i].date);
  const best = Math.max(...history.map((contest) => contest.rating));
  assert.ok(readFileSync(new URL("../src/app/page.tsx", import.meta.url), "utf8").includes(`rating: "${best}"`));
});
