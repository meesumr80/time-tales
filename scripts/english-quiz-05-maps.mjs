// Draws one map per continent and a zoomed map for every small country: src/english/quiz05-maps.json
// Data: Natural Earth 1:10m, USA view (public domain). Needs d3-geo.
// Usage: node scripts/english-quiz-05-maps.mjs <ne_10m_admin_0_countries_usa.geojson> <folder with node_modules>
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";
const req = createRequire(path.join(path.resolve(process.argv[3]), "x.js"));
const d3 = await import(pathToFileURL(req.resolve("d3-geo")).href);
const W = 1780, H = 660; // continent map. The continent fills the left part, the right is for cards
const IW = 540, IH = 400; // zoomed map
const regions = JSON.parse(readFileSync("src/english/quiz05-countries.json"));
const codes = new Set(regions.flatMap((r) => r.countries.map((c) => c[0])));
const RAD = 180 / Math.PI;
// Every polygon on its own, with a centre and a radius, so far away ones can be skipped
const polys = [];
for (const f of JSON.parse(readFileSync(process.argv[2])).features) {
  if (!f.geometry) continue;
  let code = f.properties.ISO_A2_EH.toLowerCase();
  if (!codes.has(code)) code = "other";
  const list = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
  for (const c of list) {
    const g = { type: "Polygon", coordinates: c };
    const mid = d3.geoCentroid(g);
    let r = 0;
    for (const p of c[0]) r = Math.max(r, d3.geoDistance(mid, p) * RAD);
    polys.push({ code, g, mid, r, area: d3.geoArea(g) });
  }
}
const thin = (d, step, min) =>
  d.split(/(?=M)/).map((ring) => {
    const pts = ring.slice(1).replace(/Z$/, "").split("L").map((p) => p.split(",").map(Number));
    const b = pts.map((p) => p[0]), c = pts.map((p) => p[1]);
    const size = Math.max(Math.max(...b) - Math.min(...b), Math.max(...c) - Math.min(...c));
    if (size < min) return "";
    const out = [pts[0]];
    for (const p of pts.slice(1)) {
      const q = out[out.length - 1];
      if (Math.hypot(p[0] - q[0], p[1] - q[1]) > step) out.push(p);
    }
    return "M" + (out.length < 3 ? pts : out).map((p) => p.map((v) => +v.toFixed(1)).join(" ")).join("L") + "Z";
  }).join("");
