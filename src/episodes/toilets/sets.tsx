import React from "react";
import { interpolate, random, useCurrentFrame } from "remotion";
import { ease } from "../../lib/anim";
import { Glow, Key, Mood, out, Smoke, Stage, T } from "../../timetales/kit";
import { Folk } from "../../timetales/Folk";
import { Txt } from "../castles/sets";

/*
 * TT08 sets: the history of the toilet.
 * Grades: clean modern white for today, moonlit blue-black Edinburgh close,
 * warm sun-baked brick for the Indus Valley, lamplit amber Rome,
 * cold grey stone for the castle, candlelit night bedroom, lantern-dark Tudor yard,
 * sepia parchment for Harington and Cumming, sickly green-brown sepia for 1850s London,
 * warm lamplit brick for Bazalgette's sewers.
 */

export const P = {
  tile: "#E4ECF0",
  tileD: "#C4D2DA",
  porcelain: "#FAFCFD",
  stone: "#8E8A84",
  stoneD: "#6A6660",
  stoneL: "#B4AEA4",
  night: "#18223E",
  nightD: "#0E1428",
  lamp: "#FFD27A",
  brick: "#B8653E",
  brickD: "#8E4A2C",
  brickL: "#D48A5A",
  clay: "#C27A48",
  sand: "#E2C28A",
  plaster: "#E8C9A0",
  plasterD: "#C9A47A",
  water: "#5FA8C8",
  waterL: "#CFE8FA",
  sludge: "#6A5A32",
  sludgeL: "#8A7A44",
  fume: "#9AAA5A",
  wood: "#8A5A32",
  woodD: "#5E3E22",
  parch: "#EFE2C4",
  parchD: "#C9B48A",
  thames: "#7A6A3E",
  sky1858: "#D8C89A",
  green: "#5E7A3A",
  red: "#A8322A",
};

type View = { from?: Key; to?: Key; mood?: Mood };
type Kids = { children?: React.ReactNode };

/* ------------------------- props ------------------------- */

/** Chamber pot, side view. */
export const Pot: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#D9CBB0" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -90 -110 Q -100 -10 -60 0 H 60 Q 100 -10 90 -110 Z" fill={c} {...out} />
    <rect x={-104} y={-126} width={208} height={22} rx={10} fill={c} {...out} />
    <path d="M 92 -90 q 48 6 40 40 q -6 26 -44 22" fill="none" stroke={T.ink} strokeWidth={22} />
    <path d="M 92 -90 q 48 6 40 40 q -6 26 -44 22" fill="none" stroke={c} strokeWidth={10} />
    <path d="M -70 -70 H 70" stroke="#4E7AA8" strokeWidth={6} />
  </g>
);

/** Horn lantern with a flickering flame. */
export const Lantern: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const fl = 1 + 0.12 * Math.sin(f / 3) * Math.sin(f / 7);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M 0 -120 V -95" stroke={T.ink} strokeWidth={8} />
      <path d="M -40 -95 H 40 L 30 -80 H -30 Z" fill="#3A3028" {...out} strokeWidth={5} />
      <rect x={-34} y={-80} width={68} height={90} rx={8} fill="#F6D88A" {...out} strokeWidth={5} />
      <ellipse cx={0} cy={-30} rx={10 * fl} ry={22 * fl} fill="#FF9A3A" />
      <ellipse cx={0} cy={-26} rx={5} ry={11} fill="#FFF3C8" />
      <rect x={-40} y={10} width={80} height={16} fill="#3A3028" {...out} strokeWidth={5} />
    </g>
  );
};

/** Long-handled shovel. */
export const Shovel: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-8} y={-260} width={16} height={240} fill={P.wood} {...out} strokeWidth={5} />
    <path d="M -46 -30 H 46 L 40 60 Q 0 90 -40 60 Z" fill="#7A7A7A" {...out} />
  </g>
);

/** Wooden barrel / tub. */
export const Barrel: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -80 -180 Q -100 -90 -80 0 H 80 Q 100 -90 80 -180 Z" fill={P.wood} {...out} />
    <path d="M -90 -140 H 90 M -94 -40 H 94" stroke="#3A3A3A" strokeWidth={12} />
    <ellipse cx={0} cy={-180} rx={80} ry={16} fill={P.sludge} {...out} strokeWidth={5} />
  </g>
);

/** Rat in profile. */
export const Rat: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d={`M -70 -10 Q -140 ${-30 + Math.sin(f / 4) * 10} -170 10`} stroke="#C9A0A0" strokeWidth={8} fill="none" strokeLinecap="round" />
      <ellipse cx={0} cy={-30} rx={75} ry={36} fill="#6A625A" {...out} />
      <path d="M 50 -50 Q 100 -40 108 -22 Q 90 -8 50 -12 Z" fill="#6A625A" {...out} />
      <circle cx={50} cy={-62} r={18} fill="#8A807A" {...out} strokeWidth={5} />
      <circle cx={80} cy={-36} r={5} fill={T.ink} />
      <circle cx={108} cy={-22} r={6} fill="#E8A0A8" />
    </g>
  );
};

/** Moth with flapping wings. */
export const Moth: React.FC<{ x: number; y: number; s?: number; seed?: number }> = ({ x, y, s = 1, seed = 1 }) => {
  const f = useCurrentFrame();
  const fl = 0.4 + 0.6 * Math.abs(Math.sin(f / 2 + seed));
  const dx = Math.sin(f / 13 + seed) * 40;
  const dy = Math.cos(f / 17 + seed * 2) * 30;
  return (
    <g transform={`translate(${x + dx} ${y + dy}) scale(${s})`}>
      <ellipse cx={-22} cy={0} rx={24 * fl} ry={18} fill="#C9B89A" {...out} strokeWidth={4} />
      <ellipse cx={22} cy={0} rx={24 * fl} ry={18} fill="#C9B89A" {...out} strokeWidth={4} />
      <ellipse cx={0} cy={0} rx={6} ry={18} fill="#6A5A44" />
    </g>
  );
};

/** Hooded cloak on a peg. */
export const Cloak: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#6E2A3A" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={-10} r={12} fill={P.woodD} {...out} strokeWidth={5} />
    <path d="M -40 0 Q 0 -30 40 0 L 110 360 Q 0 390 -110 360 Z" fill={c} {...out} />
    <path d="M -40 0 Q 0 70 40 0" fill="none" stroke={T.ink} strokeWidth={6} />
    <path d="M -30 100 L -60 350 M 30 100 L 60 350" stroke="#00000033" strokeWidth={10} />
  </g>
);

