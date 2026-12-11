import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";
import { runInNewContext } from "node:vm";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";

const pageUrl = new URL("../src/app/projects/porsche-911-studio/page.tsx", import.meta.url);
const require = createRequire(pageUrl);
const { outputText } = ts.transpileModule(readFileSync(pageUrl, "utf8"), {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    jsx: ts.JsxEmit.ReactJSX,
    esModuleInterop: true,
  },
});
const compiled = { exports: {} };
runInNewContext(outputText, { module: compiled, exports: compiled.exports, require });
const page = compiled.exports;
const markup = renderToStaticMarkup(createElement(page.default));

test("the Porsche case study has route-specific metadata and one main heading", () => {
  assert.equal(page.metadata.alternates.canonical, "/projects/porsche-911-studio");
  assert.equal(page.metadata.openGraph.url, page.metadata.alternates.canonical);
  assert.equal((markup.match(/<h1\b/g) || []).length, 1);
  assert.match(markup, /href="\/#projects"/);
});

test("the photo exists and is described", () => {
  const photo = readFileSync(new URL("../public/projects/porsche-workshop.webp", import.meta.url));
  assert.equal(photo.subarray(8, 12).toString(), "WEBP");
  assert.match(markup, /alt="A red 911 Turbo lifted apart/);
});

test("the write-up preserves the important prototype limitations", () => {
  for (const text of [
    "not an official Porsche service",
    "sync to another device",
    "Karol Miklas",
    "does not sell anything",
  ]) assert.ok(markup.includes(text), `Missing limitation: ${text}`);
});

test("the source links are pinned and the new-tab links are protected", () => {
  const sourceLinks = [...markup.matchAll(/href="([^"]+\/blob\/[^"]+)"/g)];
  assert.equal(sourceLinks.length, 5);
  for (const [, href] of sourceLinks) assert.ok(href.includes("/blob/d2dd1aad21cbb108b408d231aaabf1691fd96dd3/"));
  for (const [, attributes] of markup.matchAll(/<a\b([^>]+)>/g)) {
    if (attributes.includes('target="_blank"')) assert.ok(attributes.includes('rel="noopener noreferrer"'));
  }
});
