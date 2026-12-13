import React from "react";
import { interpolate, random, useCurrentFrame } from "remotion";
import { ease } from "../../lib/anim";
import { Glow, Key, Mood, out, Smoke, Stage, T, useUid } from "../../timetales/kit";
import { Folk, Head, Who } from "../../timetales/Folk";
import { Txt } from "../castles/sets";

/*
 * TT05 sets: Rome, 80 AD. Sun-baked travertine and sand, Mediterranean water,
 * cold blue-black underground for the hypogeum, sepia for the written sources.
 */

export const R = {
  sky: "#9CCBEA",
  skyDusk: "#E8A27A",
  stone: "#D8C29A",
  stoneD: "#B89E72",
  stoneDD: "#8E7650",
  sand: "#E6C98A",
  sandD: "#CDAE6C",
  water: "#3E86B8",
  waterL: "#6FB0DA",
  waterD: "#2C6690",
  brick: "#A2583C",
  brickD: "#7A3E2A",
  wood: "#8A5A36",
  purple: "#6E2A6A",
  green: "#6E9A4A",
};

export type View = { from?: Key; to?: Key; mood?: Mood };

/* ------------------------------ ships & bits ------------------------------ */

/** Small Roman galley: hull with painted eye, oars, square sail. */
export const Ship: React.FC<{ x: number; y: number; s?: number; flip?: boolean; sail?: string; row?: boolean; sink?: number; flat?: boolean }> = ({ x, y, s = 1, flip, sail = "#E9DCC0", row = true, sink = 0, flat }) => {
  const f = useCurrentFrame();
  const bob = Math.sin(f / 9 + x) * 5;
  const oar = Math.sin(f / 5) * 14;
  return (
    <g transform={`translate(${x} ${y + bob + sink * 120}) rotate(${sink * 18}) scale(${flip ? -s : s} ${s})`}>
      {row
        ? [-120, -70, -20, 30, 80].map((k) => <path key={k} d={`M ${k} 10 l ${-30 + oar} 60`} stroke={T.ink} strokeWidth={7} strokeLinecap="round" />)
        : null}
      <path d={flat ? "M -190 -10 L 190 -10 L 170 30 L -170 30 Z" : "M -200 -20 L 200 -20 Q 230 -60 250 -80 L 230 -20 L 180 40 L -170 40 Q -210 20 -200 -20 Z"} fill={R.wood} {...out} />
      <path d={flat ? "M -180 4 H 180" : "M -190 6 H 190"} stroke="#5E3E24" strokeWidth={6} />
      {!flat ? (
        <g>
          <circle cx={170} cy={4} r={11} fill="#F3ECDD" stroke={T.ink} strokeWidth={4} />
          <circle cx={172} cy={4} r={5} fill={T.ink} />
          <path d="M 0 -20 V -230" stroke={T.ink} strokeWidth={10} />
          <path d="M -90 -210 Q 0 -230 90 -210 L 80 -90 Q 0 -70 -80 -90 Z" fill={sail} {...out} strokeWidth={5} />
          <path d="M 0 -210 V -80" stroke={T.red} strokeWidth={10} opacity={0.6} />
        </g>
      ) : null}
      {[-80, 0, 80].map((k, i) => (
        <g key={k} transform={`translate(${k} ${flat ? -10 : -20})`}>
          <circle cx={0} cy={-30} r={22} fill={i === 1 ? "#B9B3A6" : "#C98F66"} {...out} strokeWidth={4} />
          <rect x={-22} y={-14} width={44} height={20} rx={8} fill={i === 1 ? T.red : "#4F7FA8"} {...out} strokeWidth={4} />
        </g>
      ))}
    </g>
  );
};

/** Animated water surface: wave lines across a band. */
export const Waves: React.FC<{ x: number; y: number; w: number; h: number; n?: number; color?: string; o?: number }> = ({ x, y, w, h, n = 14, color = "#CFE8FA", o = 0.8 }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={o}>
      {Array.from({ length: n }).map((_, i) => {
        const px = x + ((random(`wx${i}`) * w + f * (1 + (i % 3))) % w);
        const py = y + random(`wy${i}`) * h;
        return <path key={i} d={`M ${px} ${py} q 18 -10 36 0 t 36 0`} stroke={color} strokeWidth={5} fill="none" strokeLinecap="round" />;
      })}
    </g>
  );
};

/** Splash burst. */
export const Splash: React.FC<{ x: number; y: number; at?: number; s?: number }> = ({ x, y, at = 0, s = 1 }) => {
  const f = useCurrentFrame();
  const k = ((f - at) % 40) / 40;
  if (f < at) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - k}>
      {[-60, -35, -12, 12, 35, 60].map((a, i) => {
        const v = 200 + (i % 3) * 90;
        return <path key={a} d={`M ${Math.sin((a * Math.PI) / 180) * 140 * k} ${-v * k + 260 * k * k} q -10 18 0 26 q 10 -8 0 -26`} fill="#CFE8FA" stroke={T.ink} strokeWidth={3} transform="scale(1.6)" />;
      })}
    </g>
  );
};

/** Animal swimming: just head + ripples. */
export const Swimmer: React.FC<{ x: number; y: number; kind: "horse" | "bull"; s?: number }> = ({ x, y, kind, s = 1 }) => {
  const f = useCurrentFrame();
  const b = Math.sin(f / 8 + x) * 6;
  return (
    <g transform={`translate(${x} ${y + b}) scale(${s})`}>
      <ellipse cx={0} cy={10} rx={110} ry={18} fill="none" stroke="#CFE8FA" strokeWidth={5} />
      {kind === "horse" ? (
        <g>
          <path d="M -30 10 L -10 -90 Q 30 -120 70 -96 L 60 -70 Q 30 -80 20 -60 L 30 10 Z" fill="#8A5A36" {...out} strokeWidth={5} />
          <path d="M -10 -90 Q -30 -60 -36 0" stroke="#3A2618" strokeWidth={14} fill="none" />
          <circle cx={30} cy={-88} r={5} fill={T.ink} />
        </g>
      ) : (
        <g>
          <ellipse cx={0} cy={-30} rx={56} ry={44} fill="#5A4636" {...out} strokeWidth={5} />
          <path d="M -50 -60 Q -80 -90 -60 -110 M 50 -60 Q 80 -90 60 -110" stroke="#EDE6D6" strokeWidth={12} fill="none" strokeLinecap="round" />
          <circle cx={-18} cy={-38} r={5} fill={T.ink} />
          <circle cx={18} cy={-38} r={5} fill={T.ink} />
        </g>
      )}
    </g>
  );
};

