import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { createElement } from "react";
import { renderToStaticMarkup as html } from "react-dom/server";
import * as esm from "whoicon";
import { iconMeta } from "whoicon/meta";
const cjs = createRequire(import.meta.url)("whoicon");

const names = iconMeta.map((m) => m.name);
assert.deepEqual(Object.keys(esm).filter((k) => names.includes(k)).sort(), [...names].sort(), "ESM exports match meta");
assert.deepEqual(Object.keys(cjs).filter((k) => names.includes(k)).sort(), [...names].sort(), "CJS exports match meta");

const seen = new Map();
for (const n of names) {
  for (const variant of ["outline", "filled"]) {
    const out = html(createElement(esm[n], { variant }));
    assert.match(out, /^<svg[^>]*viewBox="0 0 24 24"/, `${n}/${variant} renders svg`);
    assert.doesNotMatch(out, /NaN|undefined/, `${n}/${variant} no NaN/undefined`);
    if (variant === "outline") { assert.ok(!seen.has(out), `${n} duplicates ${seen.get(out)}`); seen.set(out, n); }
  }
  assert.equal(html(createElement(cjs[n])), html(createElement(esm[n])), `${n} ESM==CJS`);
}

const H = esm.Home;
const o = html(createElement(H, { size: 32, color: "#2563EB", strokeWidth: 3, className: "x", style: { opacity: .5 }, "data-testid": "t" }));
assert.match(o, /width="32" height="32"/); assert.match(o, /stroke="#2563EB"/); assert.match(o, /stroke-width="3"/);
assert.match(o, /class="whoicon whoicon-home x"/); assert.match(o, /data-testid="t"/); assert.match(o, /opacity:0.5/);
assert.match(o, /fill="none"/);
assert.match(html(createElement(H, { size: 48, strokeWidth: 2, absoluteStrokeWidth: true })), /stroke-width="1"/);
assert.match(html(createElement(H, { variant: "filled", color: "red" })), /fill="red"/);
assert.match(html(createElement(H, { fill: "#fff0" })), /fill="#fff0"/);
assert.match(html(createElement(H, { stroke: "blue", color: "red" })), /stroke="blue"/);
assert.match(html(createElement(H, { "aria-label": "Home" })), /aria-label="Home"/);
assert.doesNotMatch(html(createElement(H, { "aria-label": "Home" })), /aria-hidden/);
assert.match(html(createElement(H)), /aria-hidden="true"/);
console.log(`✔ smoke tests passed (${names.length} icons × 2 variants, ESM+CJS, props)`);
