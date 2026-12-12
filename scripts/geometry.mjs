// Authoring helpers used to compute exact path data. Output is committed as static data.
const f = (n) => +n.toFixed(2);
const rad = (d) => (d * Math.PI) / 180;

export function star({ cx = 12, cy = 12.8, R, r, points = 5 }) {
  const pts = [];
  for (let k = 0; k < points * 2; k++) {
    const a = rad(-90 + (180 / points) * k);
    const rr = k % 2 === 0 ? R : r;
    pts.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]);
  }
  return "M" + pts.map(([x, y]) => `${f(x)} ${f(y)}`).join("L") + "z";
}

export function gear({ cx = 12, cy = 12, teeth = 8, R, r, tipDeg = 9, baseDeg = 14 }) {
  const step = 360 / teeth, pts = [];
  for (let i = 0; i < teeth; i++) {
    const a = -90 + i * step;
    for (const [rr, d] of [[r, -baseDeg], [R, -tipDeg], [R, tipDeg], [r, baseDeg]]) {
      pts.push([cx + rr * Math.cos(rad(a + d)), cy + rr * Math.sin(rad(a + d))]);
    }
  }
  return "M" + pts.map(([x, y]) => `${f(x)} ${f(y)}`).join("L") + "z";
}

const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const unit = ([x, y]) => { const l = Math.hypot(x, y); return [x / l, y / l]; };
function intersect(p1, d1, p2, d2) {
  const det = d1[0] * d2[1] - d1[1] * d2[0];
  const t = ((p2[0] - p1[0]) * d2[1] - (p2[1] - p1[1]) * d2[0]) / det;
  return [p1[0] + d1[0] * t, p1[1] + d1[1] * t];
}
/** Closed polygon (mitered) outlining a polyline with total width 2*h — used for knock-outs. */
export function thickPolyline(pts, h) {
  const side = (sgn) => {
    const segs = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const d = unit(sub(pts[i + 1], pts[i])), n = [-d[1] * sgn * h, d[0] * sgn * h];
      segs.push({ p: [pts[i][0] + n[0], pts[i][1] + n[1]], q: [pts[i + 1][0] + n[0], pts[i + 1][1] + n[1]], d });
    }
    const out = [segs[0].p];
    for (let i = 0; i < segs.length - 1; i++) out.push(intersect(segs[i].p, segs[i].d, segs[i + 1].p, segs[i + 1].d));
    out.push(segs[segs.length - 1].q);
    return out;
  };
  const poly = [...side(1), ...side(-1).reverse()];
  return "M" + poly.map(([x, y]) => `${f(x)} ${f(y)}`).join("L") + "z";
}

export const circlePath = (cx, cy, r) => `M${f(cx - r)} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0-${2 * r} 0z`;