/* ------------------------------ the arena ------------------------------ */

export type Floor = "sand" | "water" | "maze" | "boards" | "basin";

/** Crowd dots for a ring of seats. */
const Crowd: React.FC<{ cx: number; cy: number; rx: number; ry: number; rows: number; step: number; top?: boolean; n?: number; cheer?: number }> = ({ cx, cy, rx, ry, rows, step, n = 70, cheer = 0 }) => {
  const f = useCurrentFrame();
  const cols = ["#C9A56A", "#8E4A6A", "#F1E8D4", "#4F7FA8", "#A33B34", "#6E9A4A", "#E3A857"];
  return (
    <g>
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: n }).map((_, i) => {
          const a = (i / n) * Math.PI * 2 + r * 0.05;
          const R1 = 1 + (r + 0.5) * step;
          const px = cx + Math.cos(a) * rx * R1;
          const py = cy + Math.sin(a) * ry * R1;
          const jump = cheer ? Math.max(0, Math.sin(f / 4 + i * 1.7 + r)) * 8 * cheer : 0;
          const sz = 7 + r * 0.6 + (py - cy) / 90;
          return (
            <g key={`${r}-${i}`}>
              <rect x={px - sz} y={py - sz * 0.6 - jump} width={sz * 2} height={sz * 1.6} rx={sz * 0.5} fill={cols[(i * 7 + r * 3) % cols.length]} />
              <circle cx={px} cy={py - sz * 1.2 - jump} r={sz * 0.7} fill="#C98F66" />
            </g>
          );
        }),
      )}
    </g>
  );
};

/**
 * The Colosseum seen from high in the stands: elliptical tiers full of people around the arena.
 * `floor` chooses what the arena is; `level` 0..1 is water depth when flooding.
 */
