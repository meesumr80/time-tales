import React from "react";
import { random, useCurrentFrame } from "remotion";
import { ease } from "../../lib/anim";
import { Fire, Floor, Glow, Key, Mood, out, Smoke, Snow, Stage, Stone, T, useUid, Wind } from "../../timetales/kit";
import { Folk } from "../../timetales/Folk";
import { Txt } from "../castles/sets";

/*
 * TT12 sets: how ordinary people survived winter before central heating.
 * Grades: sleet-blue Dartmoor night outside; smoky amber firelight in the longhouse;
 * pale overcast moor for peat cutting; Tudor sepia for Harrison's village; warm
 * hearth-gold for the inglenook and settle; inky night with ember glows for bedtime;
 * terracotta and lamp-gold for the Roman villa; green daylight for the ruins today;
 * brown-and-orange 1970s lounge against a frosty blue bedroom.
 */

export const W = {
  stone: "#8E8A84",
  stoneD: "#6A6660",
  thatch: "#B8954A",
  thatchD: "#8A6A30",
  moor: "#6E7A5A",
  moorD: "#4E5A40",
  sky: "#3E4C6A",
  wood: "#7A5230",
  woodD: "#5E3E22",
  cow: "#8A5A3A",
  cowD: "#5E3A24",
  earth: "#6A5644",
  peat: "#4A3424",
  dung: "#8A7A4A",
  copper: "#C8783A",
  terra: "#C2683E",
  tile: "#B85A36",
  plaster: "#E8D2B0",
  mosaic: "#E9DCC0",
  orange: "#D9822B",
  brown: "#7A4A26",
  frost: "#DCEEFA",
};

type View = { from?: Key; to?: Key; mood?: Mood };
type Kids = { children?: React.ReactNode };

/* ------------------------- props ------------------------- */

/** Cow standing side-on, facing left. (x, y) = between the hooves. */
export const Cow: React.FC<{ x: number; y: number; s?: number; flip?: boolean; c?: string; breath?: boolean; seed?: number }> = ({ x, y, s = 1, flip, c = W.cow, breath = true, seed = 0 }) => {
  const f = useCurrentFrame() + seed * 17;
  const bob = Math.sin(f / 22) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={4} rx={240} ry={18} fill="#000" opacity={0.2} />
      {[-150, -95, 110, 165].map((lx, i) => (
        <g key={lx}>
          <rect x={lx - 19} y={-160} width={38} height={160} rx={15} fill={i % 2 ? W.cowD : c} {...out} />
          <rect x={lx - 21} y={-26} width={42} height={26} rx={8} fill="#3A2A20" {...out} strokeWidth={4} />
        </g>
      ))}
      <path d={`M 205 -270 q 56 40 30 ${140 + Math.sin(f / 10) * 12}`} stroke={T.ink} strokeWidth={18} fill="none" strokeLinecap="round" />
      <path d={`M 205 -270 q 56 40 30 ${140 + Math.sin(f / 10) * 12}`} stroke={c} strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d="M -195 -300 Q -205 -150 -150 -125 H 195 Q 235 -155 220 -285 Q 205 -335 105 -335 H -125 Q -185 -335 -195 -300 Z" fill={c} {...out} />
      <ellipse cx={30} cy={-250} rx={70} ry={50} fill="#F3ECDD" opacity={0.92} />
      <ellipse cx={150} cy={-200} rx={45} ry={38} fill="#F3ECDD" opacity={0.92} />
      <ellipse cx={95} cy={-122} rx={40} ry={16} fill="#E8A8A0" {...out} strokeWidth={4} />
      <g transform={`translate(-205 ${-285 + bob})`}>
        <ellipse cx={14} cy={-30} rx={36} ry={16} fill={W.cowD} {...out} strokeWidth={5} transform="rotate(-25 14 -30)" />
        <path d="M -40 -52 q -16 -40 10 -60 M 4 -54 q 18 -38 -4 -62" stroke={T.ink} strokeWidth={18} fill="none" strokeLinecap="round" />
        <path d="M -40 -52 q -16 -40 10 -60 M 4 -54 q 18 -38 -4 -62" stroke="#EDE2C8" strokeWidth={9} fill="none" strokeLinecap="round" />
        <path d="M -10 -55 Q 35 -62 35 -12 L 15 90 Q -5 120 -55 115 Q -92 110 -92 80 L -62 -28 Q -52 -56 -10 -55 Z" fill={c} {...out} />
        <ellipse cx={-52} cy={92} rx={50} ry={32} fill="#E8B8A0" {...out} />
        <circle cx={-68} cy={92} r={7} fill={T.ink} />
        <circle cx={-36} cy={94} r={7} fill={T.ink} />
        <circle cx={-28} cy={6} r={9} fill={T.ink} />
        <circle cx={-25} cy={3} r={3} fill="#FFF" />
        {breath
          ? [0, 1].map((i) => {
              const k = ((f + i * 30) % 60) / 60;
              return <circle key={i} cx={-110 - k * 90} cy={110 - k * 20} r={14 + k * 26} fill="#F2F2F2" opacity={0.55 * Math.sin(k * Math.PI)} />;
            })
          : null}
      </g>
    </g>
  );
};