/** Victorian street pump. */
export const Pump: React.FC<{ x: number; y: number; s?: number; chained?: boolean }> = ({ x, y, s = 1, chained }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-50} y={-360} width={100} height={360} rx={10} fill="#3E4A52" {...out} />
    <path d="M -60 -380 H 60 L 50 -360 H -50 Z" fill="#3E4A52" {...out} />
    <circle cx={0} cy={-400} r={22} fill="#3E4A52" {...out} />
    <path d="M 50 -300 Q 160 -330 190 -240" stroke={T.ink} strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d="M 50 -300 Q 160 -330 190 -240" stroke="#5A6A74" strokeWidth={10} fill="none" strokeLinecap="round" />
    <path d="M -50 -160 H -110 V -130" stroke={T.ink} strokeWidth={26} fill="none" />
    <path d="M -50 -160 H -110 V -130" stroke="#5A6A74" strokeWidth={14} fill="none" />
    {chained ? <path d="M 120 -290 L 180 -250 M -20 -200 L 20 -240" stroke={T.red} strokeWidth={14} strokeLinecap="round" /> : null}
  </g>
);

/** Modern toilet, side-ish view, optional swirl of flushing water. */
export const Loo: React.FC<{ x: number; y: number; s?: number; flush?: number; press?: number }> = ({ x, y, s = 1, flush = 0, press = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-200} y={-640} width={400} height={260} rx={30} fill={P.porcelain} {...out} />
      <rect x={-220} y={-660} width={440} height={40} rx={16} fill={P.porcelain} {...out} />
      <g transform={`translate(150 -560) rotate(${press * 24})`}>
        <rect x={-10} y={-16} width={90} height={32} rx={16} fill="#B8C2CC" {...out} strokeWidth={6} />
      </g>
      <circle cx={150} cy={-560} r={22} fill="#D2DAE2" {...out} strokeWidth={6} />
      <path d="M -260 -380 H 260 Q 250 -230 120 -200 L 90 0 H -90 L -120 -200 Q -250 -230 -260 -380 Z" fill={P.porcelain} {...out} />
      <ellipse cx={0} cy={-380} rx={262} ry={44} fill="#EEF2F5" {...out} />
      <ellipse cx={0} cy={-378} rx={200} ry={28} fill={flush > 0 ? P.water : "#CFE2EC"} {...out} strokeWidth={5} />
      {flush > 0
        ? Array.from({ length: 3 }).map((_, i) => (
            <ellipse key={i} cx={0} cy={-378} rx={170 - i * 50} ry={22 - i * 6} fill="none" stroke="#FFFFFF" strokeWidth={6} strokeDasharray="40 30" strokeDashoffset={f * (8 + i * 4)} opacity={flush} />
          ))
        : null}
    </g>
  );
};

/* ------------------------- modern ------------------------- */

/** Clean modern bathroom with a toilet. */
export const Washroom: React.FC<View & Kids & { flush?: number; press?: number }> = ({ flush = 0, press = 0, children, ...v }) => (
  <Stage mood={v.mood ?? "none"} from={v.from} to={v.to}>
    <rect width={1920} height={1080} fill={P.tile} />
    {Array.from({ length: 13 }).map((_, i) => <path key={`v${i}`} d={`M ${i * 160} 0 V 900`} stroke={P.tileD} strokeWidth={5} />)}
    {Array.from({ length: 6 }).map((_, i) => <path key={`h${i}`} d={`M 0 ${i * 160} H 1920`} stroke={P.tileD} strokeWidth={5} />)}
    <rect x={240} y={140} width={360} height={440} rx={26} fill="#D6EAF2" {...out} />
    <path d="M 290 200 L 380 300 M 350 180 L 470 320" stroke="#FFFFFF" strokeWidth={16} opacity={0.6} />
    <rect y={900} width={1920} height={180} fill="#A8B4BE" {...out} />
    <Loo x={1100} y={920} s={1} flush={flush} press={press} />
    {children}
  </Stage>
);

/* ------------------------- Edinburgh ------------------------- */

/** A narrow Edinburgh close at 10 pm, around 1700: towering tenements, one window opening, a pot tipped out. */
export const Close: React.FC<View & Kids & { open?: number; pour?: number; lit?: boolean }> = ({ open = 0, pour = 0, lit = true, children, ...v }) => {
  const f = useCurrentFrame();
  const win = (x: number, y: number, on: boolean, k: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={70} height={90} fill={on ? "#F2C46A" : "#2A3048"} {...out} strokeWidth={5} />
      <path d={`M ${x + 35} ${y} V ${y + 90} M ${x} ${y + 45} H ${x + 70}`} stroke={T.ink} strokeWidth={4} />
      {k ? null : null}
    </g>
  );
  const drops = pour > 0 ? Array.from({ length: 18 }).map((_, i) => {
    const t = (pour * 1.4 - i * 0.04);
    if (t < 0 || t > 1) return null;
    const px = 1225 - t * 50 - random(`d${i}`) * 30;
    const py = 420 + t * t * 560;
    return <circle key={i} cx={px} cy={py} r={10 + random(`r${i}`) * 10} fill={P.sludgeL} {...out} strokeWidth={3} />;
  }) : null;
  return (
    <Stage mood={v.mood ?? "night"} from={v.from} to={v.to} glow={[[1060, 380, 260, P.lamp, open > 0 ? 0.55 : 0.25], [500, 760, 220, P.lamp, 0.35]]}>
      <rect width={1920} height={1080} fill={P.nightD} />
      <circle cx={960} cy={60} r={36} fill="#E8E4D0" />
      {/* left tenement */}
      <path d="M 0 0 H 760 V 1000 H 0 Z" fill="#4A4A56" {...out} />
      {Array.from({ length: 9 }).map((_, r) => [120, 300, 480, 640].map((x, c) => win(x, 40 + r * 108, lit && random(`L${r}${c}`) > 0.72, 0)))}
      {/* right tenement */}
      <path d="M 1160 0 H 1920 V 1000 H 1160 Z" fill="#545462" {...out} />
      {Array.from({ length: 9 }).map((_, r) => [1240, 1420, 1600, 1760].map((x, c) => (r === 3 && c === 0 ? null : win(x, 40 + r * 108, lit && random(`R${r}${c}`) > 0.75, 0))))}
      {/* the opening window, floor 4 on the right */}
      <rect x={1240} y={364} width={70} height={90} fill="#F2C46A" {...out} strokeWidth={5} />
      <g transform={`translate(1240 364) scale(${1 - open * 0.85} 1)`}>
        <rect x={0} y={0} width={70} height={90} fill="#2A3048" {...out} strokeWidth={5} />
      </g>
      {open > 0.5 ? (
        <g transform={`rotate(${-pour * 80} 1260 420)`}>
          <Pot x={1275} y={450} s={0.38} />
        </g>
      ) : null}
      {drops}
      {/* close: cobbles and a lamp */}
      <path d="M 760 1000 L 700 1080 H 1220 L 1160 1000 Z" fill="#3A3A44" />
      <rect y={1000} width={1920} height={80} fill="#2E2E38" {...out} />
      {Array.from({ length: 14 }).map((_, i) => <ellipse key={i} cx={60 + i * 140} cy={1040} rx={50} ry={14} fill="#3E3E4A" />)}
      <g transform="translate(500 700)">
        <rect x={-6} y={0} width={12} height={300} fill="#2A2A30" />
        <Lantern x={0} y={20} s={0.8} />
      </g>
      <path d={`M 760 ${1000 - (f % 40)} v 0`} />
      {children}
    </Stage>
  );
};