export const Amphi: React.FC<View & { floor?: Floor; level?: number; ships?: number; crowd?: boolean; cheer?: number; dusk?: boolean; children?: React.ReactNode; empty?: boolean; ruin?: boolean; glow?: Glow[] }> = ({ floor = "sand", level = 1, ships = 0, crowd = true, cheer = 0, dusk, children, empty, ruin, glow, ...v }) => {
  const f = useCurrentFrame();
  const id = useUid("arena");
  const cx = 960;
  const cy = 700;
  const ax = 560;
  const ay = 200;
  const water = floor === "water" || floor === "basin";
  return (
    <Stage mood={v.mood ?? (dusk ? "dusk" : "day")} from={v.from} to={v.to} glow={glow ?? [[1500, 120, 600, "#FFF2C0", 0.35]]}>
      <rect width={1920} height={1080} fill={dusk ? R.skyDusk : R.sky} />
      {/* outer wall rising behind */}
      <path d={`M 0 300 Q 960 ${ruin ? 120 : 40} 1920 300 V 1080 H 0 Z`} fill={R.stoneD} />
      {Array.from({ length: 16 }).map((_, i) => {
        const x = 40 + i * 120;
        const y = 300 - Math.sin((i / 15) * Math.PI) * (ruin ? 150 : 250);
        return <path key={i} d={`M ${x - 26} ${y + 70} v -36 a 26 26 0 0 1 52 0 v 36 Z`} fill={R.stoneDD} opacity={0.8} />;
      })}
      {/* tiers */}
      {[1.9, 1.75, 1.6, 1.45, 1.3, 1.15].map((k, i) => (
        <ellipse key={k} cx={cx} cy={cy} rx={ax * k} ry={ay * k * 1.45} fill={i % 2 ? R.stone : "#E2CEA8"} {...out} strokeWidth={4} />
      ))}
      {crowd && !empty ? <Crowd cx={cx} cy={cy} rx={ax} ry={ay * 1.45} rows={6} step={0.14} n={64} cheer={cheer} /> : null}
      {/* podium wall */}
      <ellipse cx={cx} cy={cy + 14} rx={ax * 1.05} ry={ay * 1.08} fill="#C9B184" {...out} />
      <clipPath id={id}>
        <ellipse cx={cx} cy={cy + 24} rx={ax} ry={ay} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={0} y={0} width={1920} height={1080} fill={floor === "maze" ? "#5A3426" : floor === "boards" ? R.wood : R.sand} />
        {floor === "sand" ? Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={cx - ax + random(`s${i}`) * ax * 2} cy={cy - ay + random(`t${i}`) * ay * 2 + 24} r={3} fill={R.sandD} />) : null}
        {floor === "boards" ? Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M ${cx - ax + i * 40} 0 V 1080`} stroke="#5E3E24" strokeWidth={4} />) : null}
        {floor === "maze" ? (
          <g>
            {Array.from({ length: 9 }).map((_, i) => (
              <rect key={`r${i}`} x={cx - ax} y={cy - ay + 24 + i * 46} width={ax * 2} height={14} fill={R.brick} stroke={R.brickD} strokeWidth={3} />
            ))}
            {Array.from({ length: 22 }).map((_, i) => (
              <rect key={`c${i}`} x={cx - ax + i * 54} y={cy - ay + 24} width={12} height={ay * 2} fill={R.brick} stroke={R.brickD} strokeWidth={3} opacity={i % 3 ? 1 : 0.5} />
            ))}
            <rect x={cx - ax} y={cy + 4} width={ax * 2} height={40} fill="#3A2218" />
          </g>
        ) : null}
        {water ? (
          <g>
            <ellipse cx={cx} cy={cy + 24 + (1 - level) * ay * 0.6} rx={ax * (0.35 + 0.65 * level)} ry={ay * (0.35 + 0.65 * level)} fill={R.water} opacity={Math.min(1, level * 3)} />
            {level > 0.3 ? <Waves x={cx - ax} y={cy - ay + 40} w={ax * 2} h={ay * 2 - 60} n={18} o={level} /> : null}
            {[0, 1].map((i) => (
              <ellipse key={i} cx={cx - 200 + i * 400} cy={cy - 40 + i * 70} rx={110} ry={18} fill="#FFFFFF" opacity={0.15 + 0.1 * Math.sin(f / 10 + i)} />
            ))}
          </g>
        ) : null}
        {ships ? (
          <g opacity={ships}>
            <Ship x={cx - 230 + ((f * 0.8) % 120)} y={cy + 20} s={0.55} />
            <Ship x={cx + 260 - ((f * 0.8) % 120)} y={cy + 70} s={0.55} flip sail="#C8553D" />
          </g>
        ) : null}
        {children}
      </g>
      {ruin ? null : <path d={`M ${cx - ax * 1.9} ${cy} A ${ax * 1.9} ${ay * 2.75} 0 0 1 ${cx + ax * 1.9} ${cy}`} fill="none" stroke="#F3ECDD" strokeWidth={8} opacity={0.3} />}
    </Stage>
  );
};

/** Close crowd in the stands, seen from behind and beside: "you squeeze into the tiers". */
export const Stands: React.FC<View & { floor?: Floor; who?: Who; expr?: "ok" | "smile" | "shock" | "worry"; children?: React.ReactNode; splash?: boolean }> = ({ floor = "sand", who = "roman", expr = "smile", children, splash, ...v }) => {
  const f = useCurrentFrame();
  const people: Who[] = ["roman", "romanW", "worker", "roman", "sailor", "romanW", "poet", "worker"];
  return (
    <Stage mood={v.mood ?? "day"} from={v.from} to={v.to} glow={[[1500, 100, 600, "#FFF2C0", 0.45]]}>
      <rect width={1920} height={1080} fill={R.sky} />
      {/* arena glimpse below the rail */}
      <rect x={0} y={420} width={1920} height={300} fill={floor === "water" ? R.water : R.sand} />
      {floor === "water" ? <Waves x={0} y={430} w={1920} h={280} n={24} /> : null}
      {floor === "water" ? <Ship x={600 + ((f * 1.4) % 400)} y={560} s={0.7} /> : null}
      {floor === "water" ? <Ship x={1500 - ((f * 1.4) % 400)} y={640} s={0.75} flip sail="#C8553D" /> : null}
      {splash ? <Splash x={1100} y={700} at={6} s={2.2} /> : null}
      <rect x={0} y={380} width={1920} height={44} fill={R.stoneD} {...out} />
      {/* steps */}
      {[0, 1, 2].map((i) => (
        <rect key={i} x={-20} y={720 + i * 130} width={1960} height={130} fill={i % 2 ? R.stone : "#E2CEA8"} {...out} strokeWidth={5} />
      ))}
      {people.map((p, i) => (
        <Folk key={i} x={120 + i * 240 + (i % 2) * 30} y={860 + (i % 2) * 40} s={0.95} who={p} pose="sit" expr={expr} seed={i + 2} talk={i === 3} />
      ))}
      <Folk x={980} y={1060} s={1.45} who={who} pose="sit" expr={expr} seed={9} />
      {children}
    </Stage>
  );
};

/** Colosseum facade: three tiers of arches and an attic, sunny Rome. */
export const Facade: React.FC<View & { children?: React.ReactNode; dusk?: boolean; ruin?: boolean; tourists?: boolean }> = ({ children, dusk, ruin, tourists, ...v }) => (
  <Stage mood={v.mood ?? (dusk ? "dusk" : "day")} from={v.from} to={v.to} glow={[[1600, 160, 500, "#FFF2C0", 0.4]]}>
    <rect width={1920} height={1080} fill={dusk ? R.skyDusk : R.sky} />
    {[[300, 180], [900, 140], [1500, 200]].map(([x, y], i) => (
      <ellipse key={i} cx={x} cy={y} rx={130} ry={36} fill="#FFFFFF" opacity={0.7} />
    ))}
    <path d={`M 120 900 L 120 ${ruin ? 300 : 220} Q 960 ${ruin ? 120 : 140} 1800 220 L 1800 900 Z`} fill={R.stone} {...out} />
    {[0, 1, 2].map((r) =>
      Array.from({ length: 11 }).map((_, i) => {
        const x = 190 + i * 152;
        const y = 780 - r * 180;
        if (ruin && i > 7 && r === 2) return null;
        return (
          <g key={`${r}-${i}`}>
            <path d={`M ${x} ${y} v -100 a 50 50 0 0 1 100 0 v 100 Z`} fill={R.stoneDD} {...out} strokeWidth={5} />
            <rect x={x - 22} y={y - 160} width={16} height={160} fill={R.stoneD} />
          </g>
        );
      }),
    )}
    {[240, 420, 600, 780].map((y) => <path key={y} d={`M 120 ${y} H 1800`} stroke={R.stoneDD} strokeWidth={10} />)}
    {ruin ? <path d="M 1380 230 L 1460 330 L 1520 300 L 1600 420 L 1700 380 L 1800 460 V 220 Z" fill={dusk ? R.skyDusk : R.sky} /> : null}
    <rect x={0} y={900} width={1920} height={180} fill="#CDB892" />
    <path d="M 0 900 H 1920" stroke={T.ink} strokeWidth={6} />
    {tourists ? (
      <g>
        <Folk x={500} y={1040} s={0.8} who="tourist" pose="point" />
        <Folk x={700} y={1050} s={0.78} who="historian" pose="hold" />
        <Folk x={1400} y={1040} s={0.8} who="modernW" pose="walk" flip />
      </g>
    ) : null}
    {children}
  </Stage>
);

/* ------------------------------ water engineering ------------------------------ */

/** Aqueduct striding across the countryside; water flows along the top channel. */
export const Aqueduct: React.FC<View & { flow?: number; children?: React.ReactNode; city?: boolean }> = ({ flow = 1, children, city, ...v }) => {
  const f = useCurrentFrame();
  return (
    <Stage mood={v.mood ?? "day"} from={v.from} to={v.to} glow={[[300, 160, 500, "#FFF2C0", 0.4]]}>
      <rect width={1920} height={1080} fill={R.sky} />
      <path d="M 0 620 Q 400 520 800 600 T 1920 560 V 1080 H 0 Z" fill="#9DB46A" />
      <path d="M 0 760 Q 600 700 1200 760 T 1920 740 V 1080 H 0 Z" fill="#87A25A" />
      {city ? (
        <g>
          {[1500, 1600, 1700, 1800].map((x, i) => <rect key={x} x={x} y={560 - i * 20} width={90} height={200 + i * 20} fill="#E2CEA8" {...out} strokeWidth={4} />)}
          <ellipse cx={1650} cy={560} rx={160} ry={60} fill={R.stone} {...out} />
        </g>
      ) : null}
      <rect x={-20} y={300} width={1960} height={70} fill={R.stoneD} {...out} />
      <rect x={-20} y={300} width={1960} height={24} fill={R.waterL} opacity={flow} />
      {flow
        ? Array.from({ length: 14 }).map((_, i) => {
            const px = ((i * 150 + f * 6) % 2100) - 100;
            return <path key={i} d={`M ${px} 312 h 60`} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.7 * flow} />;
          })
        : null}
      {Array.from({ length: 9 }).map((_, i) => (
        <g key={i}>
          <path d={`M ${i * 230 - 40} 370 H ${i * 230 + 190} V 900 H ${i * 230 + 150} V 520 A 75 75 0 0 0 ${i * 230} 520 V 900 H ${i * 230 - 40} Z`} fill={R.stone} {...out} />
        </g>
      ))}
      {children}
    </Stage>
  );
};

/** Top-down sketch map of central Rome. */
export const Map: React.FC<{ route?: number; sewer?: number; q?: boolean; label?: boolean }> = ({ route = 0, sewer = 0, q, label = true }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={60} y={60} width={1800} height={960} rx={24} fill="#EADBB8" {...out} />
      <path d="M 300 60 C 420 300 260 500 420 680 S 380 900 520 1020" stroke="#6FA6CF" strokeWidth={46} fill="none" />
      <path d="M 300 60 C 420 300 260 500 420 680 S 380 900 520 1020" stroke={T.ink} strokeWidth={4} fill="none" opacity={0.3} />
      {Array.from({ length: 60 }).map((_, i) => (
        <rect key={i} x={560 + random(`mx${i}`) * 1200} y={120 + random(`my${i}`) * 820} width={30 + random(`mw${i}`) * 40} height={24 + random(`mh${i}`) * 30} fill="#D6C29A" />
      ))}
      <ellipse cx={1240} cy={620} rx={120} ry={90} fill={R.stone} {...out} />
      <ellipse cx={1240} cy={620} rx={60} ry={40} fill={R.sand} {...out} strokeWidth={4} />
      {label ? <Txt x={1240} y={760} size={40}>Colosseum</Txt> : null}
      {label ? <Txt x={470} y={360} size={36} fill="#3E6E96">Tiber</Txt> : null}
      {/* aqueduct comes in from the east */}
      <path d="M 1860 300 L 1560 380 L 1420 520" stroke={R.stoneDD} strokeWidth={18} fill="none" strokeDasharray={route ? "none" : "4 0"} />
      {route ? (
        <path d="M 1420 520 L 1320 580" stroke={T.teal} strokeWidth={14} fill="none" strokeDasharray="26 18" strokeDashoffset={-f * 2} opacity={route} />
      ) : null}
      {sewer ? (
        <g opacity={sewer}>
          <path d="M 1200 690 C 1000 760 800 760 560 800" stroke="#6A5A44" strokeWidth={14} fill="none" strokeDasharray="26 18" strokeDashoffset={f * 2} />
          <Txt x={760} y={860} size={34} fill="#5A4A34">Cloaca Maxima?</Txt>
        </g>
      ) : null}
      {q ? <Txt x={1400} y={560} size={80} fill={T.red}>?</Txt> : null}
    </g>
  );
};

/**
 * Cross-section through the arena: ground, basin, inlet channel with a gate (top left),
 * drain with a plug (bottom right). `level` 0..1 water. `seal` shows the mortar lining.
 */
export const Basin: React.FC<{ level?: number; inflow?: number; outflow?: number; gate?: number; seal?: number; leak?: number; maze?: number; q?: boolean; boats?: number }> = ({ level = 0, inflow = 0, outflow = 0, gate = 0, seal = 0, leak = 0, maze = 0, q, boats = 0 }) => {
  const f = useCurrentFrame();
  const top = 520;
  const bot = 780;
  const wy = bot - (bot - top - 20) * level;
  return (
    <g>
      {/* ground */}
      <rect x={60} y={360} width={1800} height={640} fill="#B89470" />
      {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={80 + random(`g${i}`) * 1760} cy={380 + random(`h${i}`) * 600} r={6} fill="#9A7A58" />)}
      {/* stands on either side */}
      <path d="M 60 360 L 60 160 L 360 360 Z M 1860 360 L 1860 160 L 1560 360 Z" fill={R.stone} {...out} />
      {/* basin cut */}
      <path d={`M 420 ${top} L 460 ${bot} H 1460 L 1500 ${top} Z`} fill="#6A5240" />
      {maze ? (
        <g opacity={maze}>
          <rect x={460} y={bot} width={1000} height={200} fill="#4A2E22" />
          {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={480 + i * 115} y={bot} width={24} height={200} fill={R.brick} stroke={R.brickD} strokeWidth={3} />)}
        </g>
      ) : null}
      {seal ? <path d={`M 420 ${top} L 460 ${bot} H 1460 L 1500 ${top}`} fill="none" stroke="#C8553D" strokeWidth={22 * seal} strokeLinejoin="round" opacity={seal} /> : null}
      {/* water */}
      {level > 0 ? (
        <g>
          <path d={`M ${420 + (wy - top) * 0.15} ${wy} L 460 ${bot} H 1460 L ${1500 - (wy - top) * 0.15} ${wy} Z`} fill={R.water} opacity={0.9} />
          <path d={`M ${420 + (wy - top) * 0.15} ${wy} H ${1500 - (wy - top) * 0.15}`} stroke={R.waterL} strokeWidth={8} />
          <Waves x={480} y={wy + 4} w={960} h={Math.max(10, bot - wy - 20)} n={10} o={0.5} />
        </g>
      ) : null}
      {boats ? <g opacity={boats}><Ship x={820} y={wy - 20} s={0.45} flat row={false} /><Ship x={1140} y={wy - 16} s={0.45} flat row={false} flip /></g> : null}
      {leak
        ? [520, 760, 1000, 1240, 1430].map((x, i) => {
            const k = ((f + i * 11) % 40) / 40;
            return <path key={i} d={`M ${x} ${bot + 10 + k * 160} q -22 38 0 54 q 22 -16 0 -54`} fill={R.waterL} stroke={T.ink} strokeWidth={3} opacity={leak * (1 - k)} />;
          })
        : null}
      {/* inlet channel from the left, sloping down */}
      <path d="M 60 300 L 420 430" stroke={R.stoneDD} strokeWidth={46} />
      <path d="M 60 300 L 420 430" stroke={inflow ? R.waterL : "#6A5240"} strokeWidth={26} />
      {inflow
        ? [0, 1, 2, 3].map((i) => {
            const k = ((f * 1.5 + i * 25) % 100) / 100;
            return <circle key={i} cx={60 + 360 * k} cy={300 + 130 * k} r={7} fill="#FFFFFF" opacity={inflow} />;
          })
        : null}
      {inflow ? <path d={`M 420 430 Q 470 440 480 ${Math.min(wy, bot)}`} stroke={R.waterL} strokeWidth={26 * inflow} fill="none" /> : null}
      {/* gate */}
      <g transform={`translate(300 ${360 - gate * 110})`}>
        <rect x={-20} y={-60} width={40} height={120} fill={R.wood} {...out} strokeWidth={5} />
      </g>
      <path d="M 260 200 V 420 M 340 200 V 420" stroke={T.ink} strokeWidth={8} />
      {/* drain */}
      <path d="M 1400 780 L 1600 960 L 1860 960" stroke={R.stoneDD} strokeWidth={44} fill="none" />
      <path d="M 1400 780 L 1600 960 L 1860 960" stroke={outflow ? R.waterL : "#4A3A2C"} strokeWidth={24} fill="none" />
      {outflow
        ? [0, 1, 2, 3].map((i) => {
            const k = ((f * 1.5 + i * 25) % 100) / 100;
            const px = k < 0.45 ? 1400 + (200 * k) / 0.45 : 1600 + (260 * (k - 0.45)) / 0.55;
            const py = k < 0.45 ? 780 + (180 * k) / 0.45 : 960;
            return <circle key={i} cx={px} cy={py} r={7} fill="#FFFFFF" opacity={outflow} />;
          })
        : null}
      {q ? (
        <g>
          <Txt x={240} y={190} size={70} fill={T.red}>?</Txt>
          <Txt x={1700} y={900} size={70} fill={T.red}>?</Txt>
        </g>
      ) : null}
    </g>
  );
};

/** Wooden sluice gate in a stone channel, lifting to let water through. */
export const Sluice: React.FC<View & { open?: number; children?: React.ReactNode }> = ({ open = 0, children, ...v }) => {
  const f = useCurrentFrame();
  return (
    <Stage mood={v.mood ?? "day"} from={v.from} to={v.to}>
      <rect width={1920} height={1080} fill="#C9B184" />
      <path d="M 0 520 H 1920 V 1080 H 0 Z" fill={R.stoneD} />
      <rect x={0} y={600} width={1920} height={300} fill="#6A5240" />
      <rect x={0} y={640} width={820} height={260} fill={R.water} />
      <Waves x={0} y={650} w={800} h={230} n={10} />
      {open > 0 ? (
        <g>
          <rect x={900} y={900 - 260 * open} width={1020} height={260 * open} fill={R.water} />
          {Array.from({ length: 12 }).map((_, i) => {
            const k = ((f * 3 + i * 40) % 1000) / 1000;
            return <path key={i} d={`M ${900 + k * 1000} ${880 - random(`sl${i}`) * 200 * open} h 70`} stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={open * 0.8} />;
          })}
        </g>
      ) : null}
      {/* gate frame */}
      <rect x={810} y={300} width={30} height={620} fill={R.stoneDD} {...out} strokeWidth={5} />
      <rect x={900} y={300} width={30} height={620} fill={R.stoneDD} {...out} strokeWidth={5} />
      <rect x={790} y={280} width={160} height={40} fill={R.stoneDD} {...out} strokeWidth={5} />
      <g transform={`translate(0 ${-280 * open})`}>
        <rect x={835} y={620} width={70} height={290} fill={R.wood} {...out} strokeWidth={5} />
        {[680, 760, 840].map((y) => <path key={y} d={`M 840 ${y} H 900`} stroke="#5E3E24" strokeWidth={6} />)}
        <path d="M 870 620 V 320" stroke={T.ink} strokeWidth={8} />
      </g>
      {children}
    </Stage>
  );
};

/** Big gravity diagram: aqueduct inlet high, basin low, water slides downhill. */
export const Gravity: React.FC<{ flow?: number }> = ({ flow = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={160} y={260} width={420} height={90} fill={R.stone} {...out} />
      <rect x={160} y={268} width={420} height={30} fill={R.waterL} />
      <path d="M 580 300 C 820 320 940 560 1180 640" stroke={R.stoneDD} strokeWidth={40} fill="none" />
      <path d="M 580 300 C 820 320 940 560 1180 640" stroke={R.waterL} strokeWidth={22} fill="none" opacity={flow} />
      {[0, 1, 2, 3, 4].map((i) => {
        const k = ((f * 1.5 + i * 20) % 100) / 100;
        const x = 580 + 600 * k;
        const y = 300 + 340 * (k * k * (3 - 2 * k));
        return <circle key={i} cx={x} cy={y} r={8} fill="#FFFFFF" opacity={flow} />;
      })}
      <path d="M 1160 620 L 1200 860 H 1720 L 1760 620" fill={R.sand} {...out} />
      <path d={`M 1186 ${860 - 200 * flow} L 1200 860 H 1720 L 1734 ${860 - 200 * flow} Z`} fill={R.water} opacity={0.9} />
      <path d="M 1400 260 L 1400 560" stroke={T.ink} strokeWidth={8} strokeDasharray="20 14" />
      <Txt x={370} y={230} size={44}>Inlet: high</Txt>
      <Txt x={1460} y={940} size={44}>Basin: low</Txt>
    </g>
  );
};

/** Mortar recipe: lime + crushed pottery → waterproof mortar. */
export const Mortar: React.FC = () => {
  const f = useCurrentFrame();
  const mix = ease(f, 40, 30);
  return (
    <g>
      <g transform="translate(420 640)">
        <path d="M -150 -160 L -120 80 H 120 L 150 -160 Z" fill="#9A8A74" {...out} />
        <ellipse cx={0} cy={-160} rx={150} ry={30} fill="#F2F0EA" {...out} />
        <Txt x={0} y={170} size={48}>Lime</Txt>
      </g>
      <Txt x={760} y={600} size={110}>+</Txt>
      <g transform="translate(1080 640)">
        {Array.from({ length: 14 }).map((_, i) => (
          <path key={i} d={`M ${-120 + (i % 5) * 60} ${-40 - Math.floor(i / 5) * 50} l 40 -10 l 10 34 l -44 8 Z`} fill={i % 2 ? "#C8553D" : "#B0643E"} stroke={T.ink} strokeWidth={4} />
        ))}
        <Txt x={0} y={170} size={48}>Crushed pottery</Txt>
      </g>
      <g transform="translate(1560 640)" opacity={mix}>
        <Txt x={-150} y={-30} size={110}>=</Txt>
        <rect x={-60} y={-180} width={260} height={260} rx={20} fill="#C98A6E" {...out} />
        {Array.from({ length: 18 }).map((_, i) => <circle key={i} cx={-40 + random(`m${i}`) * 220} cy={-160 + random(`n${i}`) * 220} r={8} fill="#A0503A" />)}
        <Txt x={70} y={170} size={44}>opus signinum</Txt>
      </g>
    </g>
  );
};

/* ------------------------------ underground ------------------------------ */

/** Lift with a wooden cage, winch capstan, rope and trapdoor. */
export const Lift: React.FC<{ x: number; y: number; up?: number; animal?: boolean; s?: number }> = ({ x, y, up = 0, animal = true, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-120} y={-520} width={240} height={520} fill="#3A2218" opacity={0.6} />
      {[-120, 120].map((k) => <rect key={k} x={k - 10} y={-560} width={20} height={560} fill={R.wood} {...out} strokeWidth={4} />)}
      <path d={`M 0 -560 V ${-200 - up * 300}`} stroke="#D2B26A" strokeWidth={6} />
      <g transform={`translate(0 ${-up * 300})`}>
        <rect x={-100} y={-200} width={200} height={190} fill="#6E4426" {...out} strokeWidth={5} />
        {[-60, -20, 20, 60].map((k) => <path key={k} d={`M ${k} -200 V -10`} stroke="#3A2618" strokeWidth={8} />)}
        {animal ? (
          <g transform="translate(0 -80)">
            <ellipse cx={0} cy={0} rx={52} ry={44} fill="#E3A857" {...out} strokeWidth={4} />
            <circle cx={0} cy={-6} r={60} fill="#B86A2A" opacity={0.6} />
            <circle cx={-16} cy={-6} r={5} fill={T.ink} />
            <circle cx={16} cy={-6} r={5} fill={T.ink} />
          </g>
        ) : null}
      </g>
      <g transform="translate(220 -40)">
        <ellipse cx={0} cy={0} rx={60} ry={20} fill={R.wood} {...out} strokeWidth={4} />
        <g transform={`rotate(${f * 4 * (up > 0 ? 1 : 0)})`}>
          <path d="M -90 0 H 90 M 0 -40 V 40" stroke="#6E4426" strokeWidth={14} strokeLinecap="round" />
        </g>
      </g>
      <rect x={-140} y={-580} width={280} height={24} fill="#8A6A44" {...out} strokeWidth={4} transform={`rotate(${up > 0.6 ? -30 : 0} -140 -568)`} />
    </g>
  );
};

/** Under the arena: brick corridors, torches, cages and lifts. */
export const Hypogeum: React.FC<View & { up?: number; children?: React.ReactNode; water?: number; workers?: boolean }> = ({ up = 0, children, water = 0, workers = true, ...v }) => {
  const f = useCurrentFrame();
  return (
    <Stage mood={v.mood ?? "dark"} from={v.from} to={v.to} glow={[[380, 420, 320, "#FFB25A", 0.7], [1540, 420, 320, "#FFB25A", 0.7]]}>
      <rect width={1920} height={1080} fill="#4A2E22" />
      {/* brick pattern */}
      {Array.from({ length: 22 }).map((_, r) =>
        Array.from({ length: 26 }).map((_, c) => (
          <rect key={`${r}-${c}`} x={c * 80 - (r % 2) * 40} y={r * 50} width={76} height={46} fill={(r + c) % 3 ? R.brick : "#94503A"} opacity={0.9} />
        )),
      )}
      {/* arches/corridors */}
      {[260, 760, 1260].map((x) => (
        <path key={x} d={`M ${x} 900 V 520 A 200 200 0 0 1 ${x + 400} 520 V 900 Z`} fill="#24140E" {...out} />
      ))}
      <rect x={0} y={0} width={1920} height={120} fill="#7A5A3A" {...out} />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M ${i * 170} 0 V 120`} stroke="#5E3E24" strokeWidth={10} />)}
      {[380, 1540].map((x) => (
        <g key={x}>
          <path d={`M ${x} 470 l -10 60 h 20 Z`} fill={R.wood} {...out} strokeWidth={4} />
          <path d={`M ${x - 18} 470 C ${x - 22} 430 ${x + Math.sin(f / 3) * 6} 410 ${x} 380 C ${x + 16} 420 ${x + 20} 440 ${x + 18} 470 Z`} fill="#FFA033" />
        </g>
      ))}
      <rect x={0} y={900} width={1920} height={180} fill="#5E4232" />
      <Lift x={960} y={900} up={up} />
      {workers ? (
        <g>
          <Folk x={1320} y={1020} s={0.9} who="worker" pose="poke" expr="worry" />
          <Folk x={560} y={1020} s={0.9} who="worker" pose="hold" />
        </g>
      ) : null}
      {water ? <rect x={0} y={1080 - 900 * water} width={1920} height={900 * water} fill={R.water} opacity={0.75} /> : null}
      {water ? <Waves x={0} y={1080 - 900 * water} w={1920} h={60} n={14} /> : null}
      {children}
    </Stage>
  );
};