/** Stack of cut peat turfs drying. */
export const Peat: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 4 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }).map((_, r) =>
      Array.from({ length: n - r }).map((_, c) => (
        <rect key={`${r}${c}`} x={-((n - r) * 70) / 2 + c * 70} y={-48 - r * 46} width={64} height={44} rx={8} fill={(r + c) % 2 ? W.peat : "#5A4030"} {...out} strokeWidth={4} />
      )),
    )}
  </g>
);

/** A flat cake of dried dung. */
export const Dung: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={80} ry={30} fill={W.dung} {...out} />
    <path d="M -50 -4 q 20 -12 40 0 q 20 12 46 -2" stroke="#6A5A34" strokeWidth={5} fill="none" />
    {[[-30, 10], [20, 8], [44, -8]].map(([a, b]) => <path key={a} d={`M ${a} ${b} l 18 -2`} stroke="#B8A86A" strokeWidth={4} />)}
  </g>
);

/** A bundle of brushwood tied with twine. */
export const Brush: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M -130 ${-10 + i * 4 - 18} L 130 ${-28 + i * 6}`} stroke={i % 2 ? "#6A4A2A" : "#8A6A3A"} strokeWidth={10} strokeLinecap="round" />)}
    <path d="M -20 -44 v 44 M 40 -46 v 46" stroke="#C8A86A" strokeWidth={12} />
  </g>
);

/** A copper warming pan on a long handle. glow 0..1 = embers inside. */
export const WarmingPan: React.FC<{ x: number; y: number; s?: number; rot?: number; glow?: number }> = ({ x, y, s = 1, rot = 0, glow = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <rect x={110} y={-14} width={420} height={28} rx={14} fill={W.wood} {...out} />
      <rect x={90} y={-20} width={50} height={40} rx={8} fill="#8A5A2A" {...out} />
      <circle cx={0} cy={0} r={110} fill={W.copper} {...out} />
      <circle cx={0} cy={0} r={86} fill="#D99A5A" {...out} strokeWidth={4} />
      {Array.from({ length: 14 }).map((_, i) => {
        const a = (i / 14) * Math.PI * 2;
        const r = i % 2 ? 54 : 30;
        return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r} r={6} fill={glow ? "#FF8A30" : "#5A3A22"} opacity={glow ? 0.6 + 0.4 * Math.sin(f / 5 + i) : 1} />;
      })}
      {glow ? <circle cx={0} cy={0} r={130} fill="#FF9A40" opacity={0.18 * glow} /> : null}
    </g>
  );
};

/** A brick (or stone) wrapped in cloth. warm 0..1 = heat lines. */
export const HotBrick: React.FC<{ x: number; y: number; s?: number; warm?: number; stone?: boolean }> = ({ x, y, s = 1, warm = 1, stone }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {stone ? <ellipse cx={0} cy={-50} rx={110} ry={56} fill="#9A948C" {...out} /> : <rect x={-110} y={-100} width={220} height={100} rx={10} fill="#A8553A" {...out} />}
      <path d="M -130 -40 Q -60 -120 0 -70 Q 60 -120 130 -40 L 120 6 H -120 Z" fill="#E8DCC0" {...out} />
      <path d="M -40 -84 l 40 30 l 40 -30" stroke="#C8B890" strokeWidth={6} fill="none" />
      {warm
        ? [0, 1, 2].map((i) => {
            const k = ((f + i * 14) % 42) / 42;
            return <path key={i} d={`M ${-50 + i * 50} ${-130 - k * 90} q 16 -20 0 -40 t 0 -40`} stroke="#F09A4A" strokeWidth={8} fill="none" strokeLinecap="round" opacity={warm * Math.sin(k * Math.PI)} />;
          })
        : null}
    </g>
  );
};

/** 1800s stoneware hot water bottle. */
export const StoneBottle: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -130 0 Q -150 -90 -100 -140 H 100 Q 150 -90 130 0 Z" fill="#D8C8A0" {...out} />
    <path d="M -100 -140 Q 0 -190 100 -140" fill="#8A6A44" {...out} />
    <rect x={-20} y={-200} width={40} height={50} rx={8} fill="#6A4A2E" {...out} />
    <path d="M -110 -60 H 110" stroke="#B8A880" strokeWidth={6} />
  </g>
);

/** Tall-backed wooden settle, side view. Back panel at x, seat to the right. */
export const SettleBench: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-40} y={-470} width={60} height={470} rx={10} fill={W.wood} {...out} />
    <rect x={-34} y={-450} width={10} height={420} fill={W.woodD} opacity={0.5} />
    <rect x={20} y={-200} width={300} height={34} rx={8} fill="#8A6238" {...out} />
    <rect x={290} y={-170} width={26} height={170} fill={W.woodD} {...out} />
    <rect x={20} y={-170} width={26} height={170} fill={W.woodD} {...out} />
    <rect x={20} y={-300} width={30} height={110} fill={W.wood} {...out} />
    <rect x={290} y={-290} width={30} height={100} rx={8} fill={W.wood} {...out} />
  </g>
);

/** Row of fireplaces for the hearth tax. blocked = indexes bricked up. */
export const HearthRow: React.FC<{ n: number; blocked?: number[]; counted?: number; y?: number }> = ({ n, blocked = [], counted = 0, y = 560 }) => {
  const f = useCurrentFrame();
  const gap = 1500 / n;
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const cx = 960 + (i - (n - 1) / 2) * gap;
        const b = blocked.includes(i);
        const c = i < counted;
        return (
          <g key={i} opacity={ease(f, 4 + i * 6, 10)}>
            <rect x={cx - 150} y={y - 160} width={300} height={300} rx={10} fill="#B8B2B8" {...out} />
            <path d={`M ${cx - 100} ${y + 140} V ${y - 40} Q ${cx - 100} ${y - 110} ${cx} ${y - 110} Q ${cx + 100} ${y - 110} ${cx + 100} ${y - 40} V ${y + 140} Z`} fill={b ? "#A8553A" : "#241A1A"} {...out} />
            {b
              ? Array.from({ length: 6 }).map((_, r) => <path key={r} d={`M ${cx - 100} ${y - 60 + r * 34} H ${cx + 100} M ${cx - 40 + (r % 2) * 40} ${y - 60 + r * 34} v 34`} stroke="#7A3A26" strokeWidth={4} />)
              : <Fire x={cx} y={y + 128} s={0.5} level={0.9} />}
            {c ? (
              <g>
                <circle cx={cx + 130} cy={y - 150} r={44} fill={T.gold} {...out} />
                <Txt x={cx + 130} y={y - 134} size={44}>{String(i + 1)}</Txt>
              </g>
            ) : null}
          </g>
        );
      })}
    </g>
  );
};

/** A house in cross-section: rooms 1 = open hall with a central fire, 2 = chimney and partition. */
export const HouseCut: React.FC<{ rooms?: 1 | 2; door?: number }> = ({ rooms = 1, door = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <path d="M 360 900 V 520 L 960 220 L 1560 520 V 900 Z" fill={W.plaster} {...out} />
      <path d="M 320 540 L 960 200 L 1600 540" fill="none" stroke={W.thatchD} strokeWidth={46} strokeLinecap="round" />
      <rect x={340} y={900} width={1240} height={30} fill={W.earth} {...out} />
      {rooms === 1 ? (
        <g>
          <Fire x={960} y={890} s={0.8} />
          <Smoke x={960} y={720} h={460} n={9} size={40} o={0.6} drift={120} color="#9A948C" />
          {[0, 1, 2, 3].map((i) => <Smoke key={i} x={500 + i * 300} y={520} h={160} n={4} size={40} o={0.35} drift={60} color="#9A948C" />)}
        </g>
      ) : (
        <g>
          <rect x={900} y={150} width={120} height={750} fill="#A8A2A8" {...out} />
          <Smoke x={960} y={140} h={220} n={6} size={30} o={0.6} color="#B8B2AC" />
          <path d="M 1020 900 V 760 Q 1020 700 1080 700 H 1110 V 900 Z" fill="#241A1A" {...out} />
          <Fire x={1066} y={890} s={0.4} />
          <rect x={1190} y={460} width={24} height={440} fill={W.wood} {...out} />
          <rect x={1214} y={720} width={90 * (1 - door) + 6} height={180} fill={W.woodD} {...out} />
          {[0, 1, 2].map((i) => {
            const k = ((f + i * 16) % 48) / 48;
            return <path key={i} d={`M ${1100 + i * 30} ${820 - k * 220} v -50 m -18 20 l 18 -20 l 18 20`} stroke="#E8522C" strokeWidth={10} fill="none" strokeLinecap="round" opacity={Math.sin(k * Math.PI)} />;
          })}
          <rect x={360} y={520} width={540} height={380} fill="#3E4C6A" opacity={0.25} />
        </g>
      )}
    </g>
  );
};

/** Box-flue tile with hot air rising. */
const Flue: React.FC<{ x: number; top: number; bottom: number; on?: boolean }> = ({ x, top, bottom, on = true }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={x - 34} y={top} width={68} height={bottom - top} fill="#7A3A26" {...out} />
      {Array.from({ length: Math.floor((bottom - top) / 80) }).map((_, i) => <path key={i} d={`M ${x - 34} ${top + i * 80} H ${x + 34}`} stroke={T.ink} strokeWidth={4} />)}
      {on
        ? [0, 1].map((i) => {
            const k = ((f + i * 24) % 48) / 48;
            const py = bottom - k * (bottom - top);
            return <path key={i} d={`M ${x} ${py} v -40 m -14 14 l 14 -14 l 14 14`} stroke="#FFB060" strokeWidth={8} fill="none" strokeLinecap="round" opacity={Math.sin(k * Math.PI)} />;
          })
        : null}
    </g>
  );
};

/* ------------------------- sets ------------------------- */

/** Dartmoor longhouse outside in a sleet storm. */
export const Moor: React.FC<View & Kids & { smoke?: boolean; sleet?: number; night?: boolean }> = ({ smoke = true, sleet = 1, night = true, children, ...v }) => (
  <Stage mood={v.mood ?? (night ? "night" : "cold")} from={v.from} to={v.to} glow={[[820, 640, 150, "#FFB860", 0.55]]}>
    <rect width={1920} height={1080} fill={night ? "#4E5C7A" : "#9AAAC0"} />
    <path d="M 0 520 Q 300 380 640 440 T 1300 400 T 1920 450 V 1080 H 0 Z" fill="#5E6A58" {...out} />
    <path d="M 1300 400 q 80 -60 160 -40 l 30 30 l -60 10 Z" fill="#7A7A74" {...out} />
    <path d="M 0 620 Q 500 560 1000 600 T 1920 580 V 1080 H 0 Z" fill={W.moor} />
    <rect x={380} y={560} width={1180} height={290} fill={W.stone} {...out} />
    <Stone x={384} y={564} w={1172} h={282} color={W.stone} line={W.stoneD} scale={0.5} />
    <path d="M 330 590 Q 360 420 540 360 H 1400 Q 1580 420 1610 590 Z" fill={W.thatch} {...out} />
    {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M ${420 + i * 72} 380 q -8 100 -26 200`} stroke={W.thatchD} strokeWidth={5} fill="none" />)}
    <path d="M 760 850 V 700 Q 760 660 820 660 Q 880 660 880 700 V 850 Z" fill="#4A3222" {...out} />
    <rect x={520} y={640} width={90} height={80} fill="#FFC870" {...out} />
    <path d="M 1260 850 V 680 H 1420 V 850 Z" fill="#3A2A1E" {...out} />
    <path d="M 1290 700 h 100 M 1290 740 h 100" stroke="#5A4232" strokeWidth={8} />
    {smoke ? <Smoke x={760} y={380} h={280} n={8} size={40} o={0.55} drift={160} color="#C8C4BE" /> : null}
    <path d="M 0 850 H 1920 V 1080 H 0 Z" fill={W.moorD} {...out} />
    {Array.from({ length: 24 }).map((_, i) => <path key={i} d={`M ${random(`g${i}`) * 1920} ${880 + random(`h${i}`) * 180} q 10 -30 24 -40`} stroke="#7A8A5A" strokeWidth={8} strokeLinecap="round" fill="none" />)}
    <Snow n={Math.round(140 * sleet)} speed={11} wind={7} r={3} />
    <Wind x={1800} y={300} dx={-700} n={3} gap={90} />
    {children}
  </Stage>
);

