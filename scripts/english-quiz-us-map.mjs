// Makes src/english/us-map.json: state shapes, small-state rings and capital positions.
// Shapes: us-atlas (US Census Bureau, public domain), already drawn in the Albers USA projection.
// Usage: node scripts/english-quiz-us-map.mjs <states-albers-10m.json> <folder with d3-geo> <topojson-client.js>
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
const [atlas, d3dir, topoFile] = process.argv.slice(2);
const require = createRequire(import.meta.url);
const topo = require(topoFile);
const d3 = await import(pathToFileURL(createRequire(d3dir + "/x.js").resolve("d3-geo")).href);
const us = JSON.parse(readFileSync(atlas, "utf8"));
const CAPS = `Texas|Austin|30.27,-97.74
Colorado|Denver|39.74,-104.98
Georgia|Atlanta|33.75,-84.39
Massachusetts|Boston|42.36,-71.06
Arizona|Phoenix|33.45,-112.07
Hawaii|Honolulu|21.33,-157.85
Tennessee|Nashville|36.17,-86.78
Utah|Salt Lake City|40.76,-111.89
Indiana|Indianapolis|39.77,-86.16
Oklahoma|Oklahoma City|35.47,-97.52
Ohio|Columbus|39.96,-83.00
Iowa|Des Moines|41.59,-93.62
California|Sacramento|38.58,-121.49
Minnesota|Saint Paul|44.95,-93.09
Arkansas|Little Rock|34.75,-92.29
Virginia|Richmond|37.54,-77.44
North Carolina|Raleigh|35.78,-78.64
South Carolina|Columbia|34.00,-81.03
Idaho|Boise|43.62,-116.20
Mississippi|Jackson|32.30,-90.18
Rhode Island|Providence|41.83,-71.42
New Mexico|Santa Fe|35.69,-105.94
Louisiana|Baton Rouge|30.45,-91.15
Wisconsin|Madison|43.07,-89.40
Wyoming|Cheyenne|41.14,-104.82
New York|Albany|42.65,-73.76
Florida|Tallahassee|30.44,-84.28
Illinois|Springfield|39.80,-89.65
Michigan|Lansing|42.73,-84.56
Pennsylvania|Harrisburg|40.27,-76.88
Washington|Olympia|47.04,-122.90
Nevada|Carson City|39.16,-119.77
Missouri|Jefferson City|38.58,-92.17
Maryland|Annapolis|38.98,-76.50
Alaska|Juneau|58.30,-134.42
Oregon|Salem|44.94,-123.04
Kansas|Topeka|39.05,-95.68
Alabama|Montgomery|32.37,-86.30
Connecticut|Hartford|41.77,-72.68
Delaware|Dover|39.16,-75.52
New Jersey|Trenton|40.22,-74.76
New Hampshire|Concord|43.21,-71.54
Maine|Augusta|44.31,-69.78
Nebraska|Lincoln|40.81,-96.70
West Virginia|Charleston|38.35,-81.63
North Dakota|Bismarck|46.81,-100.78
Montana|Helena|46.59,-112.04
Kentucky|Frankfort|38.20,-84.87
South Dakota|Pierre|44.37,-100.35
Vermont|Montpelier|44.26,-72.58`.split("\n").map((l) => l.split("|"));
const path = d3.geoPath().digits(1);
const proj = d3.geoAlbersUsa().scale(1300).translate([487.5, 305]);
// geoContains works on a sphere, so test in flat map units instead
const inside = (g, [x, y]) => {
  let c = false;
  const polys = g.type === "Polygon" ? [g.coordinates] : g.coordinates;
  for (const p of polys) for (const r of p) for (let i = 0, j = r.length - 1; i < r.length; j = i++)
    if (r[i][1] > y !== r[j][1] > y && x < ((r[j][0] - r[i][0]) * (y - r[i][1])) / (r[j][1] - r[i][1]) + r[i][0]) c = !c;
  return c;
};
const states = {}; const bad = [];
for (const f of topo.feature(us, us.objects.states).features) {
  const cap = CAPS.find((c) => c[0] === f.properties.name);
  if (!cap) { console.log("left out:", f.properties.name); if (f.properties.name !== "District of Columbia") continue; }
  const [[a, b], [c, d]] = path.bounds(f);
  let xy = null;
  if (cap) { const [la, lo] = cap[2].split(",").map(Number); xy = proj([lo, la]).map((v) => +v.toFixed(1)); if (!inside(f.geometry, xy)) bad.push(cap[1]); }
  states[f.properties.name] = { d: path(f), box: [a, b, c, d].map((v) => +v.toFixed(1)), cap: xy };
}
console.log(Object.keys(states).length, "shapes; capitals outside their state:", bad.join(", ") || "none");
writeFileSync("src/english/us-map.json", JSON.stringify(states));