/* ------------------------- Indus Valley ------------------------- */

/** Sun-baked brick street of an Indus city, with covered drains; cut = show the drain under the street. */
export const IndusStreet: React.FC<View & Kids & { cut?: boolean; flow?: boolean }> = ({ cut, flow = true, children, ...v }) => {
  const f = useCurrentFrame();
  return (
    <Stage mood={v.mood ?? "warm"} from={v.from} to={v.to} glow={[[1500, 160, 300, "#FFE2A0", 0.4]]}>
      <rect width={1920} height={1080} fill="#F0D8A8" />
      <circle cx={1500} cy={160} r={70} fill="#FFF0C8" />
      {[[0, 520, 180], [560, 420, 260], [1020, 460, 200], [1520, 400, 160]].map(([x, w, top], i) => (
        <g key={i}>
          <rect x={x} y={top} width={w} height={700 - top} fill={i % 2 ? P.brickL : P.brick} {...out} />
          {Array.from({ length: Math.floor((700 - top) / 40) }).map((_, r) => <path key={r} d={`M ${x} ${top + 40 + r * 40} H ${x + w}`} stroke={P.brickD} strokeWidth={3} opacity={0.6} />)}
          <rect x={x + w / 2 - 50} y={540} width={100} height={160} fill="#4A2E1E" {...out} />
          <rect x={x + 50} y={top + 60} width={60} height={60} fill="#4A2E1E" {...out} strokeWidth={4} />
          {cut ? null : (
            <g>
              <path d={`M ${x + w - 60} 660 V 720`} stroke={T.ink} strokeWidth={30} />
              <path d={`M ${x + w - 60} 660 V 720`} stroke={P.clay} strokeWidth={18} />
            </g>
          )}
        </g>
      ))}
      <rect y={700} width={1920} height={cut ? 80 : 380} fill={P.sand} {...out} />
      {/* covered drain: slabs along the street */}
      {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={i * 160 + 6} y={cut ? 740 : 820} width={148} height={40} fill={P.brickL} {...out} strokeWidth={5} />)}
      {cut ? (
        <g>
          <rect y={780} width={1920} height={300} fill="#9A7A52" {...out} />
          <rect y={800} width={1920} height={110} fill="#6A4A30" {...out} />
          <rect y={840} width={1920} height={50} fill={flow ? "#7A8A6A" : "#5A4A30"} />
          {flow ? Array.from({ length: 12 }).map((_, i) => {
            const x = ((i * 180 + f * 4) % 2100) - 90;
            return <path key={i} d={`M ${x} 862 q 30 -12 60 0 t 60 0`} stroke="#A8B890" strokeWidth={5} fill="none" />;
          }) : null}
          {Array.from({ length: 24 }).map((_, i) => <path key={i} d={`M ${i * 80} 910 H ${i * 80 + 76}`} stroke={P.brickD} strokeWidth={4} />)}
          {[460, 920, 1160, 1860].map((px) => (
            <g key={px}>
              <path d={`M ${px} 640 V 850`} stroke={T.ink} strokeWidth={34} />
              <path d={`M ${px} 640 V 850`} stroke={P.clay} strokeWidth={20} />
            </g>
          ))}
        </g>
      ) : null}
      {children}
    </Stage>
  );
};

/** Top-down plan of a grid city with drains drawn in. */
export const GridPlan: React.FC<View & Kids & { drains?: number }> = ({ drains = 1, children, ...v }) => {
  const xs = [260, 660, 1060, 1460];
  const ys = [260, 560, 860];
  const len = 3000;
  return (
    <Stage mood={v.mood ?? "warm"} from={v.from} to={v.to}>
      <rect width={1920} height={1080} fill={P.parch} />
      {Array.from({ length: 4 }).map((_, c) => Array.from({ length: 3 }).map((_, r) => (
        <rect key={`${c}${r}`} x={xs[c] - 140 + 0} y={ys[r] - 210} width={320} height={180} fill={P.brickL} {...out} strokeWidth={6} />
      )))}
      {[200, 500, 800].map((y) => <path key={y} d={`M 60 ${y} H 1860`} stroke={P.sand} strokeWidth={50} />)}
      {[80, 480, 880, 1280, 1680].map((x) => <path key={x} d={`M ${x} 40 V 1040`} stroke={P.sand} strokeWidth={36} />)}
      {[200, 500, 800].map((y) => <path key={`d${y}`} d={`M 60 ${y} H 1860`} stroke="#2F6FA8" strokeWidth={16} strokeDasharray={len} strokeDashoffset={len * (1 - drains)} />)}
      {[80, 480, 880, 1280, 1680].map((x) => <path key={`e${x}`} d={`M ${x} 40 V 1040`} stroke="#2F6FA8" strokeWidth={14} strokeDasharray={len} strokeDashoffset={len * (1 - drains)} />)}
      {children}
    </Stage>
  );
};

/* ------------------------- Rome ------------------------- */

/** Fortuna painted on the latrine wall: a robed figure with a wheel. */
export const Fortuna: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-200} width={300} height={400} rx={10} fill="#E9D0A0" {...out} />
    <rect x={-136} y={-186} width={272} height={372} fill="none" stroke={P.red} strokeWidth={8} />
    <path d="M -40 170 L -20 -60 Q 0 -80 20 -60 L 40 170 Z" fill="#C9A043" {...out} strokeWidth={5} />
    <circle cx={0} cy={-90} r={30} fill="#D9A07A" {...out} strokeWidth={5} />
    <circle cx={80} cy={60} r={50} fill="none" stroke={T.ink} strokeWidth={8} />
    {[0, 45, 90, 135].map((a) => <path key={a} d={`M ${80 + Math.cos((a * Math.PI) / 180) * 50} ${60 + Math.sin((a * Math.PI) / 180) * 50} L ${80 - Math.cos((a * Math.PI) / 180) * 50} ${60 - Math.sin((a * Math.PI) / 180) * 50}`} stroke={T.ink} strokeWidth={5} />)}
    <path d="M 20 -20 L 70 30" stroke="#D9A07A" strokeWidth={12} strokeLinecap="round" />
  </g>
);