/** Inside the longhouse: central fire, smoky roof, low wall, cows in the byre. */
export const Longhouse: React.FC<View & Kids & { cows?: number; level?: number; smoke?: number; family?: boolean; hole?: boolean; black?: boolean; heat?: boolean; pot?: boolean }> = ({ cows = 2, level = 1, smoke = 0.6, family = true, hole = true, black, heat, pot, children, ...v }) => {
  const f = useCurrentFrame();
  const g: Glow[] = [[760, 820, 640 * Math.max(0.4, level), "#FF9A40", 0.35 + 0.45 * level]];
  return (
    <Stage mood={v.mood ?? "fire"} from={v.from} to={v.to} glow={g}>
      <Stone color="#9A928A" line="#7A726A" />
      <path d="M 0 0 H 1920 V 250 Q 960 120 0 250 Z" fill={black ? "#2A201A" : "#4A3628"} />
      {[180, 560, 960, 1360, 1740].map((x) => <rect key={x} x={x - 20} y={0} width={40} height={300} fill={black ? "#1E1612" : W.woodD} {...out} />)}
      <path d="M -20 250 Q 960 110 1940 250" fill="none" stroke={T.ink} strokeWidth={44} />
      <path d="M -20 250 Q 960 110 1940 250" fill="none" stroke={black ? "#2A201A" : W.wood} strokeWidth={30} />
      {hole ? (
        <g>
          <rect x={690} y={0} width={140} height={96} fill="#26345A" {...out} />
          <Snow n={10} x={700} y={0} w={120} h={96} speed={5} wind={3} r={3} />
        </g>
      ) : null}
      <Floor y={860} color={W.earth} line="#55463A" rushes />
      {cows ? (
        <g>
          <rect x={1220} y={300} width={700} height={560} fill="#2E2620" opacity={0.6} />
          {cows > 1 ? <Cow x={1760} y={840} s={0.95} seed={2} c="#6E4A30" /> : null}
          <Cow x={1500} y={850} s={1.05} />
          <rect x={1210} y={680} width={710} height={180} fill="#A49C94" {...out} />
          {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M ${1210 + i * 120} 680 v 180 M ${1210} ${740 + (i % 2) * 60} H 1920`} stroke="#7A726A" strokeWidth={4} opacity={0.6} />)}
        </g>
      ) : null}
      {family ? (
        <g>
          <Folk x={420} y={950} s={0.92} who="peasant" pose="sit" expr="smile" seed={2} />
          <Folk x={560} y={960} s={0.78} who="child" pose="sit" expr="ok" seed={5} />
          <Folk x={1030} y={950} s={0.92} who="servant" pose="sit" expr="ok" flip seed={3} />
        </g>
      ) : null}
      <Fire x={760} y={930} s={1.25} level={level} />
      {pot ? (
        <g>
          <path d="M 640 560 L 760 470 L 880 560" stroke={T.ink} strokeWidth={14} fill="none" />
          <path d="M 760 470 V 760" stroke={T.ink} strokeWidth={8} />
          <path d="M 690 760 Q 690 860 760 860 Q 830 860 830 760 Z" fill="#3A3634" {...out} />
        </g>
      ) : null}
      {smoke ? <Smoke x={760} y={760} h={720} n={10} size={44 + smoke * 30} o={smoke} drift={110} color="#B5AFA8" /> : null}
      {heat
        ? [0, 1, 2].map((i) => {
            const k = ((f + i * 16) % 48) / 48;
            return <path key={i} d={`M ${1340 - k * 260} ${560 + i * 50} h -60 m 20 -18 l -20 18 l 20 18`} stroke="#F09A4A" strokeWidth={12} fill="none" strokeLinecap="round" opacity={Math.sin(k * Math.PI)} />;
          })
        : null}
      {children}
    </Stage>
  );
};

/** Open moor in daylight: peat stacks drying, a turf spade. */
export const PeatBank: React.FC<View & Kids & { dung?: boolean }> = ({ dung, children, ...v }) => (
  <Stage mood={v.mood ?? "cold"} from={v.from} to={v.to}>
    <rect width={1920} height={1080} fill="#B8C4CE" />
    <path d="M 0 460 Q 500 380 1000 440 T 1920 420 V 1080 H 0 Z" fill="#7A8A66" {...out} />
    <path d="M 0 700 Q 600 640 1200 680 T 1920 660 V 1080 H 0 Z" fill={W.moor} {...out} />
    <path d="M 120 800 H 1100 V 860 H 120 Z" fill={W.peat} {...out} />
    {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M ${160 + i * 120} 800 v 60`} stroke="#2A1E14" strokeWidth={5} />)}
    <Peat x={1300} y={820} s={1.1} n={4} />
    <Peat x={1660} y={790} s={0.8} n={3} />
    <Peat x={520} y={740} s={0.6} n={3} />
    {dung ? <g><Dung x={1500} y={980} s={1.1} /><Dung x={1700} y={1000} s={0.9} /><Dung x={1320} y={1010} s={0.8} /></g> : null}
    {children}
  </Stage>
);

/** A Tudor village street; chim = how many cottages have a chimney. */
export const Village: React.FC<View & Kids & { chim?: number }> = ({ chim = 0, children, ...v }) => (
  <Stage mood={v.mood ?? "sepia"} from={v.from} to={v.to}>
    <rect width={1920} height={1080} fill="#D8DEE4" />
    <path d="M 0 640 Q 960 560 1920 640 V 1080 H 0 Z" fill="#9AA27A" />
    {[0, 1, 2, 3, 4].map((i) => {
      const x = 120 + i * 360;
      const has = i < chim;
      return (
        <g key={i}>
          <rect x={x} y={560} width={300} height={260} fill={i % 2 ? "#E8D8B8" : "#DCC8A0"} {...out} />
          {[0, 1, 2].map((j) => <path key={j} d={`M ${x + 20 + j * 120} 560 V 820`} stroke={W.woodD} strokeWidth={10} />)}
          <path d={`M ${x - 30} 580 L ${x + 150} 410 L ${x + 330} 580 Z`} fill={W.thatch} {...out} />
          <rect x={x + 120} y={700} width={64} height={120} fill={W.woodD} {...out} />
          {has ? (
            <g>
              <rect x={x + 220} y={380} width={56} height={150} fill="#A8553A" {...out} />
              <Smoke x={x + 248} y={370} h={240} n={6} size={22} o={0.55} color="#B8B2AC" />
            </g>
          ) : <Smoke x={x + 150} y={470} h={200} n={6} size={36} o={0.45} drift={90} color="#A8A29C" />}
        </g>
      );
    })}
    <rect y={820} width={1920} height={260} fill="#B89A6A" {...out} />
    {children}
  </Stage>
);

/** A huge wall fireplace you can sit inside. */
export const Inglenook: React.FC<View & Kids & { people?: boolean }> = ({ people = true, children, ...v }) => (
  <Stage mood={v.mood ?? "warm"} from={v.from} to={v.to} glow={[[960, 820, 620, "#FF9A40", 0.6]]}>
    <rect width={1920} height={1080} fill={W.plaster} />
    {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={i * 340 - 20} y={0} width={36} height={1080} fill={W.woodD} opacity={0.85} />)}
    <rect x={340} y={300} width={1240} height={600} fill="#A8A2A8" {...out} />
    <rect x={420} y={400} width={1080} height={500} fill="#2A1E1C" {...out} />
    <rect x={300} y={300} width={1320} height={110} rx={10} fill={W.wood} {...out} />
    <path d="M 330 330 H 1590" stroke={W.woodD} strokeWidth={8} />
    <Floor y={900} color="#8A7A6A" line="#6E6052" />
    {people ? (
      <g>
        <rect x={430} y={760} width={260} height={50} fill={W.wood} {...out} />
        <rect x={1230} y={760} width={260} height={50} fill={W.wood} {...out} />
        <Folk x={560} y={860} s={0.8} who="peasant" pose="sit" expr="smile" seed={2} />
        <Folk x={1360} y={860} s={0.8} who="farmer" pose="sit" expr="smile" flip seed={4} />
      </g>
    ) : null}
    <Fire x={960} y={890} s={1.3} />
    <path d="M 860 420 L 960 520 L 1060 420" stroke={T.ink} strokeWidth={10} fill="none" />
    <path d="M 900 600 Q 900 680 960 680 Q 1020 680 1020 600 Z" fill="#3A3634" {...out} />
    <path d="M 960 520 V 600" stroke={T.ink} strokeWidth={8} />
    {children}
  </Stage>
);

