// Makes src/english/quiz03-maps.json: answer maps and true-scale shapes for "which is bigger".
// Data: Natural Earth countries (USA view) and lakes, us-atlas states. All public domain.
// Usage: node scripts/english-quiz-03-maps.mjs <countries.geojson> <lakes.geojson> <states-10m.json> <d3-geo folder> <topojson-client.js>
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";
const [cFile, lFile, sFile, d3dir, topoFile] = process.argv.slice(2);
const req = createRequire(path.join(path.resolve(d3dir), "x.js"));
const d3 = await import(pathToFileURL(req.resolve("d3-geo")).href);
const topo = createRequire(import.meta.url)(topoFile);
const W = 800, H = 560;
const read = (f) => JSON.parse(readFileSync(f, "utf8"));
const wind = (f) => {
  const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
  return { type: "Feature", properties: f.properties, geometry: { type: "MultiPolygon", coordinates: polys.map((p) => (d3.geoArea({ type: "Polygon", coordinates: p }) > 2 * Math.PI ? p.map((r) => [...r].reverse()) : p)) } };
};
const world = read(cFile).features.filter((f) => f.geometry).map(wind);
const lakes = read(lFile).features.filter((f) => f.geometry && /Polygon/.test(f.geometry.type)).map(wind);
const us = read(sFile);
const states = topo.feature(us, us.objects.states).features.map(wind);
const get = (c) => {
  const f = c.startsWith("US-") ? states.find((s) => s.properties.name === c.slice(3)) : world.find((x) => x.properties.ISO_A2_EH === c.toUpperCase());
  if (!f) throw new Error("No shape for " + c);
  return f;
};
const thin = (d, min = 1.6) => (d || "").split(/(?=M)/).filter(Boolean).map((ring) => {
  const pts = ring.slice(1).replace(/Z$/, "").split("L").map((p) => p.split(",").map(Number));
  const out = [pts[0]];
  for (const p of pts.slice(1)) { const q = out[out.length - 1]; if (Math.hypot(p[0] - q[0], p[1] - q[1]) > min) out.push(p); }
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const size = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
  if (size < 0.8) return "";
  return "M" + (out.length < 3 ? pts : out).map((p) => p.map((v) => +v.toFixed(1)).join(" ")).join("L") + "Z";
}).join("");
// Coastlines only need as much detail as the zoom shows
const coarse = (f, tol) => {
  const coordinates = f.geometry.coordinates.map((poly) => poly.map((ring) => {
    const out = [ring[0]];
    for (const q of ring.slice(1, -1)) { const l = out[out.length - 1]; if (Math.abs(q[0] - l[0]) * Math.cos((q[1] * Math.PI) / 180) + Math.abs(q[1] - l[1]) > tol) out.push(q); }
    out.push(ring[0]);
    return out;
  }).filter((g) => g.length > 4)).filter((g) => g.length && d3.geoArea({ type: "Polygon", coordinates: g }) < 2 * Math.PI && d3.geoArea({ type: "Polygon", coordinates: g.slice(0, 1) }) < 2 * Math.PI);
  return { ...f, geometry: { type: "MultiPolygon", coordinates } };
};
const areaOf = new Map();
const A = (q) => { if (!areaOf.has(q)) areaOf.set(q, d3.geoArea({ type: "Polygon", coordinates: q })); return areaOf.get(q); };
const layers = {};
const layer = (tol) => (layers[tol] ??= { world: world.map((f) => coarse(f, tol)).filter((f) => f.geometry.coordinates.length), lakes: lakes.map((f) => coarse(f, tol)).filter((f) => f.geometry.coordinates.length) });
const mainland = (f) => ({ type: "Polygon", coordinates: [...f.geometry.coordinates].sort((a, b) => A(b) - A(a))[0] });
const deg = (h) => H / 2 / (2 * Math.sin(((h / 4) * Math.PI) / 180));
// hl: highlighted, also: second colour, pts: [lon, lat, label], view: [lon, lat, visible height in degrees]
const MAPS = {
  pacific: { view: [-165, 0, 150], pts: [[-150, 5, "Pacific Ocean"]] },
  vatican: { view: [12.5, 42.5, 15], pts: [[12.45, 41.9, "Vatican City"]] },
  thames: { hl: ["gb"], view: [-2.5, 54, 14], pts: [[-0.12, 51.5, "London"]] },
  india: { hl: ["in"] },
  canada: { hl: ["ca"], view: [-96, 60, 52], pts: [[-75.7, 45.42, "Ottawa"]] },
  sahara: { view: [12, 14, 62], pts: [[12, 23, "Sahara"]] },
  france: { hl: ["fr"] },
  nepal: { hl: ["np"], also: ["cn"], view: [88, 30, 38], pts: [[86.92, 27.99, "Mount Everest"]] },
  alaska: { hl: ["US-Alaska"], view: [-150, 60, 34] },
  egypt: { hl: ["eg"] },
  moon: { hl: ["au"], view: [134, -26, 40], moon: [134, -25.5] },
  canberra: { hl: ["au"], view: [134, -28, 46], pts: [[149.13, -35.28, "Canberra"]] },
  wall: { hl: ["cn"] },
  africa: { cont: "Africa", also: [], view: [18, 2, 84] },
  bering: { hl: ["us"], also: ["ru"], view: [-169, 65, 14], pts: [[-168.98, 65.77, "Less than 3 miles"]] },
  greenland: { hl: ["gl"], also: ["is"], view: [-36, 70, 32] },
  reno: { hl: ["US-Nevada"], also: ["US-California"], view: [-119, 37.4, 12.5], pts: [[-119.81, 39.53, "Reno"], [-118.24, 34.05, "Los Angeles"]], line: -119.81 },
  istanbul: { hl: ["tr"], view: [30, 39.5, 16], pts: [[28.98, 41.01, "Istanbul"]] },
  venice: { hl: ["it"], pts: [[12.33, 45.44, "Venice"]], view: [12.5, 42.3, 14] },
  deadsea: { view: [35.5, 31.5, 9], pts: [[35.48, 31.5, "Dead Sea"]] },
  wellington: { hl: ["nz"], view: [173, -41, 17], pts: [[174.78, -41.29, "Wellington"]] },
  baikal: { view: [107, 53.5, 17], pts: [[108, 53.5, "Lake Baikal"]] },
  venezuela: { hl: ["ve"], view: [-65, 7, 22], pts: [[-62.54, 5.97, "Angel Falls"]] },
  andes: { also: ["ve", "co", "ec", "pe", "bo", "cl", "ar"], view: [-65, -21, 76], pts: [[-70.0, -32.6, "The Andes"]] },
  gibraltar: { hl: ["es"], also: ["ma"], view: [-5.2, 36.4, 11], pts: [[-5.6, 35.95, "Strait of Gibraltar"]] },
  ethiopia: { hl: ["et"] },
  sargasso: { view: [-50, 28, 62], pts: [[-60, 28, "Sargasso Sea"]] },
  paraguay: { hl: ["py"], view: [-60, -24, 34] },
  atacama: { hl: ["cl"], view: [-68, -29, 48], pts: [[-69.3, -23.8, "Atacama"]] },
  astana: { hl: ["kz"], pts: [[71.43, 51.16, "Astana"]] },
  maine: { hl: ["US-Maine"], also: ["US-New Hampshire"], view: [-70, 44.8, 7.5] },
  gambia: { hl: ["gm"], view: [-13, 13.6, 14] },
  germany: { hl: ["de"], also: ["dk", "pl", "cz", "at", "ch", "fr", "lu", "be", "nl"], view: [9, 49.8, 17] },
  lesotho: { hl: ["ls"], also: ["za"], view: [25.5, -28.8, 17] },
  mongolia: { hl: ["mn"], pts: [[106.9, 47.92, "Ulaanbaatar"]] },
  iran: { hl: ["ir"], view: [53, 33.5, 27], pts: [[51, 39.3, "Caspian Sea"], [51.4, 27.1, "Persian Gulf"]] },
  bolivia: { hl: ["bo", "py"], view: [-61, -20, 52] },
  danube: { hl: ["de", "at", "sk", "hu", "hr", "rs", "ro", "bg", "md", "ua"], view: [21.5, 47.6, 19] },
  double: { hl: ["uz", "li"], view: [38, 45, 48], pts: [[9.55, 47.16, "Liechtenstein"], [64, 41.6, "Uzbekistan"]] },
};
const maps = {};
for (const [id, m] of Object.entries(MAPS)) {
  const span = m.view ? m.view[2] : 25;
  const tol = span > 60 ? 0.2 : span > 30 ? 0.08 : span > 18 ? 0.04 : 0.015;
  const L = layer(tol);
  const hl = m.cont ? world.filter((f) => f.properties.CONTINENT === m.cont) : (m.hl || []).map(get);
  const also = (m.also || []).map(get);
  const pr = d3.geoAzimuthalEqualArea().translate([W / 2, H / 2]).precision(0.3);
  if (m.view) pr.rotate([-m.view[0], -m.view[1]]).scale(deg(m.view[2])).clipAngle(Math.min(179, m.view[2] > 120 ? 95 : 90));
  else {
    const fr = mainland(hl[0]), c = d3.geoCentroid(fr);
    pr.rotate([-c[0], -c[1]]).scale(1000);
    const [[a, b], [e, f]] = d3.geoPath(pr).bounds(fr);
    pr.scale(1000 * Math.min((W * 0.56) / (e - a), (H * 0.62) / (f - b)));
    const q = d3.geoPath(pr).bounds(fr);
    pr.translate([W - (q[0][0] + q[1][0]) / 2, H - (q[0][1] + q[1][1]) / 2]);
  }
  pr.clipExtent([[-6, -6], [W + 6, H + 6]]);
  const p = d3.geoPath(pr).digits(2);
  const d = (fs) => fs.map((f) => thin(p(f))).join("");
  const o = { land: d(L.world), hl: d(hl.map((f) => coarse(f, tol))), also: d(also.map((f) => coarse(f, tol))), lakes: d(L.lakes), pts: (m.pts || []).map(([x, y, n]) => [...pr([x, y]).map(Math.round), n]) };
  if (m.moon) o.moon = thin(p(d3.geoCircle().center(m.moon).radius((1737.4 / 6371) * 180 / Math.PI).precision(2)()), 0.5);
  if (m.line) o.line = [30, 50].map((la) => pr([m.line, la]).map(Math.round));
  for (const [x, y, n] of o.pts) if (x < 40 || x > W - 40 || y < 40 || y > H - 40) console.log("point near edge:", id, n, x, y);
  if (hl.length && !o.hl) console.log("no highlight:", id);
  // a path that touches all four corners means a flipped polygon
  for (const k of ["land", "hl", "also", "lakes"]) for (const g of o[k].split(/(?=M)/)) { const n = ["-6 -6", "806 -6", "806 566", "-6 566"].filter((c) => g.includes(c)).length; if (n === 4) console.log("covers all:", id, k, g.length); }
  if (o.land.length < 200) console.log("empty land:", id, o.land.length);
  maps[id] = o;
}
// Two shapes at one scale. norm: how much to enlarge each so both start at the same visual size
const PAIRS = [["US-Texas", "fr"], ["US-Alaska", "mx"], ["jp", "de"], ["gb", "it"], ["US-California", "es"], ["superior", "ch"], ["br", "au"], ["ar", "in"], ["ca", "us"], ["gl", "africa"]];
const KEEP = { fr: 0.2, es: 0.16 };
const BW = 760, BH = 400, KM = 6371;
const sizes = PAIRS.map((pair) => {
  const s = pair.map((c) => {
    let polys = c === "africa" ? world.filter((f) => f.properties.CONTINENT === "Africa").flatMap((f) => f.geometry.coordinates) : c === "superior" ? lakes.find((l) => l.properties.name === "Lake Superior").geometry.coordinates : get(c).geometry.coordinates;
    const top = [...polys].sort((a, b) => A(b) - A(a))[0], mid = d3.geoCentroid({ type: "Polygon", coordinates: top });
    polys = polys.filter((q) => A(q) > A(top) * (c === "africa" ? 0.01 : 0.0008) && (!KEEP[c] || d3.geoDistance(mid, d3.geoCentroid({ type: "Polygon", coordinates: q })) < KEEP[c]));
    const full = { type: "MultiPolygon", coordinates: polys }, g = coarse({ geometry: full }, 0.03).geometry, ce = d3.geoCentroid(g);
    const pr = d3.geoAzimuthalEqualArea().rotate([-ce[0], -ce[1]]).translate([0, 0]).scale(1000).precision(0.2);
    const [[a, b], [e, f]] = d3.geoPath(pr).bounds(g);
    return { c, g, pr, w: e - a, h: f - b, mx: (a + e) / 2, my: (b + f) / 2, km2: polys.reduce((n, q) => n + A(q), 0) * KM * KM };
  });
  const k = Math.min(...s.map((x) => Math.min(BW / x.w, BH / x.h)));
  return s.map((x) => {
    x.pr.scale(1000 * k).translate([-x.mx * k, -x.my * k]);
    return { d: thin(d3.geoPath(x.pr).digits(2)(x.g), 1.1), norm: +(Math.min(BW / x.w, BH / x.h) / k).toFixed(2), miles: Math.round((x.km2 * 0.386102) / 100) * 100, c: x.c };
  });
});
console.log(sizes.map((p) => p.map((x) => `${x.c} ${x.miles.toLocaleString("en-US")} x${x.norm}`).join(" vs ")).join("\n"));
writeFileSync("src/english/quiz03-maps.json", JSON.stringify({ maps, sizes: sizes.map((p) => p.map(({ d, norm }) => ({ d, norm }))) }));