/* ------------------------------ boards ------------------------------ */

/** Ancient source on a papyrus scroll. */
export const Scroll: React.FC<{ x: number; y: number; name: string; s?: number; line?: string; open?: number }> = ({ x, y, name, s = 1, line, open = 1 }) => {
  const w = 280 * open;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-w} y={-150} width={w * 2} height={300} fill="#EAD9AE" {...out} />
      {open > 0.5
        ? [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${-w + 40} ${-60 + i * 36} H ${w - 40 - (i % 2) * 60}`} stroke="#8A6A44" strokeWidth={6} opacity={0.5} />)
        : null}
      {[-1, 1].map((k) => (
        <g key={k}>
          <rect x={k * w - 24} y={-176} width={48} height={352} rx={24} fill="#D8C08A" {...out} />
          <circle cx={k * w} cy={-176} r={18} fill={R.wood} {...out} strokeWidth={4} />
          <circle cx={k * w} cy={176} r={18} fill={R.wood} {...out} strokeWidth={4} />
        </g>
      ))}
      <Txt x={0} y={-90} size={46}>{name}</Txt>
      {line ? <Txt x={0} y={120} size={30} fill={T.red}>{line}</Txt> : null}
    </g>
  );
};

/** Timeline arrow with dated stops; `n` stops revealed. */
export const Timeline: React.FC<{ stops: [string, string][]; n?: number; hi?: number }> = ({ stops, n = 99, hi = -1 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <path d="M 200 560 H 1720" stroke={T.ink} strokeWidth={14} strokeLinecap="round" />
      <path d="M 1690 530 L 1740 560 L 1690 590" stroke={T.ink} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {stops.slice(0, n).map(([d, t], i) => {
        const x = 330 + (i * 1260) / Math.max(1, stops.length - 1);
        const k = ease(f, 6 + i * 14, 12);
        return (
          <g key={i} opacity={k} transform={`translate(0 ${(1 - k) * 30})`}>
            <circle cx={x} cy={560} r={hi === i ? 34 : 24} fill={hi === i ? T.gold : T.paper} {...out} />
            <Txt x={x} y={480} size={56} fill={hi === i ? T.red : T.ink}>{d}</Txt>
            <Txt x={x} y={660} size={40}>{t}</Txt>
          </g>
        );
      })}
    </g>
  );
};

/** Football pitch outline with the arena overlaid. */
export const Pitch: React.FC<{ overlay?: number }> = ({ overlay = 1 }) => (
  <g>
    <rect x={260} y={260} width={1400} height={700} fill="#7AAE5A" {...out} />
    {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={260 + i * 200} y={260} width={100} height={700} fill="#86BA66" />)}
    <path d="M 960 260 V 960 M 260 460 H 420 V 760 H 260 M 1660 460 H 1500 V 760 H 1660" stroke="#FFFFFF" strokeWidth={8} fill="none" />
    <circle cx={960} cy={610} r={100} stroke="#FFFFFF" strokeWidth={8} fill="none" />
    <ellipse cx={960} cy={610} rx={640 * overlay} ry={370 * overlay} fill={R.sand} opacity={0.75 * overlay} stroke={T.ink} strokeWidth={8} />
  </g>
);

/** Rows of water jars standing for "millions of litres". */
export const Jars: React.FC<{ n?: number }> = ({ n = 60 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const k = ease(f, i * 0.8, 8);
        const x = 260 + (i % 15) * 100;
        const y = 420 + Math.floor(i / 15) * 150;
        return (
          <g key={i} transform={`translate(${x} ${y + (1 - k) * 40})`} opacity={k}>
            <path d="M -26 -60 Q -46 -20 -30 30 H 30 Q 46 -20 26 -60 Z" fill="#C8553D" {...out} strokeWidth={4} />
            <rect x={-18} y={-74} width={36} height={16} rx={6} fill="#A0503A" {...out} strokeWidth={4} />
            <path d="M -24 -30 H 24" stroke={R.waterL} strokeWidth={6} />
          </g>
        );
      })}
    </g>
  );
};

/** Clock face with hands spinning. */
export const Clock: React.FC<{ x: number; y: number; r?: number; spin?: number }> = ({ x, y, r = 170, spin = 1 }) => {
  const f = useCurrentFrame();
  const a = f * 6 * spin;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={T.cream} {...out} />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M 0 ${-r + 16} V ${-r + 40}`} stroke={T.ink} strokeWidth={8} transform={`rotate(${i * 30})`} />)}
      <path d={`M 0 0 V ${-r * 0.5}`} stroke={T.ink} strokeWidth={14} strokeLinecap="round" transform={`rotate(${a / 12})`} />
      <path d={`M 0 0 V ${-r * 0.78}`} stroke={T.red} strokeWidth={9} strokeLinecap="round" transform={`rotate(${a})`} />
      <circle r={12} fill={T.ink} />
    </g>
  );
};