/** A settle bench between the door (left) and the fire (right). block 0..1 stops the draught. */
export const Settle: React.FC<View & Kids & { block?: number; people?: boolean; bench?: boolean }> = ({ block = 1, people = true, bench = true, children, ...v }) => {
  const id = useUid("settle");
  const stop = 700 + (1 - block) * 1200;
  return (
    <Stage mood={v.mood ?? "warm"} from={v.from} to={v.to} glow={[[1700, 800, 520, "#FF9A40", 0.6]]}>
      <rect width={1920} height={1080} fill={W.plaster} />
      {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={i * 340 + 120} y={0} width={36} height={1080} fill={W.woodD} opacity={0.85} />)}
      <rect x={80} y={360} width={260} height={500} fill="#4E5C7A" {...out} />
      <path d="M 80 360 h 120 v 500 h -120 Z" fill={W.woodD} {...out} transform="skewY(8)" />
      <Snow n={16} x={210} y={380} w={120} h={460} speed={3} wind={2} r={3} />
      <Floor y={860} color="#8A7A6A" line="#6E6052" />
      <path d="M 1560 860 V 560 H 1920 V 860 Z" fill="#2A1E1C" {...out} />
      <Fire x={1760} y={850} s={0.9} />
      <clipPath id={id}><rect x={0} y={0} width={stop} height={1080} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <Wind x={340} y={520} dx={1500} n={4} gap={80} color="#4F7FBF" />
      </g>
      {bench ? <SettleBench x={760} y={860} s={1.05} /> : null}
      {people && bench ? (
        <g>
          <Folk x={930} y={850} s={0.85} who="farmW" pose="sit" expr="smile" seed={2} />
          <Folk x={1090} y={850} s={0.85} who="farmer" pose="sit" expr="smile" seed={3} />
        </g>
      ) : null}
      {children}
    </Stage>
  );
};