/** The Cloaca Maxima: a great stone-arched sewer tunnel. rats / gas fire / backed-up water. */
export const Cloaca: React.FC<View & Kids & { rats?: number; gas?: number; backup?: number }> = ({ rats = 0, gas = 0, backup = 0, children, ...v }) => {
  const f = useCurrentFrame();
  const lvl = 840 - backup * 260;
  return (
    <Stage mood={v.mood ?? "dusk"} from={v.from} to={v.to} glow={[[960, 380, 520, "#FFC878", 0.5], ...(gas > 0 ? ([[960, lvl - 60, 360, "#FF9A3A", 0.7 * gas]] as Glow[]) : [])]}>
      <rect width={1920} height={1080} fill="#2A241E" />
      <path d="M 260 1080 V 520 A 700 520 0 0 1 1660 520 V 1080 Z" fill="#5A5248" {...out} />
      {Array.from({ length: 13 }).map((_, i) => {
        const a = Math.PI - (i * Math.PI) / 12;
        return <path key={i} d={`M ${960 + Math.cos(a) * 700} ${520 - Math.sin(a) * 520} L ${960 + Math.cos(a) * 620} ${520 - Math.sin(a) * 460}`} stroke={T.ink} strokeWidth={6} />;
      })}
      <path d="M 340 1080 V 520 A 620 460 0 0 1 1580 520 V 1080 Z" fill="#3A342C" {...out} />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M 340 ${560 + i * 70} H 400 M 1520 ${560 + i * 70} H 1580`} stroke="#5A5248" strokeWidth={5} />)}
      <rect x={340} y={lvl} width={1240} height={1080 - lvl} fill={backup > 0.3 ? P.sludge : "#4E6A6A"} {...out} />
      {Array.from({ length: 9 }).map((_, i) => {
        const x = 360 + ((i * 160 + f * 3) % 1200);
        return <path key={i} d={`M ${x} ${lvl + 24} q 20 -10 40 0 t 40 0`} stroke="#8AA0A0" strokeWidth={5} fill="none" />;
      })}
      {rats > 0 ? [[600, lvl - 4, false], [1280, lvl - 4, true], [900, lvl - 4, false]].slice(0, Math.ceil(rats * 3)).map(([x, y, fl], i) => <Rat key={i} x={(x as number) + (fl ? -1 : 1) * f * 2} y={y as number} s={0.7} flip={fl as boolean} />) : null}
      {gas > 0 ? (
        <g opacity={gas}>
          {Array.from({ length: 7 }).map((_, i) => {
            const h = 80 + 50 * Math.abs(Math.sin(f / 4 + i));
            return <path key={i} d={`M ${720 + i * 70} ${lvl} q -30 ${-h / 2} 0 ${-h} q 30 ${h / 2} 0 ${h}`} fill={i % 2 ? "#FFB43A" : "#FF7A2A"} />;
          })}
        </g>
      ) : null}
      {children}
    </Stage>
  );
};

/** Crowded Roman apartment block (insula). */
export const Insula: React.FC<View & Kids> = ({ children, ...v }) => (
  <Stage mood={v.mood ?? "warm"} from={v.from} to={v.to}>
    <rect width={1920} height={1080} fill="#BFDDEE" />
    {[[100, 820, "#D9B088"], [960, 860, "#E2BE94"]].map(([x, w, c], b) => (
      <g key={b}>
        <rect x={x as number} y={80} width={w as number} height={820} fill={c as string} {...out} />
        <path d={`M ${(x as number) - 20} 90 H ${(x as number) + (w as number) + 20}`} stroke="#B8553D" strokeWidth={30} />
        {Array.from({ length: 5 }).map((_, r) => Array.from({ length: 5 }).map((_, k) => (
          <rect key={`${r}${k}`} x={(x as number) + 50 + k * ((w as number) - 60) / 5} y={150 + r * 140} width={90} height={90} fill="#5A3A2A" {...out} strokeWidth={4} />
        )))}
        {Array.from({ length: 3 }).map((_, r) => <path key={r} d={`M ${x} ${280 + r * 140} H ${(x as number) + (w as number)}`} stroke="#8A6A4A" strokeWidth={16} />)}
      </g>
    ))}
    <rect y={900} width={1920} height={180} fill="#C9B08A" {...out} />
    {children}
  </Stage>
);

/* ------------------------- castle ------------------------- */

/** Castle wall from outside, a garderobe jutting out with a chute into the moat. drop = something falling. */
export const Castle: React.FC<View & Kids & { drop?: number }> = ({ drop = 0, children, ...v }) => (
  <Stage mood={v.mood ?? "cold"} from={v.from} to={v.to}>
    <rect width={1920} height={1080} fill="#B4C2CC" />
    <path d="M 0 700 Q 500 650 960 690 T 1920 670 V 800 H 0 Z" fill="#8A9A7A" />
    <rect x={300} y={140} width={1100} height={700} fill={P.stone} {...out} />
    {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={300 + i * 115} y={90} width={70} height={60} fill={P.stone} {...out} />)}
    {Array.from({ length: 14 }).map((_, r) => <path key={r} d={`M 300 ${190 + r * 50} H 1400`} stroke={P.stoneD} strokeWidth={3} opacity={0.6} />)}
    <rect x={560} y={300} width={40} height={110} fill="#2A2A30" />
    <rect x={900} y={260} width={40} height={110} fill="#2A2A30" />
    {/* garderobe box on corbels */}
    <rect x={1400} y={300} width={200} height={170} fill={P.stoneL} {...out} />
    <path d="M 1390 300 L 1500 250 L 1610 300 Z" fill={P.stoneD} {...out} />
    {[1420, 1500, 1580].map((x) => <path key={x} d={`M ${x - 20} 470 L ${x} 520 L ${x + 20} 470 Z`} fill={P.stoneL} {...out} strokeWidth={5} />)}
    <rect x={1470} y={470} width={60} height={30} fill="#1A1A1E" />
    {/* streak and moat */}
    <path d="M 1490 500 Q 1480 650 1500 800" stroke="#6A6A3A" strokeWidth={22} opacity={0.5} />
    {drop > 0 && drop < 1 ? <ellipse cx={1495} cy={500 + drop * 310} rx={14} ry={20} fill={P.sludge} {...out} strokeWidth={4} /> : null}
    <rect y={800} width={1920} height={280} fill="#4E6A5A" {...out} />
    {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M ${i * 260 + 40} ${860 + (i % 2) * 60} q 40 -14 80 0 t 80 0`} stroke="#7A9A8A" strokeWidth={6} fill="none" />)}
    {children}
  </Stage>
);

/** Inside the garderobe: thick stone walls, a stone seat with a hole, a slit window, clothes hanging. */
export const Garderobe: React.FC<View & Kids & { cloaks?: boolean; moths?: number }> = ({ cloaks, moths = 0, children, ...v }) => (
  <Stage mood={v.mood ?? "cold"} from={v.from} to={v.to} glow={[[960, 260, 260, "#E8F0F8", 0.5]]}>
    <rect width={1920} height={1080} fill={P.stone} />
    {Array.from({ length: 12 }).map((_, r) => Array.from({ length: 8 }).map((_, c) => (
      <rect key={`${r}${c}`} x={c * 260 - (r % 2) * 130} y={r * 90} width={260} height={90} fill="none" stroke={P.stoneD} strokeWidth={4} />
    )))}
    <path d="M 930 120 H 990 V 400 H 930 Z" fill="#E8F0F8" {...out} />
    <rect x={560} y={640} width={800} height={440} fill={P.stoneL} {...out} />
    <rect x={540} y={610} width={840} height={50} fill="#C9C2B4" {...out} />
    <ellipse cx={960} cy={636} rx={110} ry={18} fill="#1A1A1E" />
    {cloaks ? (
      <g>
        <Cloak x={260} y={220} s={1} />
        <Cloak x={1640} y={240} s={0.95} c="#2F5A6A" />
      </g>
    ) : null}
    {Array.from({ length: Math.round(moths * 4) }).map((_, i) => <Moth key={i} x={160 + (i % 2) * 200 + Math.floor(i / 2) * 1400} y={300 + i * 90} s={1.6} seed={i * 3} />)}
    {children}
  </Stage>
);

