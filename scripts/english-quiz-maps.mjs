// Draws one locator map per answer as SVG paths: src/english/maps.json
// Data: Natural Earth 1:10m, USA view (public domain). Needs d3-geo.
// Usage: node scripts/english-quiz-maps.mjs <ne_10m_admin_0_countries_usa.geojson> <folder with node_modules>
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";
const req = createRequire(path.join(path.resolve(process.argv[3]), "x.js"));
const d3 = await import(pathToFileURL(req.resolve("d3-geo")).href);
export const W = 800, H = 560;
// Optional: [out file] [codes separated by commas]
const outFile = process.argv[4] ?? "src/english/maps.json";
const codes = process.argv[5]?.split(",") ?? "fr es mx it eg th cu ru is ua vn pe ke ph hu jo hr ug ro et uy lu lk zw az rw bt dj kg ki au at jp jm pl pt de ge fi fj sk si ar am sg sl la lv sd sr".split(" ");
const feats = JSON.parse(readFileSync(process.argv[2])).features.filter((f) => f.geometry);
for (const f of feats) if (d3.geoArea(f) > 2 * Math.PI) throw new Error("winding " + f.properties.ADMIN);
// Overseas parts would zoom the map out, so these are framed on the mainland
const MAIN = new Set(["fr", "es", "pt", "nl", "ec", "au"]);
// [centre longitude, latitude, visible height in degrees]
const FIXED = { rw: [30, -4, 42], bt: [89, 24, 40], ug: [34, 0, 40], kg: [73, 40, 46], ki: [-172, 0, 62], ru: [98, 62, 68], fj: [178, -17.8, 26], us: [-100, 45, 62], no: [14, 64, 30], nz: [172, -41, 26], cl: [-70, -37, 56], ec: [-78.5, -1.5, 22], km: [44, -13, 24], sc: [52, -6, 34], nr: [166, -3, 34], vu: [167.5, -16.5, 30], dm: [-61.4, 15.4, 12] };
const thin = (d) =>
  d.split(/(?=M)/).map((ring) => {
    const pts = ring.slice(1).replace(/Z$/, "").split("L").map((p) => p.split(",").map(Number));
    const out = [pts[0]];
    for (const p of pts.slice(1)) {
      const q = out[out.length - 1];
      if (Math.hypot(p[0] - q[0], p[1] - q[1]) > 1.6) out.push(p);
    }
    const b = pts.map((p) => p[0]), c = pts.map((p) => p[1]);
    const size = Math.max(Math.max(...b) - Math.min(...b), Math.max(...c) - Math.min(...c));
    if (size < 0.8 || out.length < 3) return size < 0.8 ? "" : "M" + pts.map((p) => p.map((v) => v.toFixed(1)).join(" ")).join("L") + "Z";
    return "M" + out.map((p) => p.map((v) => +v.toFixed(1)).join(" ")).join("L") + "Z";
  }).join("");
const maps = {};
for (const code of codes) {
  const f = feats.find((x) => x.properties.ISO_A2_EH === code.toUpperCase());
  if (!f) throw new Error("No shape for " + code);
  let frame = f;
  if (MAIN.has(code)) {
    const polys = f.geometry.coordinates.map((c) => ({ type: "Polygon", coordinates: c }));
    frame = polys.sort((a, b) => d3.geoArea(b) - d3.geoArea(a))[0];
  }
  let [cx, cy] = d3.geoCentroid(frame);
  let span;
  if (FIXED[code]) [cx, cy, span] = FIXED[code];
  const pr = d3.geoAzimuthalEqualArea().rotate([-cx, -cy]).translate([W / 2, H / 2]).precision(0.3);
  if (span) pr.scale(H / 2 / (2 * Math.sin((span / 4) * Math.PI / 180)));
  else {
    pr.scale(1000);
    const [[x0, y0], [x1, y1]] = d3.geoPath(pr).bounds(frame);
    const k = Math.min((W * 0.5) / (x1 - x0), (H * 0.58) / (y1 - y0));
    // Never closer than about 11 degrees of height, so neighbours stay visible
    pr.scale(Math.min(1000 * k, H / 2 / (2 * Math.sin((11 / 4) * Math.PI / 180))));
    const b = d3.geoPath(pr).bounds(frame);
    pr.translate([W - (b[0][0] + b[1][0]) / 2, H - (b[0][1] + b[1][1]) / 2]);
  }
  pr.clipExtent([[-6, -6], [W + 6, H + 6]]);
  const p = d3.geoPath(pr).digits(2);
  const b = p.bounds(frame);
  const size = Math.max(b[1][0] - b[0][0], b[1][1] - b[0][1]);
  maps[code] = {
    land: feats.filter((x) => x !== f).map((x) => p(x)).filter(Boolean).map(thin).join(""),
    shape: thin(p(f)),
    ring: size < 90 || ["ki", "bt", "sc", "vu", "km"].includes(code) ? (code === "ki" ? [400, 280, 235] : code === "sc" ? [...pr([55.5, -4.6]).map(Math.round), 55] : [Math.round((b[0][0] + b[1][0]) / 2), Math.round((b[0][1] + b[1][1]) / 2), 70]) : null,
  };
}
writeFileSync(outFile, JSON.stringify(maps));
console.log(Object.entries(maps).map(([k, m]) => `${k}:${Math.round(m.land.length / 1024)}k/${Math.round(m.shape.length / 1024)}k${m.ring ? "*" : ""}`).join(" "));