/** A cold bedroom at night. Window frost, one candle. */
export const Chamber: React.FC<View & Kids & { frost?: number; candle?: boolean }> = ({ frost = 0.6, candle = true, children, ...v }) => (
  <Stage mood={v.mood ?? "night"} from={v.from} to={v.to} glow={candle ? [[300, 600, 360, "#FFC060", 0.7]] : []}>
    <rect width={1920} height={1080} fill="#9A8A78" />
    {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={i * 340 + 60} y={0} width={36} height={1080} fill={W.woodD} opacity={0.7} />)}
    <rect x={1500} y={200} width={260} height={300} fill="#26345A" {...out} strokeWidth={14} />
    <Snow n={14} x={1510} y={210} w={240} h={280} speed={2} r={3} />
    <rect x={1500} y={200} width={260} height={300} fill={W.frost} opacity={0.45 * frost} />
    {frost ? [0, 1, 2, 3].map((i) => <path key={i} d={`M ${1500 + i * 70} 500 l 20 -60 l 20 30 l 16 -50`} stroke="#FFF" strokeWidth={4} fill="none" opacity={frost} />) : null}
    <path d="M 1630 200 V 500 M 1500 350 H 1760" stroke="#5E3E22" strokeWidth={12} />
    <Floor y={880} color="#6E5A48" line="#5A4838" />
    {candle ? (
      <g>
        <rect x={240} y={640} width={120} height={240} fill={W.woodD} {...out} />
        <rect x={290} y={570} width={20} height={70} fill="#F3E6C4" {...out} strokeWidth={4} />
        <path d="M 292 566 Q 300 520 308 566 Z" fill="#FFC04A" stroke={T.red} strokeWidth={3} />
      </g>
    ) : null}
    {children}
  </Stage>
);