/* ------------------------- towns ------------------------- */

/** Candlelit bedroom at night; pot = chamber pot pulled from under the bed (0..1). */
export const Bedroom: React.FC<View & Kids & { pot?: number }> = ({ pot = 0, children, ...v }) => (
  <Stage mood={v.mood ?? "night"} from={v.from} to={v.to} glow={[[1500, 520, 300, P.lamp, 0.7]]}>
    <rect width={1920} height={1080} fill="#4A3A3A" />
    {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M ${i * 200} 0 V 760`} stroke="#3A2C2C" strokeWidth={8} />)}
    <rect x={300} y={140} width={260} height={300} fill="#1E2A4A" {...out} />
    <path d="M 430 140 V 440 M 300 290 H 560" stroke={T.ink} strokeWidth={8} />
    <circle cx={480} cy={210} r={24} fill="#E8E4D0" />
    <rect y={760} width={1920} height={320} fill="#5E4632" {...out} />
    <rect x={620} y={420} width={80} height={460} fill={P.woodD} {...out} />
    <rect x={620} y={560} width={760} height={200} fill="#E9E0CA" {...out} />
    <rect x={620} y={520} width={760} height={80} fill="#9A3A3A" {...out} />
    <rect x={620} y={760} width={760} height={50} fill={P.woodD} {...out} />
    <rect x={1300} y={500} width={80} height={380} fill={P.woodD} {...out} />
    <rect x={620} y={810} width={760} height={70} fill="#2A1E16" />
    <Pot x={900 + pot * 160} y={900 + pot * 70} s={0.75} />
    {/* candle */}
    <rect x={1460} y={620} width={90} height={140} fill={P.woodD} {...out} />
    <rect x={1490} y={540} width={30} height={80} fill="#F4ECD8" {...out} strokeWidth={5} />
    <ellipse cx={1505} cy={520} rx={10} ry={20} fill="#FF9A3A" />
    {children}
  </Stage>
);

/** Town backyard with a cesspit; open = lid off. */
export const Yard: React.FC<View & Kids & { open?: boolean; night?: boolean; full?: number }> = ({ open, night, full = 0.6, children, ...v }) => (
  <Stage mood={v.mood ?? (night ? "dark" : "sepia")} from={v.from} to={v.to} glow={night ? [[700, 620, 260, P.lamp, 0.6], [1300, 600, 240, P.lamp, 0.55]] : []}>
    <rect width={1920} height={1080} fill={night ? P.nightD : "#D8CCAA"} />
    {[[0, 600], [620, 520], [1240, 680]].map(([x, w], i) => (
      <g key={i}>
        <rect x={x} y={120 + i * 30} width={w} height={500} fill={night ? "#3A3634" : "#C9B490"} {...out} />
        {Array.from({ length: 5 }).map((_, k) => <path key={k} d={`M ${x + k * (w / 5)} ${120 + i * 30} V ${620}`} stroke={night ? "#2A2624" : "#5A3E22"} strokeWidth={14} />)}
        <path d={`M ${x} ${120 + i * 30} H ${x + w} M ${x} ${370 + i * 15} H ${x + w}`} stroke={night ? "#2A2624" : "#5A3E22"} strokeWidth={14} />
        <rect x={x + w / 2 - 40} y={240 + i * 30} width={80} height={90} fill={night ? "#2A3048" : "#5A4A3A"} {...out} strokeWidth={4} />
      </g>
    ))}
    <rect y={620} width={1920} height={460} fill={night ? "#2A2824" : "#9A8A68"} {...out} />
    <ellipse cx={960} cy={840} rx={380} ry={90} fill="#2A2018" {...out} />
    {open ? <ellipse cx={960} cy={850} rx={330} ry={70} fill={P.sludge} opacity={0.4 + full * 0.6} /> : (
      <g>
        {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={600 + i * 120} y={770} width={110} height={150} fill={P.wood} {...out} strokeWidth={5} />)}
      </g>
    )}
    {children}
  </Stage>
);

/** Lantern-lit cart full of barrels, for the gong farmers. */
export const Cart: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 3 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {Array.from({ length: n }).map((_, i) => <Barrel key={i} x={-160 + i * 160} y={-120} s={0.8} />)}
      <rect x={-300} y={-130} width={600} height={60} fill={P.wood} {...out} />
      <path d="M 300 -100 H 520" stroke={T.ink} strokeWidth={14} />
      {[-200, 200].map((cx) => (
        <g key={cx} transform={`translate(${cx} -40) rotate(${f * 2})`}>
          <circle r={70} fill="none" stroke={T.ink} strokeWidth={14} />
          <circle r={70} fill="none" stroke={P.woodD} strokeWidth={6} />
          {[0, 60, 120].map((a) => <path key={a} d={`M ${Math.cos((a * Math.PI) / 180) * 70} ${Math.sin((a * Math.PI) / 180) * 70} L ${-Math.cos((a * Math.PI) / 180) * 70} ${-Math.sin((a * Math.PI) / 180) * 70}`} stroke={P.woodD} strokeWidth={8} />)}
        </g>
      ))}
    </g>
  );
};

/** Tudor street at night as the gong farmers' cart rolls out of town. */
export const NightStreet: React.FC<View & Kids & { roll?: number }> = ({ roll = 0, children, ...v }) => (
  <Stage mood={v.mood ?? "dark"} from={v.from} to={v.to} glow={[[600 + roll * 400, 640, 300, P.lamp, 0.65]]}>
    <rect width={1920} height={1080} fill={P.nightD} />
    <circle cx={1600} cy={140} r={40} fill="#E8E4D0" />
    {Array.from({ length: 6 }).map((_, i) => (
      <g key={i}>
        <rect x={i * 330} y={260 - (i % 2) * 40} width={320} height={520 + (i % 2) * 40} fill={i % 2 ? "#3A3634" : "#433E3A"} {...out} />
        <path d={`M ${i * 330 - 10} ${260 - (i % 2) * 40} L ${i * 330 + 160} ${150 - (i % 2) * 40} L ${i * 330 + 330} ${260 - (i % 2) * 40} Z`} fill="#2A2624" {...out} />
        {[0, 1, 2].map((k) => <path key={k} d={`M ${i * 330 + k * 106 + 50} ${270 - (i % 2) * 40} V 780`} stroke="#2A2624" strokeWidth={12} />)}
        <rect x={i * 330 + 120} y={380} width={70} height={80} fill={random(`w${i}`) > 0.7 ? "#B8903A" : "#1E2438"} {...out} strokeWidth={4} />
      </g>
    ))}
    <rect y={780} width={1920} height={300} fill="#24221E" {...out} />
    {Array.from({ length: 16 }).map((_, i) => <ellipse key={i} cx={i * 130} cy={860 + (i % 2) * 60} rx={46} ry={12} fill="#302C26" />)}
    <g transform={`translate(${roll * 400} 0)`}>
      <Cart x={760} y={940} s={0.9} />
      <Folk x={1300} y={1000} s={0.85} who="gong" pose="walk" flip item={<Lantern x={0} y={0} s={0.6} />} />
    </g>
    {children}
  </Stage>
);

/* ------------------------- Tudor flush ------------------------- */

/** Sepia diagram of Harington's 1596 flushing closet: cistern, valve, pipe, seat. flush 0..1. */
export const Harington: React.FC<View & Kids & { flush?: number; labels?: boolean }> = ({ flush = 0, labels = true, children, ...v }) => {
  const lvl = 1 - flush;
  return (
    <Stage mood={v.mood ?? "sepia"} from={v.from} to={v.to}>
      <rect width={1920} height={1080} fill={P.parch} />
      {Array.from({ length: 24 }).map((_, i) => <path key={i} d={`M 0 ${i * 48} H 1920`} stroke={P.parchD} strokeWidth={2} opacity={0.5} />)}
      {/* cistern */}
      <rect x={760} y={140} width={400} height={240} fill="#E9DCC0" {...out} />
      <rect x={772} y={152 + (1 - lvl) * 216} width={376} height={216 * lvl} fill={P.water} opacity={0.8} />
      {/* pipe and valve */}
      <path d="M 960 380 V 600" stroke={T.ink} strokeWidth={46} />
      <path d="M 960 380 V 600" stroke="#B8B0A0" strokeWidth={30} />
      {flush > 0 && flush < 1 ? <path d="M 960 390 V 600" stroke={P.water} strokeWidth={18} /> : null}
      <circle cx={960} cy={470} r={38} fill="#C9A043" {...out} />
      <path d={`M 960 470 L ${960 + 60 * Math.cos(flush * 1.5)} ${470 - 60 * Math.sin(flush * 1.5)}`} stroke={T.ink} strokeWidth={12} strokeLinecap="round" />
      {/* seat and bowl */}
      <path d="M 640 600 H 1280 V 680 H 640 Z" fill={P.wood} {...out} />
      <path d="M 760 680 H 1160 L 1100 900 H 820 Z" fill="#E9DCC0" {...out} />
      <ellipse cx={960} cy={640} rx={130} ry={22} fill="#2A2018" />
      <path d="M 960 900 V 1040" stroke={T.ink} strokeWidth={40} />
      <path d="M 960 900 V 1040" stroke="#B8B0A0" strokeWidth={24} />
      {labels ? (
        <g>
          <Txt x={1220} y={270} size={44} anchor="start">cistern</Txt>
          <Txt x={1020} y={485} size={44} anchor="start">valve</Txt>
          <Txt x={1200} y={800} size={44} anchor="start">bowl</Txt>
        </g>
      ) : null}
      {children}
    </Stage>
  );
};

/** A book with a title on the cover. */
export const Book: React.FC<{ x: number; y: number; s?: number; title?: string; sub?: string; c?: string }> = ({ x, y, s = 1, title = "AJAX", sub, c = "#7A3A2A" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-230} width={340} height={460} rx={10} fill={c} {...out} />
    <rect x={-150} y={-210} width={300} height={420} fill="none" stroke="#C9A043" strokeWidth={6} />
    <rect x={-170} y={-230} width={30} height={460} fill="#00000033" />
    <Txt x={0} y={-20} size={70} fill="#F1E2B8">{title}</Txt>
    {sub ? <Txt x={0} y={60} size={30} fill="#F1E2B8">{sub}</Txt> : null}
  </g>
);

/* ------------------------- S-bend ------------------------- */

/** Cumming's 1775 bent pipe: water sits in the bend and blocks smells rising from below. */
export const Bend: React.FC<View & Kids & { water?: number; smell?: number; blocked?: boolean }> = ({ water = 1, smell = 0, blocked = true, children, ...v }) => {
  const f = useCurrentFrame();
  const d = "M 760 120 V 480 Q 760 640 900 640 Q 1040 640 1040 520 Q 1040 400 1160 400 Q 1260 400 1260 520 V 1000";
  return (
    <Stage mood={v.mood ?? "sepia"} from={v.from} to={v.to}>
      <rect width={1920} height={1080} fill={P.parch} />
      {Array.from({ length: 24 }).map((_, i) => <path key={i} d={`M 0 ${i * 48} H 1920`} stroke={P.parchD} strokeWidth={2} opacity={0.5} />)}
      <path d={d} fill="none" stroke={T.ink} strokeWidth={130} strokeLinejoin="round" />
      <path d={d} fill="none" stroke="#C9C2B4" strokeWidth={104} strokeLinejoin="round" />
      {water > 0 ? (
        <g opacity={water}>
          <path d="M 760 520 Q 760 640 900 640 Q 1040 640 1040 520" fill="none" stroke={P.water} strokeWidth={96} />
          <path d="M 700 520 H 820 M 980 520 H 1100" stroke={P.waterL} strokeWidth={8} />
        </g>
      ) : null}
      {smell > 0
        ? Array.from({ length: 4 }).map((_, i) => {
            const t = ((f / 40 + i / 4) % 1);
            const yy = blocked ? 960 - t * 400 : 960 - t * 880;
            const xx = blocked ? 1260 - Math.max(0, t - 0.6) * 300 : yy > 520 ? 1260 : yy > 400 ? 1150 : 760;
            return <path key={i} d={`M ${xx - 30} ${yy} q 15 -30 0 -60 q -15 -30 0 -60`} stroke={P.fume} strokeWidth={14} fill="none" strokeLinecap="round" opacity={smell * (1 - t * 0.6)} />;
          })
        : null}
      {children}
    </Stage>
  );
};

/* ------------------------- Victorian London ------------------------- */

/** The Thames in 1858 with a gothic Parliament on the bank. dirty 0..1, stink fumes, low river, outfalls. */
export const Thames: React.FC<View & Kids & { dirty?: number; stink?: number; low?: boolean; pipes?: boolean; sun?: boolean }> = ({ dirty = 1, stink = 0, low, pipes, sun, children, ...v }) => {
  const f = useCurrentFrame();
  const top = low ? 820 : 760;
  const c = dirty > 0.5 ? P.thames : "#5A7A8A";
  return (
    <Stage mood={v.mood ?? "sepia"} from={v.from} to={v.to} glow={sun ? [[300, 160, 340, "#FFE8A0", 0.6]] : []}>
      <rect width={1920} height={1080} fill={P.sky1858} />
      {sun ? <circle cx={300} cy={160} r={80} fill="#FFF0C0" /> : null}
      {/* Parliament: long gothic front and a clock tower */}
      <rect x={760} y={420} width={1100} height={300} fill="#B8A478" {...out} />
      {Array.from({ length: 22 }).map((_, i) => <rect key={i} x={780 + i * 50} y={470} width={22} height={70} fill="#6A5A3E" />)}
      {Array.from({ length: 22 }).map((_, i) => <rect key={`b${i}`} x={780 + i * 50} y={580} width={22} height={70} fill="#6A5A3E" />)}
      {Array.from({ length: 23 }).map((_, i) => <path key={`p${i}`} d={`M ${770 + i * 50} 420 l 10 -40 l 10 40`} fill="#B8A478" {...out} strokeWidth={4} />)}
      <rect x={560} y={160} width={140} height={560} fill="#B8A478" {...out} />
      <rect x={540} y={260} width={180} height={150} fill="#C9B488" {...out} />
      <circle cx={630} cy={335} r={52} fill="#F4ECD8" {...out} />
      <path d="M 630 335 V 300 M 630 335 H 660" stroke={T.ink} strokeWidth={6} />
      <path d="M 550 160 L 630 40 L 710 160 Z" fill="#7A6A4A" {...out} />
      <rect x={1700} y={260} width={160} height={460} fill="#B8A478" {...out} />
      <path d="M 1690 260 L 1780 160 L 1870 260 Z" fill="#7A6A4A" {...out} />
      <rect y={700} width={1920} height={top - 700 + 20} fill="#8A7A58" {...out} />
      {pipes ? [200, 420].map((x) => (
        <g key={x}>
          <rect x={x - 40} y={top - 80} width={80} height={60} fill="#3A3A3A" {...out} />
          <path d={`M ${x} ${top - 20} V ${top + 30}`} stroke={P.sludge} strokeWidth={36} />
        </g>
      )) : null}
      <rect y={top} width={1920} height={1080 - top} fill={c} {...out} />
      {Array.from({ length: 10 }).map((_, i) => {
        const x = ((i * 220 + f * 2) % 2140) - 110;
        return <path key={i} d={`M ${x} ${top + 60 + (i % 3) * 70} q 30 -12 60 0 t 60 0`} stroke={dirty > 0.5 ? P.sludgeL : "#8AAABA"} strokeWidth={6} fill="none" />;
      })}
      {stink > 0 ? <Smoke x={960} y={top + 20} h={600} n={10} size={60} color={P.fume} o={0.45 * stink} drift={160} /> : null}
      {stink > 0 ? <Smoke x={400} y={top + 20} h={500} n={8} size={50} color={P.fume} o={0.4 * stink} drift={120} /> : null}
      {stink > 0 ? <Smoke x={1500} y={top + 20} h={500} n={8} size={50} color={P.fume} o={0.4 * stink} drift={120} /> : null}
      {children}
    </Stage>
  );
};

/** Inside the Commons: benches, tall windows, curtains (soak = curtains wet and dark). */
export const Commons: React.FC<View & Kids & { soak?: number }> = ({ soak = 0, children, ...v }) => {
  const cur = interpolate(soak, [0, 1], [0, 1]);
  return (
    <Stage mood={v.mood ?? "sepia"} from={v.from} to={v.to} glow={[[960, 260, 520, "#FFE8B0", 0.35]]}>
      <rect width={1920} height={1080} fill="#7A5A3A" />
      {[260, 760, 1260].map((x) => (
        <g key={x}>
          <path d={`M ${x} 560 V 180 Q ${x + 200} 40 ${x + 400} 180 V 560 Z`} fill="#D8D0A8" {...out} />
          <path d={`M ${x + 200} 80 V 560 M ${x} 360 H ${x + 400}`} stroke="#5A4A2E" strokeWidth={10} />
          <path d={`M ${x - 40} 120 Q ${x + 40} 360 ${x - 20} 640 H ${x + 90} Q ${x + 120} 360 ${x + 70} 120 Z`} fill={cur > 0.5 ? "#3A5A3A" : "#7A2A2A"} {...out} />
          <path d={`M ${x + 440} 120 Q ${x + 360} 360 ${x + 420} 640 H ${x + 310} Q ${x + 280} 360 ${x + 330} 120 Z`} fill={cur > 0.5 ? "#3A5A3A" : "#7A2A2A"} {...out} />
          {cur > 0.5 ? [x + 20, x + 380].map((dx) => <path key={dx} d={`M ${dx} 660 v 30`} stroke="#5A8A5A" strokeWidth={8} strokeLinecap="round" />) : null}
        </g>
      ))}
      <rect y={640} width={1920} height={440} fill="#5A3E26" {...out} />
      {[700, 830, 960].map((y, i) => <rect key={y} x={0} y={y} width={1920} height={70} fill={i % 2 ? "#3E5A3A" : "#4A6A44"} {...out} />)}
      {children}
    </Stage>
  );
};

/** Cutaway of a London house in the 1800s: flushing toilet -> old cesspit -> overflow toward the river. */
export const HouseCut: React.FC<View & Kids & { fill?: number; overflow?: number }> = ({ fill = 0.4, overflow = 0, children, ...v }) => {
  const f = useCurrentFrame();
  const lvl = 1000 - fill * 200;
  return (
    <Stage mood={v.mood ?? "sepia"} from={v.from} to={v.to}>
      <rect width={1920} height={1080} fill={P.sky1858} />
      <rect x={200} y={120} width={700} height={640} fill="#B8907A" {...out} />
      <path d="M 170 130 L 550 20 L 930 130 Z" fill="#5A4A44" {...out} />
      <path d="M 200 440 H 900" stroke={T.ink} strokeWidth={10} />
      {[[280, 200], [520, 200], [280, 520], [520, 520]].map(([x, y]) => <rect key={`${x}${y}`} x={x} y={y} width={180} height={160} fill="#E8D8B0" {...out} strokeWidth={5} />)}
      <path d="M 790 440 V 840 H 540" stroke={T.ink} strokeWidth={34} fill="none" />
      <path d="M 790 440 V 840 H 540" stroke="#9A9A9A" strokeWidth={20} fill="none" />
      <Loo x={790} y={440} s={0.3} flush={1} />
      <rect y={760} width={1920} height={320} fill="#7A6040" {...out} />
      <rect x={300} y={800} width={260} height={240} fill="#3A2A1E" {...out} />
      <rect x={306} y={lvl} width={248} height={1040 - lvl} fill={P.sludge} />
      {overflow > 0 ? (
        <g>
          <path d={`M 560 830 Q ${560 + overflow * 400} 860 ${560 + overflow * 900} 900`} stroke={P.sludge} strokeWidth={30} fill="none" strokeLinecap="round" />
          {Array.from({ length: 5 }).map((_, i) => <circle key={i} cx={600 + ((f * 6 + i * 180) % (overflow * 900 + 1))} cy={850 + i * 4} r={10} fill={P.sludgeL} />)}
        </g>
      ) : null}
      <rect x={1460} y={860} width={460} height={220} fill={P.thames} {...out} />
      <Txt x={1690} y={980} size={44} fill="#F4ECD8">THE THAMES</Txt>
      {children}
    </Stage>
  );
};

/** John Snow's map: streets of Soho, the Broad Street pump, death bars stacking up around it. n 0..1. */
export const SnowMap: React.FC<View & Kids & { n?: number; ring?: boolean }> = ({ n = 1, ring, children, ...v }) => {
  const f = useCurrentFrame();
  const bars = Array.from({ length: 60 }).map((_, i) => {
    const a = random(`a${i}`) * Math.PI * 2;
    const r = 60 + Math.pow(random(`r${i}`), 1.6) * 520;
    return [960 + Math.cos(a) * r * 1.3, 560 + Math.sin(a) * r * 0.75, 1 + Math.floor((1 - r / 600) * 5)] as const;
  });
  return (
    <Stage mood={v.mood ?? "sepia"} from={v.from} to={v.to}>
      <rect width={1920} height={1080} fill={P.parch} />
      {[180, 380, 560, 760, 940].map((y, i) => <path key={y} d={`M 0 ${y + (i % 2) * 20} L 1920 ${y - (i % 2) * 20}`} stroke="#FFFFFF" strokeWidth={46} />)}
      {[240, 560, 960, 1340, 1680].map((x, i) => <path key={x} d={`M ${x + (i % 2) * 30} 0 L ${x - (i % 2) * 30} 1080`} stroke="#FFFFFF" strokeWidth={46} />)}
      {[180, 380, 560, 760, 940].map((y, i) => <path key={`o${y}`} d={`M 0 ${y + (i % 2) * 20} L 1920 ${y - (i % 2) * 20}`} stroke={P.parchD} strokeWidth={4} />)}
      <Txt x={1640} y={545} size={34} fill="#6A5A3E">BROAD STREET</Txt>
      {bars.slice(0, Math.round(n * bars.length)).map(([x, y, k], i) => (
        <rect key={i} x={x - 9} y={y - k * 14} width={18} height={k * 14} fill={T.ink} />
      ))}
      <circle cx={960} cy={560} r={30} fill={P.red} {...out} />
      <Txt x={960} y={620} size={36} fill={P.red}>PUMP</Txt>
      {ring ? <circle cx={960} cy={560} r={140 + Math.sin(f / 6) * 10} fill="none" stroke={P.red} strokeWidth={12} strokeDasharray="30 20" /> : null}
      {children}
    </Stage>
  );
};

/** Bazalgette's brick sewer: a huge egg-shaped tunnel lit by lamps. */
export const Sewer: React.FC<View & Kids & { flow?: boolean }> = ({ flow = true, children, ...v }) => {
  const f = useCurrentFrame();
  return (
    <Stage mood={v.mood ?? "warm"} from={v.from} to={v.to} glow={[[420, 420, 260, P.lamp, 0.6], [1500, 420, 260, P.lamp, 0.6]]}>
      <rect width={1920} height={1080} fill="#2A1E16" />
      <path d="M 960 60 C 1560 60 1700 560 1500 900 Q 960 1120 420 900 C 220 560 360 60 960 60 Z" fill={P.brick} {...out} />
      {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M 960 60 C ${1560 - i * 30} ${60 + i * 50} ${1700 - i * 40} ${560} ${1500 - i * 30} 900`} stroke={P.brickD} strokeWidth={3} fill="none" opacity={0.0} />)}
      {Array.from({ length: 20 }).map((_, r) => <path key={`r${r}`} d={`M 300 ${100 + r * 44} H 1620`} stroke={P.brickD} strokeWidth={4} opacity={0.5} />)}
      <path d="M 960 200 C 1400 200 1500 560 1360 820 Q 960 960 560 820 C 420 560 520 200 960 200 Z" fill="#3A2A20" {...out} />
      <path d="M 560 820 Q 960 960 1360 820 L 1320 760 Q 960 860 600 760 Z" fill={flow ? "#6A6A4A" : "#3A2A20"} />
      {flow ? Array.from({ length: 6 }).map((_, i) => {
        const x = 640 + ((i * 140 + f * 4) % 640);
        return <path key={i} d={`M ${x} 800 q 20 -8 40 0 t 40 0`} stroke="#9A9A6A" strokeWidth={5} fill="none" />;
      }) : null}
      <Lantern x={420} y={460} s={0.8} />
      <Lantern x={1500} y={460} s={0.8} />
      {children}
    </Stage>
  );
};