/** Engineer's work table with plans. */
export const Workshop: React.FC<View & { children?: React.ReactNode; plan?: "basin" | "list" }> = ({ children, plan = "basin", ...v }) => (
  <Stage mood={v.mood ?? "warm"} from={v.from} to={v.to} glow={[[960, 300, 700, "#FFD79A", 0.45]]}>
    <rect width={1920} height={1080} fill="#C9A878" />
    {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={i * 260} y={0} width={10} height={760} fill="#B08E60" />)}
    <path d="M 1400 120 h 360 v 260 h -360 Z" fill={R.sky} {...out} />
    <path d="M 1430 380 L 1500 250 L 1560 300 L 1640 220 L 1740 380 Z" fill={R.stone} />
    <rect x={0} y={760} width={1920} height={320} fill="#8A6A44" />
    <rect x={460} y={700} width={1000} height={60} fill={R.wood} {...out} />
    <path d="M 520 760 V 1000 M 1400 760 V 1000" stroke={T.ink} strokeWidth={24} />
    <g transform="translate(960 690)">
      <rect x={-380} y={-30} width={760} height={34} rx={6} fill="#EAD9AE" {...out} strokeWidth={4} />
    </g>
    {children}
  </Stage>
);

/** Venice teaser: palaces on a lagoon standing on posts. */
export const Venice: React.FC<View & { cut?: boolean }> = ({ cut, ...v }) => {
  const f = useCurrentFrame();
  return (
    <Stage mood={v.mood ?? "dusk"} from={v.from} to={v.to} glow={[[1500, 260, 520, "#FFC890", 0.5]]}>
      <rect width={1920} height={1080} fill="#E8B08A" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x={160 + i * 330} y={360 - (i % 2) * 60} width={290} height={360 + (i % 2) * 60} fill={["#E9D2B0", "#D99A7A", "#EBD8BC", "#C98A6E", "#E2C6A0"][i]} {...out} />
          {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <path key={`${r}${c}`} d={`M ${200 + i * 330 + c * 90} ${460 - (i % 2) * 60 + r * 90} v -36 a 18 18 0 0 1 36 0 v 36 Z`} fill="#5E3E2E" />))}
        </g>
      ))}
      <rect x={0} y={720} width={1920} height={360} fill="#4F8A9A" />
      <Waves x={0} y={730} w={1920} h={300} n={20} />
      {cut ? (
        <g>
          <rect x={0} y={820} width={1920} height={260} fill="#6E5A44" opacity={0.9} />
          {Array.from({ length: 40 }).map((_, i) => <rect key={i} x={160 + i * 40} y={720} width={18} height={300} fill={R.wood} stroke={T.ink} strokeWidth={3} />)}
        </g>
      ) : null}
      <g transform={`translate(${700 + Math.sin(f / 30) * 30} 790)`}>
        <path d="M -200 0 Q 0 30 200 0 L 220 -30 Q 0 0 -220 -30 Z" fill="#2A1E14" {...out} strokeWidth={4} />
      </g>
    </Stage>
  );
};