/** Roman villa room with a cutaway hypocaust. */
export const Villa: React.FC<View & Kids & { cut?: number; air?: boolean; walls?: boolean; stoker?: boolean; snow?: boolean; level?: number }> = ({ cut = 1, air = true, walls = true, stoker, snow = true, level = 1, children, ...v }) => {
  const f = useCurrentFrame();
  return (
    <Stage mood={v.mood ?? "warm"} from={v.from} to={v.to} glow={[[150, 840, 260, "#FF8A30", 0.7 * level], [960, 640, 700, "#FFB060", 0.25 * level]]}>
      <rect width={1920} height={1080} fill="#2A2020" />
      <rect x={280} y={0} width={1640} height={640} fill={W.plaster} />
      <rect x={280} y={420} width={1640} height={220} fill={W.terra} opacity={0.75} />
      <path d="M 280 420 H 1920" stroke={T.ink} strokeWidth={6} />
      {[560, 880, 1200].map((x) => <rect key={x} x={x} y={120} width={220} height={240} fill="none" stroke={W.terra} strokeWidth={10} />)}
      <rect x={1440} y={130} width={260} height={250} fill="#9AB8D8" {...out} strokeWidth={14} />
      {snow ? <Snow n={16} x={1450} y={140} w={240} h={230} speed={2} r={4} /> : null}
      <path d="M 1570 130 V 380" stroke={T.ink} strokeWidth={10} />
      {walls ? <Flue x={1820} top={100} bottom={640} on={air} /> : null}
      <rect x={260} y={640} width={1660} height={50} fill={W.mosaic} {...out} />
      {Array.from({ length: 26 }).map((_, i) => <rect key={i} x={290 + i * 62} y={652} width={26} height={26} fill={i % 3 ? "#2F6F6A" : W.terra} />)}
      <g opacity={cut}>
        <rect x={260} y={690} width={1660} height={240} fill="#3A2A22" />
        {Array.from({ length: 13 }).map((_, i) => (
          <g key={i}>
            {Array.from({ length: 6 }).map((_, j) => <rect key={j} x={350 + i * 122} y={690 + j * 40} width={56} height={40} fill={j % 2 ? "#A85A36" : W.tile} {...out} strokeWidth={4} />)}
          </g>
        ))}
        {air
          ? Array.from({ length: 5 }).map((_, i) => {
              const k = ((f * 1.2 + i * 40) % 200) / 200;
              return <path key={i} d={`M ${300 + k * 1500} ${760 + (i % 3) * 50} h 70 m -22 -20 l 22 20 l -22 20`} stroke="#FF9A40" strokeWidth={10} fill="none" strokeLinecap="round" opacity={Math.sin(k * Math.PI)} />;
            })
          : null}
      </g>
      <rect x={0} y={930} width={1920} height={150} fill="#4A3A2E" {...out} />
      <rect x={0} y={560} width={280} height={370} fill="#8E8A84" {...out} />
      <path d="M 60 930 V 800 Q 60 740 140 740 Q 220 740 220 800 V 930 Z" fill="#1A1210" {...out} />
      <Fire x={140} y={920} s={0.55} level={level} />
      {stoker ? <Folk x={120} y={1060} s={0.8} who="worker" pose="poke" expr="worry" flip seed={6} /> : null}
      {children}
    </Stage>
  );
};