/** Sanitation chain: water in -> toilet -> drains -> treatment. n = links lit. */
export const Chain: React.FC<{ n?: number; broken?: number }> = ({ n = 4, broken = -1 }) => {
  const f = useCurrentFrame();
  const items = ["Clean water in", "Toilet", "Drains", "Safe disposal"];
  return (
    <g>
      {items.map((t, i) => {
        const k = i < n ? ease(f, 4 + i * 8, 12) : 0.25;
        const x = 300 + i * 440;
        return (
          <g key={t} opacity={k}>
            <circle cx={x} cy={560} r={150} fill={broken === i ? "#E8D0C8" : T.paper} {...out} />
            {i < 3 ? <path d={`M ${x + 160} 560 H ${x + 280}`} stroke={broken === i || broken === i + 1 ? T.red : T.teal} strokeWidth={18} strokeDasharray={broken === i ? "20 16" : undefined} /> : null}
            {i === 0 ? <path d={`M ${x} 480 q -50 70 0 110 q 50 -40 0 -110`} fill={P.water} {...out} strokeWidth={5} /> : null}
            {i === 1 ? <Loo x={x} y={640} s={0.3} /> : null}
            {i === 2 ? <g><path d={`M ${x - 90} 520 H ${x + 90} M ${x - 90} 600 H ${x + 90}`} stroke={T.ink} strokeWidth={8} /><path d={`M ${x - 70} 560 h 140`} stroke={P.sludge} strokeWidth={20} /></g> : null}
            {i === 3 && broken !== 3 ? <path d={`M ${x - 70} 560 l 50 50 l 100 -110`} stroke={T.teal} strokeWidth={22} fill="none" strokeLinecap="round" /> : null}
            {broken === i ? <path d={`M ${x - 60} 500 l 120 120 M ${x + 60} 500 l -120 120`} stroke={T.red} strokeWidth={22} strokeLinecap="round" /> : null}
            <Txt x={x} y={770} size={46}>{t}</Txt>
          </g>
        );
      })}
    </g>
  );
};

