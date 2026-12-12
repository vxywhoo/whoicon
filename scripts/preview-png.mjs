import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Resvg } from "@resvg/resvg-js";
import { writeFileSync } from "node:fs";
import * as W from "../dist/index.js";
import { iconMeta } from "../dist/meta.js";

const cols = 5, cell = 150, big = 96, pad = 20;
const rows = Math.ceil(iconMeta.length / cols);
const sectionH = rows * (cell + 30) + 40;
const width = cols * cell + pad * 2, height = sectionH * 2 + 130;
const ink = "#1e293b", accent = "#2563EB";
let out = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="#fff"/>`;
const inner = (name, variant, size, color) =>
  renderToStaticMarkup(createElement(W[name], { variant, size, color })).replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");
const place = (name, variant, x, y, size, color, guide) => {
  const s = size / 24;
  let g = `<g transform="translate(${x},${y}) scale(${s})">`;
  if (guide) g += `<rect width="24" height="24" fill="none" stroke="#cbd5e1" stroke-width=".1"/><rect x="2" y="2" width="20" height="20" fill="none" stroke="#93c5fd" stroke-width=".1" stroke-dasharray=".4 .4"/><path d="M12 0v24M0 12h24" stroke="#e2e8f0" stroke-width=".08"/>`;
  g += `<g fill="${variant === "filled" ? color : "none"}" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner(name, variant, size, color)}</g></g>`;
  return g;
};
["outline", "filled"].forEach((variant, si) => {
  const y0 = si * sectionH + 30;
  out += `<text x="${pad}" y="${y0}" font-family="sans-serif" font-size="16" font-weight="700" fill="${ink}">${variant.toUpperCase()} — ${big}px with 24-grid guide</text>`;
  iconMeta.forEach((m, i) => {
    const x = pad + (i % cols) * cell + (cell - big) / 2, y = y0 + 20 + Math.floor(i / cols) * (cell + 30);
    out += place(m.name, variant, x, y, big, si ? accent : ink, true);
    out += `<text x="${x + big / 2}" y="${y + big + 18}" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#64748b">${m.name}</text>`;
  });
});
const ry = sectionH * 2 + 20;
out += `<text x="${pad}" y="${ry}" font-family="sans-serif" font-size="16" font-weight="700" fill="${ink}">Real size 24px (outline / filled)</text>`;
iconMeta.forEach((m, i) => {
  out += place(m.name, "outline", pad + i * 38, ry + 15, 24, ink, false);
  out += place(m.name, "filled", pad + i * 38, ry + 55, 24, accent, false);
});
out += `</svg>`;
const png = new Resvg(out, { fitTo: { mode: "zoom", value: 1.5 }, font: { loadSystemFonts: true } }).render().asPng();
writeFileSync(process.argv[2] ?? "preview.png", png);
console.log("wrote preview");