/** Villa ruins today: rows of tile stacks in the grass. abandoned = dusk, no visitors. */
export const Ruins: React.FC<View & Kids & { abandoned?: boolean }> = ({ abandoned, children, ...v }) => (
  <Stage mood={v.mood ?? (abandoned ? "dusk" : "day")} from={v.from} to={v.to}>
    <rect width={1920} height={1080} fill={abandoned ? "#C8A898" : "#BFDDEE"} />
    <path d="M 0 480 Q 400 400 900 450 T 1920 430 V 1080 H 0 Z" fill="#6E8A4E" />
    <path d="M 0 560 H 1920 V 1080 H 0 Z" fill="#7E9A5A" {...out} />
    <path d="M 200 640 H 1720 V 960 H 200 Z" fill="#8A7A64" {...out} />
    {Array.from({ length: 5 }).map((_, r) =>
      Array.from({ length: 11 }).map((_, c) => (
        <g key={`${r}${c}`}>
          {Array.from({ length: abandoned ? 1 + ((r + c) % 3) : 3 }).map((_, j) => (
            <rect key={j} x={270 + c * 132} y={700 + r * 56 - j * 14} width={60} height={14} fill={j % 2 ? "#A85A36" : W.tile} stroke={T.ink} strokeWidth={3} />
          ))}
        </g>
      )),
    )}
    <path d="M 200 640 V 560 H 600 V 640 M 1320 640 V 580 H 1720 V 640" fill="#A8A098" {...out} />
    {abandoned ? Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M ${200 + random(`w${i}`) * 1520} ${660 + random(`v${i}`) * 300} q 6 -30 20 -44`} stroke="#5E7A3A" strokeWidth={8} strokeLinecap="round" fill="none" />) : null}
    {children}
  </Stage>
);

/** Iron Age roundhouse in winter, smoke seeping through the thatch. */
export const Roundhouse: React.FC<View & Kids> = ({ children, ...v }) => (
  <Stage mood={v.mood ?? "cold"} from={v.from} to={v.to} glow={[[960, 820, 140, "#FFB860", 0.5]]}>
    <rect width={1920} height={1080} fill="#AFC0D4" />
    <path d="M 0 600 Q 960 520 1920 600 V 1080 H 0 Z" fill="#E8EEF4" />
    <rect x={620} y={640} width={680} height={240} rx={20} fill="#B89A6A" {...out} />
    <path d="M 560 670 L 960 260 L 1360 670 Z" fill={W.thatch} {...out} />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M 960 270 L ${600 + i * 66} 660`} stroke={W.thatchD} strokeWidth={4} />)}
    <path d="M 890 880 V 760 Q 890 720 960 720 Q 1030 720 1030 760 V 880 Z" fill="#3A2A1E" {...out} />
    {[0, 1, 2].map((i) => <Smoke key={i} x={800 + i * 160} y={460 + (i % 2) * 40} h={220} n={4} size={30} o={0.4} drift={50} color="#C8C4BE" />)}
    <rect y={880} width={1920} height={200} fill="#F0F4F8" {...out} />
    <Snow n={60} speed={2} />
    {children}
  </Stage>
);