/** World of homes: a crowd of little houses, some marked without a safe toilet. */
export const Globe: React.FC<{ frac?: number }> = ({ frac = 0.42 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <circle cx={960} cy={560} r={330} fill="#7AAAC8" {...out} />
      <path d="M 720 380 Q 820 300 900 380 T 1040 440 Q 1000 540 880 520 Q 780 560 720 480 Z" fill={P.green} {...out} strokeWidth={6} />
      <path d="M 1060 560 Q 1180 520 1220 620 Q 1180 760 1080 720 Q 1020 640 1060 560 Z" fill={P.green} {...out} strokeWidth={6} />
      <path d="M 700 600 Q 780 620 800 720 Q 740 800 690 720 Z" fill={P.green} {...out} strokeWidth={6} />
      {Array.from({ length: 40 }).map((_, i) => {
        const a = random(`g${i}`) * Math.PI * 2;
        const r = Math.sqrt(random(`h${i}`)) * 280;
        const bad = i < Math.round(frac * 40);
        return <circle key={i} cx={960 + Math.cos(a) * r} cy={560 + Math.sin(a) * r} r={12} fill={bad ? T.red : "#F4ECD8"} {...out} strokeWidth={4} opacity={ease(f, 4 + i, 8)} />;
      })}
    </g>
  );
};