/** Emperor's box (pulvinar) with awning. */
export const Box: React.FC<View & { who?: Who; talk?: boolean; expr?: "ok" | "smile" | "shock" | "worry" | "flat"; pose?: "stand" | "point" | "wave" | "up"; children?: React.ReactNode }> = ({ who = "emperor", talk, expr = "smile", pose = "wave", children, ...v }) => (
  <Stage mood={v.mood ?? "day"} from={v.from} to={v.to} glow={[[960, 200, 700, "#FFF2C0", 0.4]]}>
    <rect width={1920} height={1080} fill={R.sky} />
    <path d="M 200 120 Q 960 260 1720 120 L 1720 200 Q 960 330 200 200 Z" fill={T.red} {...out} />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M ${300 + i * 190} ${170 + Math.sin((i / 7) * Math.PI) * 90} v 60`} stroke={T.gold} strokeWidth={10} />)}
    {[340, 1580].map((x) => <rect key={x} x={x - 30} y={200} width={60} height={600} fill="#F1E8D4" {...out} />)}
    <rect x={200} y={760} width={1520} height={320} fill={R.stone} {...out} />
    <rect x={200} y={780} width={1520} height={40} fill={R.purple} />
    <Folk x={960} y={900} s={1.4} who={who} pose={pose} expr={expr} talk={talk} />
    <rect x={200} y={820} width={1520} height={260} fill={R.stone} {...out} />
    {children}
  </Stage>
);

/** Naumachia lake: a purpose-built basin with ships and crowd banks. */
export const Lake: React.FC<View & { children?: React.ReactNode }> = ({ children, ...v }) => {
  const f = useCurrentFrame();
  return (
    <Stage mood={v.mood ?? "day"} from={v.from} to={v.to}>
      <rect width={1920} height={1080} fill={R.sky} />
      <path d="M 0 360 Q 960 300 1920 360 V 1080 H 0 Z" fill={R.stone} />
      <Crowd cx={960} cy={700} rx={900} ry={280} rows={2} step={0.12} n={80} cheer={1} />
      <ellipse cx={960} cy={760} rx={860} ry={250} fill={R.water} {...out} />
      <Waves x={160} y={560} w={1600} h={380} n={26} />
      <Ship x={600 + Math.sin(f / 30) * 40} y={740} s={0.85} />
      <Ship x={1300 - Math.sin(f / 30) * 40} y={800} s={0.85} flip sail="#C8553D" />
      <Ship x={980} y={640} s={0.6} sail="#E3A857" />
      <Splash x={960} y={780} at={10} s={1.6} />
      {children}
      <Smoke x={1500} y={600} h={300} n={5} size={30} o={0.25} color="#FFFFFF" />
    </Stage>
  );
};

/** Draw-on dashed question marks / "plausible" meter. */
export const Meter: React.FC<{ x: number; y: number; v: number; label?: string }> = ({ x, y, v, label = "Certainty" }) => {
  const f = useCurrentFrame();
  const k = ease(f, 8, 30) * v;
  return (
    <g transform={`translate(${x} ${y})`}>
      <Txt x={0} y={-60} size={44}>{label}</Txt>
      <rect x={-300} y={-30} width={600} height={60} rx={30} fill={T.cream} {...out} />
      <rect x={-294} y={-24} width={588 * k} height={48} rx={24} fill={v > 0.7 ? T.teal : v > 0.4 ? T.gold : T.red} />
    </g>
  );
};

export const Heads: React.FC<{ list: Who[]; x: number; y: number; gap?: number; s?: number; expr?: "ok" | "smile" | "shock" | "worry" }> = ({ list, x, y, gap = 220, s = 0.9, expr = "ok" }) => (
  <g>
    {list.map((w, i) => (
      <g key={i} transform={`translate(${x + (i - (list.length - 1) / 2) * gap} ${y}) scale(${s})`}>
        <Head who={w} expr={expr} seed={i + 2} />
      </g>
    ))}
  </g>
);

export const fade = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