/** All countries inside a frame: {code: path} */
const draw = (pr, center, reach, step, min) => {
  const p = d3.geoPath(pr).digits(2);
  const out = {};
  for (const q of polys) {
    if (d3.geoDistance(q.mid, center) * RAD > q.r + reach) continue;
    const d = p(q.g);
    if (d) out[q.code] = (out[q.code] ?? "") + thin(d, step, min);
  }
  return out;
};
const box = (pr, list) => {
  const p = d3.geoPath(pr);
  const b = list.map((q) => p.bounds(q.g)).filter((x) => Number.isFinite(x[0][0]));
  return [Math.min(...b.map((x) => x[0][0])), Math.min(...b.map((x) => x[0][1])), Math.max(...b.map((x) => x[1][0])), Math.max(...b.map((x) => x[1][1]))];
};
// [centre], corner points that must be visible in the left part, reach in degrees
const VIEW = {
  "North America": [[-90, 38], [[-128, 50], [-95, 8], [-58, 50], [-60, 12], [-95, 66], [-77, 7]], 62],
  "South America": [[-60, -20], [[-81, -5], [-35, -7], [-68, -55], [-72, 12]], 60],
  Europe: [[14, 52], [[-23, 65], [-9, 37], [30, 35], [14.4, 34.4], [25, 70.5], [44, 50]], 45],
  Asia: [[88, 27], [[27, 39], [45, 12], [145, 43], [140, -8], [88, 54], [123, 55], [70, 56], [142, 46], [105, -9]], 75],
  Africa: [[17, 2], [[-25, 16], [10, 37], [57, -20], [20, -35]], 62],
  Oceania: [[172, -12], [[113, -25], [133, 10], [168, 17], [147, -44], [178, -47], [-152, 3], [-155, -12]], 62],
};
const SPAN = { ki: [[-172, -2], 46], fm: [[152, 6], 26], mh: [[169, 9], 22], tv: [[178, -8], 24], nr: [[167, -3], 24], pw: [[133, 7], 22], to: [[-176, -18.5], 20], ws: [[-174, -14], 18], vu: [[167.5, -16.5], 20], sb: [[160, -9], 22], fj: [[178, -17.5], 18], sc: [[52, -5.5], 20], mu: [[54, -20], 16], km: [[44.5, -12.5], 18], st: [[8, 1.5], 12], cv: [[-21, 15.5], 16], mv: [[75, 5], 22], sg: [[103.8, 1.8], 7], bh: [[50.8, 26], 8] };
const maps = {};
for (const { region, countries } of regions) {
  const [center, corners, reach] = VIEW[region];
  const pr = d3.geoAzimuthalEqualArea().rotate([-center[0], -center[1]]).precision(0.3);
  pr.fitExtent([[30, 26], [1190, H - 26]], { type: "MultiPoint", coordinates: corners });
  pr.clipExtent([[-8, -8], [W + 8, H + 8]]);
  const shapes = draw(pr, center, reach, 1.3, 0.4);
  const info = {};
  for (const [code] of countries) {
    const mine = polys.filter((q) => q.code === code);
    const main = [...mine].sort((a, b) => b.area - a.area)[0];
    const k = pr.scale();
    const px = mine.reduce((s, q) => s + q.area, 0) * k * k;
    const open = d3.geoAzimuthalEqualArea().rotate([-center[0], -center[1]]).precision(0.3).scale(k).translate(pr.translate());
    const near = ["fr", "es", "pt", "nl", "no", "ec", "cl", "mu", "sc"].includes(code) ? [main] : mine;
    const [x0, y0, x1, y1] = box(open, near);
    const d = { box: [x0, y0, x1, y1].map((v) => Math.round(v)) };
    if (px < 330) d.ring = [Math.round((x0 + x1) / 2), Math.round((y0 + y1) / 2), Math.round(Math.max(17, Math.hypot(x1 - x0, y1 - y0) / 2 + 9))];
    if (px < 1700) {
      const size = Math.max(...near.map((q) => d3.geoDistance(q.mid, main.mid) * RAD + q.r)) * 2;
      const c = SPAN[code]?.[0] ?? main.mid;
      const span = SPAN[code]?.[1] ?? Math.max(region === "Europe" ? 6 : 8, size * 2.6);
      const z = d3.geoAzimuthalEqualArea().rotate([-c[0], -c[1]]).translate([IW / 2, IH / 2]).precision(0.3).scale(IH / 2 / (2 * Math.sin(span / 4 / RAD)));
      z.clipExtent([[-6, -6], [IW + 6, IH + 6]]);
      const s = draw(z, c, span, 1.2, 0.5);
      const [a0, b0, a1, b1] = box(z, near);
      d.zoom = { land: Object.entries(s).filter(([n]) => n !== code).map(([, v]) => v).join(""), shape: s[code] };
      const r = Math.hypot(a1 - a0, b1 - b0) / 2 + 12;
      if (Math.max(a1 - a0, b1 - b0) < 6) d.zoom.dot = true;
      if (Math.max(a1 - a0, b1 - b0) < 70 || SPAN[code]) d.zoom.ring = [Math.round((a0 + a1) / 2), Math.round((b0 + b1) / 2), Math.round(Math.min(185, Math.max(34, r)))];
    }
    info[code] = d;
  }
  maps[region] = { shapes, info };
  console.log(region, Math.round(JSON.stringify(maps[region]).length / 1024) + " KB", "no shape:", countries.filter(([c]) => !shapes[c]).map((c) => c[1]).join(", ") || "-", "| ring", Object.values(info).filter((i) => i.ring).length, "zoom", Object.values(info).filter((i) => i.zoom).length);
}
writeFileSync("src/english/quiz05-maps.json", JSON.stringify(maps));