/** 1970s: lounge with a small coal fire, or a frosty bedroom upstairs. */
export const Seventies: React.FC<View & Kids & { room?: "lounge" | "bedroom" }> = ({ room = "lounge", children, ...v }) => {
  const f = useCurrentFrame();
  const lounge = room === "lounge";
  return (
    <Stage mood={v.mood ?? (lounge ? "warm" : "cold")} from={v.from} to={v.to} glow={lounge ? [[960, 800, 420, "#FF9A40", 0.6]] : []}>
      <rect width={1920} height={1080} fill={lounge ? W.orange : "#C8B8A0"} />
      {Array.from({ length: 10 }).map((_, i) =>
        Array.from({ length: 6 }).map((_, j) => <circle key={`${i}${j}`} cx={100 + i * 200} cy={100 + j * 150} r={46} fill="none" stroke={lounge ? W.brown : "#9A8A74"} strokeWidth={10} opacity={0.5} />),
      )}
      <Floor y={880} color={lounge ? "#6A4A2A" : "#8A7A64"} line={lounge ? "#5A3A1E" : "#7A6A54"} />
      {lounge ? (
        <g>
          <rect x={720} y={460} width={480} height={420} fill="#B8A890" {...out} />
          <rect x={690} y={440} width={540} height={40} rx={6} fill="#8A6A44" {...out} />
          <path d="M 820 880 V 680 Q 820 620 960 620 Q 1100 620 1100 680 V 880 Z" fill="#1E1614" {...out} />
          <rect x={850} y={820} width={220} height={40} fill="#3A3634" {...out} />
          {Array.from({ length: 7 }).map((_, i) => <circle key={i} cx={870 + i * 30} cy={818 - (i % 2) * 10} r={18} fill="#2A2624" stroke="#FF7A30" strokeWidth={3} opacity={0.6 + 0.4 * Math.sin(f / 6 + i)} />)}
          <Fire x={960} y={812} s={0.4} logs={false} />
          <rect x={1340} y={620} width={300} height={260} rx={20} fill="#4A6A3A" {...out} />
          <rect x={300} y={600} width={300} height={220} rx={20} fill="#5A4A3A" {...out} />
          <rect x={330} y={630} width={240} height={160} rx={16} fill="#3A4A44" {...out} />
        </g>
      ) : (
        <g>
          <rect x={1300} y={240} width={380} height={340} fill="#5E7A9A" {...out} strokeWidth={14} />
          <rect x={1300} y={240} width={380} height={340} fill={W.frost} opacity={0.7} />
          {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${1320 + i * 40} 580 l 10 -${60 + (i % 3) * 30} l 14 20 l 10 -40`} stroke="#FFF" strokeWidth={4} fill="none" />)}
          <path d="M 1490 240 V 580 M 1300 410 H 1680" stroke="#F3ECDD" strokeWidth={12} />
        </g>
      )}
      {children}
    </Stage>
  );
};

/** One boiler, pipes to every room. warm = rooms heated (0..4). */
export const HeatHouse: React.FC<{ warm?: number }> = ({ warm = 4 }) => {
  const f = useCurrentFrame();
  const rooms: [number, number][] = [[560, 330], [1060, 330], [560, 640], [1060, 640]];
  return (
    <g transform="translate(96 190) scale(0.82)">
      <path d="M 460 950 V 280 L 960 80 L 1460 280 V 950 Z" fill={W.plaster} {...out} />
      <path d="M 460 590 H 1460 M 960 280 V 950" stroke={T.ink} strokeWidth={8} />
      {rooms.map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 60} y={y + 120} width={160} height={70} rx={10} fill={i < warm ? "#F4EEE4" : "#C8C0B4"} {...out} />
          {i < warm ? [0, 1].map((j) => {
            const k = ((f + j * 20) % 40) / 40;
            return <path key={j} d={`M ${x + j * 50} ${y + 110 - k * 60} q 12 -16 0 -32`} stroke="#F09A4A" strokeWidth={8} fill="none" strokeLinecap="round" opacity={Math.sin(k * Math.PI)} />;
          }) : null}
        </g>
      ))}
      <rect x={1180} y={800} width={160} height={140} rx={14} fill="#E8E2D8" {...out} />
      <circle cx={1260} cy={870} r={26} fill={T.red} {...out} />
      <path d={`M 1180 880 H 420 V 470 H 1460 M 420 780 H 1460`} stroke={T.red} strokeWidth={10} fill="none" opacity={0.85} />
    </g>
  );
};

export { Flue };
