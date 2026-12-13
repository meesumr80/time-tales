import React from "react";
import { random, useCurrentFrame } from "remotion";
import { ease } from "../../lib/anim";
import { Key, Mood, out, Smoke, Stage, T, useUid } from "../../timetales/kit";
import { Folk, Who } from "../../timetales/Folk";
import { Txt } from "../castles/sets";

/*
 * TT06 sets: telling time before clocks.
 * Each era has its own grade: golden Egypt, bright Rome and Athens, warm lamplit China,
 * candle-dark Wessex, blue sea, night monastery, smoky sepia 1840s Britain,
 * dusty noon 1883 America, and cool modern blue for today.
 */

export const K = {
  sky: "#A9D1E8",
  skyGrey: "#CBD2D0",
  skyGold: "#F4D9A0",
  sand: "#E2BE7E",
  sandD: "#C99A5A",
  nile: "#4F8FB0",
  palm: "#4E7A3A",
  stone: "#DCCCA6",
  stoneD: "#B8A47C",
  marble: "#EFE8D8",
  brick: "#A65A3E",
  brickD: "#7E4330",
  slate: "#4E5664",
  iron: "#3A3F48",
  grass: "#8DB06A",
  grassD: "#6E9050",
  wood: "#8A5A32",
  woodD: "#5E3E22",
  night: "#1E2A4A",
  sea: "#3E7090",
  seaD: "#2E5670",
  brass: "#D9A93E",
  glass: "#CFE6EE",
  lacquer: "#9A3A2E",
};

type View = { from?: Key; to?: Key; mood?: Mood };

/* ------------------------- small props ------------------------- */

/** Analog clock face. `two` adds a red second minute hand (local vs railway time). */
export const Face: React.FC<{ x: number; y: number; r?: number; h?: number; m?: number; spin?: number; rim?: string; face?: string; two?: number }> = ({ x, y, r = 120, h = 10, m = 0, spin = 0, rim = K.iron, face = T.cream, two }) => {
  const f = useCurrentFrame();
  const mm = m + f * spin;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r * 1.13} fill={rim} {...out} />
      <circle r={r} fill={face} {...out} strokeWidth={4} />
      {Array.from({ length: 60 }).map((_, i) =>
        i % 5 === 0 ? (
          <path key={i} d={`M 0 ${-r * 0.92} V ${-r * 0.74}`} stroke={T.ink} strokeWidth={Math.max(3, r * 0.06)} transform={`rotate(${i * 6})`} />
        ) : r > 80 ? (
          <path key={i} d={`M 0 ${-r * 0.92} V ${-r * 0.85}`} stroke={T.ink} strokeWidth={2} transform={`rotate(${i * 6})`} />
        ) : null,
      )}
      <path d={`M 0 ${r * 0.1} V ${-r * 0.5}`} stroke={T.ink} strokeWidth={r * 0.1} strokeLinecap="round" transform={`rotate(${(h % 12) * 30 + mm * 0.5})`} />
      {two !== undefined ? <path d={`M 0 ${r * 0.12} V ${-r * 0.8}`} stroke={T.red} strokeWidth={r * 0.06} strokeLinecap="round" transform={`rotate(${(two + f * spin) * 6})`} /> : null}
      <path d={`M 0 ${r * 0.12} V ${-r * 0.8}`} stroke={T.ink} strokeWidth={r * 0.065} strokeLinecap="round" transform={`rotate(${mm * 6})`} />
      <circle r={r * 0.08} fill={T.ink} />
    </g>
  );
};

/** Gold pocket watch with chain. */
export const Watch: React.FC<{ x: number; y: number; s?: number; h?: number; m?: number }> = ({ x, y, s = 1, h = 10, m = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 -190 C -60 -260 -140 -240 -170 -330" fill="none" stroke={K.brass} strokeWidth={10} strokeDasharray="14 8" />
    <circle cy={-196} r={20} fill="none" stroke={K.brass} strokeWidth={10} />
    <rect x={-24} y={-180} width={48} height={40} rx={10} fill={K.brass} {...out} strokeWidth={5} />
    <Face x={0} y={0} r={130} h={h} m={m} rim={K.brass} face="#FBF3DF" />
  </g>
);

export const Sun: React.FC<{ x: number; y: number; r?: number; o?: number }> = ({ x, y, r = 64, o = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y})`} opacity={o}>
      <g transform={`rotate(${f * 0.6})`}>
        {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M 0 ${-r - 18} V ${-r - 46}`} stroke="#F2B640" strokeWidth={12} strokeLinecap="round" transform={`rotate(${i * 30})`} />)}
      </g>
      <circle r={r} fill="#FFE08A" {...out} />
    </g>
  );
};

export const Cloud: React.FC<{ x: number; y: number; s?: number; color?: string }> = ({ x, y, s = 1, color = "#F4F1EA" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -180 40 C -220 40 -220 -30 -160 -30 C -150 -90 -60 -100 -30 -60 C 0 -120 110 -110 120 -40 C 190 -50 210 40 150 40 Z" fill={color} {...out} />
  </g>
);

const Stars: React.FC<{ n?: number; h?: number }> = ({ n = 50, h = 600 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => (
        <circle key={i} cx={random(`sx${i}`) * 1920} cy={random(`sy${i}`) * h} r={2 + random(`sr${i}`) * 3} fill="#FFF7E0" opacity={0.5 + 0.5 * Math.sin(f / 9 + i)} />
      ))}
    </g>
  );
};

/** Expanding sound rings (a bell ringing). */
export const Rings: React.FC<{ x: number; y: number; n?: number; r?: number; color?: string }> = ({ x, y, n = 3, r = 260, color = T.gold }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const k = ((f + (i * 40) / n) % 40) / 40;
        return <circle key={i} cx={x} cy={y} r={40 + k * r} fill="none" stroke={color} strokeWidth={10} opacity={(1 - k) * 0.8} />;
      })}
    </g>
  );
};

export const Bell: React.FC<{ x: number; y: number; s?: number; swing?: number; color?: string }> = ({ x, y, s = 1, swing = 0, color = "#C99A3A" }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(f / 6) * 24 * swing})`}>
      <path d="M -10 -10 h 20 v 30 h -20 Z" fill={K.iron} {...out} strokeWidth={4} />
      <path d="M -60 120 C -60 40 -50 20 0 20 C 50 20 60 40 60 120 L 80 140 H -80 Z" fill={color} {...out} />
      <circle cy={150} r={14} fill={K.iron} {...out} strokeWidth={4} />
    </g>
  );
};

/** Smartphone lock screen. */
export const Phone: React.FC<{ x: number; y: number; s?: number; t?: string; note?: string; hand?: boolean }> = ({ x, y, s = 1, t = "10:02", note, hand = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {hand ? <path d="M -190 120 C -250 260 -180 420 -60 520 H 240 C 270 400 230 240 170 120 Z" fill="#E2AE86" {...out} /> : null}
    <rect x={-160} y={-320} width={320} height={640} rx={50} fill="#1E2028" {...out} />
    <rect x={-140} y={-298} width={280} height={596} rx={36} fill="#36507A" />
    <path d="M -140 120 C -40 40 60 180 140 80 V 262 Q 140 298 104 298 H -104 Q -140 298 -140 262 Z" fill="#2B4166" />
    <rect x={-40} y={-288} width={80} height={18} rx={9} fill="#1E2028" />
    <Txt x={0} y={-130} size={110} fill={T.cream}>{t}</Txt>
    <Txt x={0} y={-74} size={30} fill="#CFE0F2">Monday</Txt>
    {note ? (
      <g>
        <rect x={-120} y={-20} width={240} height={80} rx={18} fill="#FFFFFF" opacity={0.25} />
        <Txt x={0} y={30} size={26} fill={T.cream}>{note}</Txt>
      </g>
    ) : null}
    {hand ? <path d="M -168 40 q -40 10 -40 50 q 0 40 50 40 h 40 v -90 Z" fill="#E2AE86" {...out} /> : null}
  </g>
);

/* ------------------------- railways ------------------------- */

const Wheel: React.FC<{ x: number; y: number; r: number; a: number }> = ({ x, y, r, a }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <circle r={r} fill="#2A2C32" {...out} />
    <circle r={r * 0.78} fill="#8A3A30" stroke={T.ink} strokeWidth={4} />
    {[0, 45, 90, 135].map((k) => <path key={k} d={`M ${-r * 0.78} 0 H ${r * 0.78}`} stroke={T.ink} strokeWidth={6} transform={`rotate(${k})`} />)}
    <circle r={r * 0.2} fill={K.brass} stroke={T.ink} strokeWidth={4} />
  </g>
);

/** Early steam locomotive with tender and carriages; feet on the rail at (x, y), faces right. */
export const Loco: React.FC<{ x: number; y: number; s?: number; flip?: boolean; run?: number; cars?: number; smoke?: boolean }> = ({ x, y, s = 1, flip, run = 0, cars = 2, smoke = true }) => {
  const f = useCurrentFrame();
  const a = f * run * 8;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {Array.from({ length: cars }).map((_, i) => (
        <g key={i} transform={`translate(${-560 - i * 470} 0)`}>
          <rect x={-200} y={-300} width={420} height={190} rx={18} fill={i % 2 ? "#C9A36A" : "#7A4A36"} {...out} />
          <path d="M -210 -300 Q 10 -350 230 -300" fill="#4A3A30" {...out} />
          {[-150, -40, 70].map((k) => <rect key={k} x={k} y={-270} width={80} height={80} rx={10} fill="#F3E6C2" {...out} strokeWidth={4} />)}
          <rect x={-200} y={-120} width={420} height={20} fill={T.ink} />
          <Wheel x={-120} y={-50} r={50} a={a} />
          <Wheel x={140} y={-50} r={50} a={a} />
        </g>
      ))}
      <g transform="translate(-260 0)">
        <rect x={-130} y={-230} width={250} height={120} rx={12} fill="#3E5A3E" {...out} />
        <path d="M -120 -230 l 30 -40 h 170 l 30 40" fill="#2A2420" {...out} />
        <Wheel x={-70} y={-50} r={50} a={a} />
        <Wheel x={70} y={-50} r={50} a={a} />
      </g>
      <rect x={-90} y={-380} width={170} height={270} rx={10} fill="#3E5A3E" {...out} />
      <rect x={-70} y={-350} width={70} height={80} rx={8} fill="#F3D9A0" {...out} strokeWidth={4} />
      <path d="M -110 -380 H 100" stroke={T.ink} strokeWidth={22} strokeLinecap="round" />
      <rect x={70} y={-280} width={360} height={140} rx={60} fill="#3E5A3E" {...out} />
      {[150, 250, 350].map((k) => <path key={k} d={`M ${k} -280 V -140`} stroke={K.brass} strokeWidth={8} />)}
      <rect x={410} y={-292} width={70} height={164} rx={16} fill="#2A2C32" {...out} />
      <path d="M 370 -280 V -380 L 340 -420 H 440 L 410 -380 V -280 Z" fill="#2A2C32" {...out} />
      <path d="M 210 -280 C 210 -330 270 -330 270 -280 Z" fill={K.brass} {...out} strokeWidth={5} />
      <rect x={60} y={-140} width={440} height={36} fill={T.ink} />
      <rect x={480} y={-150} width={40} height={56} fill={T.red} {...out} strokeWidth={4} />
      <Wheel x={150} y={-84} r={84} a={a} />
      <Wheel x={330} y={-84} r={84} a={a} />
      <Wheel x={455} y={-46} r={46} a={a} />
      <path d={`M ${150 + Math.cos(a / 57) * 50} ${-84 + Math.sin(a / 57) * 50} L ${330 + Math.cos(a / 57) * 50} ${-84 + Math.sin(a / 57) * 50}`} stroke="#9AA0A8" strokeWidth={12} strokeLinecap="round" />
      {smoke ? <Smoke x={390} y={-430} h={420} n={9} size={44} color="#E9E4DA" o={0.75} drift={-140} /> : null}
    </g>
  );
};

const Tracks: React.FC<{ y: number; scroll?: number }> = ({ y, scroll = 0 }) => {
  const f = useCurrentFrame();
  const off = -((f * scroll) % 120);
  return (
    <g>
      <rect y={y} width={1920} height={1080 - y} fill="#7A6A58" />
      <g transform={`translate(${off} 0)`}>
        {Array.from({ length: 18 }).map((_, i) => <rect key={i} x={i * 120} y={y + 20} width={70} height={30} fill={K.woodD} {...out} strokeWidth={3} />)}
      </g>
      <path d={`M 0 ${y + 14} H 1920`} stroke="#9AA0A8" strokeWidth={12} />
      <path d={`M 0 ${y + 14} H 1920`} stroke={T.ink} strokeWidth={3} />
    </g>
  );
};

/** English station, 1840: brick booking hall, iron canopy, hanging clock. train 0 = away, 1 = at the platform. */
export const Station: React.FC<View & { h?: number; m?: number; two?: number; train?: number; children?: React.ReactNode; front?: React.ReactNode }> = ({ h = 10, m = 0, two, train = 0, children, front, ...v }) => (
  <Stage mood={v.mood ?? "sepia"} from={v.from} to={v.to} glow={[[960, 120, 800, "#FFF2D0", 0.3]]}>
    <rect width={1920} height={1080} fill={K.skyGrey} />
    <path d="M 0 420 Q 400 340 900 410 T 1920 380 V 600 H 0 Z" fill="#A9B4A0" />
    <rect x={120} y={250} width={1680} height={520} fill={K.brick} {...out} />
    {Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M 120 ${290 + i * 38} H 1800`} stroke={K.brickD} strokeWidth={3} opacity={0.5} />)}
    {[300, 620, 1300, 1620].map((x) => (
      <g key={x}>
        <path d={`M ${x - 80} 700 V 440 A 80 80 0 0 1 ${x + 80} 440 V 700 Z`} fill="#F1DDB0" {...out} />
        <path d={`M ${x} 360 V 700 M ${x - 80} 520 H ${x + 80}`} stroke={T.ink} strokeWidth={6} />
      </g>
    ))}
    <rect x={820} y={460} width={280} height={310} rx={10} fill={K.woodD} {...out} />
    <rect x={1200} y={262} width={520} height={74} rx={10} fill="#F3E6C2" {...out} />
    <Txt x={1460} y={316} size={48}>Booking Office</Txt>
    <path d="M 0 200 L 1920 200 L 1920 250 L 0 250 Z" fill="#5E6670" {...out} />
    {[140, 560, 1360, 1780].map((x) => <rect key={x} x={x - 14} y={250} width={28} height={540} fill={K.iron} {...out} strokeWidth={4} />)}
    <path d="M 960 250 V 290" stroke={K.iron} strokeWidth={14} />
    <Face x={960} y={420} r={110} h={h} m={m} two={two} rim="#2E3442" />
    <rect y={780} width={1920} height={120} fill={K.stone} {...out} />
    <path d="M 0 800 H 1920" stroke="#F2E4C6" strokeWidth={10} opacity={0.6} />
    {children}
    <Tracks y={900} />
    {train > 0 ? <Loco x={2700 - 1900 * train} y={914} s={1.05} flip run={1 - train} /> : null}
    {front}
  </Stage>
);

/** Country line: hills slide past; a train or a horse rider crosses. */
export const Line: React.FC<View & { what?: "train" | "horse" | "both"; children?: React.ReactNode }> = ({ what = "train", children, ...v }) => {
  const f = useCurrentFrame();
  const hills = -((f * 2) % 960);
  return (
    <Stage mood={v.mood ?? "sepia"} from={v.from} to={v.to}>
      <rect width={1920} height={1080} fill={K.skyGrey} />
      <Cloud x={400} y={180} s={0.9} />
      <Cloud x={1400} y={140} s={0.7} />
      <g transform={`translate(${hills} 0)`}>
        {[0, 1, 2].map((i) => <path key={i} d={`M ${i * 960} 640 Q ${i * 960 + 240} 480 ${i * 960 + 480} 600 T ${i * 960 + 960} 640 V 760 H ${i * 960} Z`} fill="#9DB08A" />)}
      </g>
      <rect y={700} width={1920} height={240} fill={K.grass} {...out} />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M ${-((f * 6 + i * 340) % 2040) + 1980} 760 v -90`} stroke={K.grassD} strokeWidth={14} strokeLinecap="round" />)}
      {what !== "horse" ? <Loco x={-900 + f * 22} y={914} s={0.9} run={1} /> : null}
      {what !== "train" ? <Rider x={what === "both" ? 300 + f * 3 : 700 + f * 3} y={930} s={0.8} /> : null}
      {what === "horse" ? <rect y={900} width={1920} height={180} fill="#B89C7A" {...out} /> : <Tracks y={900} />}
      {children}
    </Stage>
  );
};

/** Simple horse with a rider. */
export const Rider: React.FC<{ x: number; y: number; s?: number; who?: Who }> = ({ x, y, s = 1, who = "traveller" }) => {
  const f = useCurrentFrame();
  const b = Math.abs(Math.sin(f / 5)) * 8;
  return (
    <g transform={`translate(${x} ${y - b}) scale(${s})`}>
      {[-120, -80, 90, 130].map((k, i) => <path key={k} d={`M ${k} -160 L ${k + Math.sin(f / 5 + i * 1.7) * 30} -10`} stroke={T.ink} strokeWidth={30} strokeLinecap="round" />)}
      {[-120, -80, 90, 130].map((k, i) => <path key={k} d={`M ${k} -160 L ${k + Math.sin(f / 5 + i * 1.7) * 30} -10`} stroke="#7A5232" strokeWidth={18} strokeLinecap="round" />)}
      <rect x={-170} y={-300} width={340} height={160} rx={80} fill="#8A5A36" {...out} />
      <path d="M 120 -280 L 200 -400 L 260 -380 L 200 -250 Z" fill="#8A5A36" {...out} />
      <path d="M 190 -410 l 90 30 l -20 40 l -80 -20 Z" fill="#8A5A36" {...out} />
      <circle cx={232} cy={-388} r={7} fill={T.ink} />
      <path d="M 180 -400 q -40 40 -50 120" stroke="#3A2618" strokeWidth={16} fill="none" />
      <path d="M -170 -260 q -60 30 -50 110" stroke="#3A2618" strokeWidth={18} fill="none" strokeLinecap="round" />
      <g transform="translate(-10 -250)">
        <Folk x={0} y={0} s={0.55} who={who} pose="sit" />
      </g>
    </g>
  );
};

/** Market square with a church tower clock. */
export const Square: React.FC<View & { h?: number; m?: number; two?: number; market?: boolean; children?: React.ReactNode }> = ({ h = 10, m = 10, two, market = true, children, ...v }) => (
  <Stage mood={v.mood ?? "sepia"} from={v.from} to={v.to} glow={[[960, 160, 700, "#FFF2D0", 0.3]]}>
    <rect width={1920} height={1080} fill={K.skyGrey} />
    <Cloud x={300} y={160} s={0.8} />
    <Cloud x={1600} y={210} s={0.6} />
    {[
      [0, 360, "#C9A36A"],
      [340, 420, K.brick],
      [1440, 380, "#E3D2A8"],
      [1680, 420, K.brick],
    ].map(([x, y, c], i) => (
      <g key={i}>
        <rect x={x as number} y={y as number} width={300} height={860 - (y as number)} fill={c as string} {...out} />
        <path d={`M ${(x as number) - 20} ${y} L ${(x as number) + 150} ${(y as number) - 110} L ${(x as number) + 320} ${y} Z`} fill="#6A4A3A" {...out} />
        {[0, 1].map((r) => [0, 1, 2].map((c2) => <rect key={`${r}${c2}`} x={(x as number) + 40 + c2 * 85} y={(y as number) + 50 + r * 150} width={50} height={80} fill="#F3E6C2" {...out} strokeWidth={4} />))}
      </g>
    ))}
    <rect x={800} y={200} width={320} height={660} fill={K.stone} {...out} />
    {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M 800 ${240 + i * 40} H 1120`} stroke={K.stoneD} strokeWidth={3} />)}
    {[820, 880, 940, 1000, 1060].map((x) => <rect key={x} x={x} y={160} width={40} height={50} fill={K.stone} {...out} strokeWidth={4} />)}
    <path d="M 900 540 V 470 A 60 60 0 0 1 1020 470 V 540 Z" fill="#3A3028" {...out} />
    <path d="M 910 860 V 720 A 50 50 0 0 1 1010 720 V 860 Z" fill={K.woodD} {...out} />
    <Face x={960} y={340} r={100} h={h} m={m} two={two} rim="#2E4A6A" face="#F7EBD0" />
    <rect y={860} width={1920} height={220} fill="#B8A890" {...out} />
    {Array.from({ length: 40 }).map((_, i) => <ellipse key={i} cx={(i % 10) * 200 + (Math.floor(i / 10) % 2) * 100} cy={900 + Math.floor(i / 10) * 50} rx={70} ry={16} fill="#A89A82" />)}
    {market
      ? [380, 1560].map((x) => (
          <g key={x}>
            <rect x={x - 140} y={730} width={280} height={130} fill={K.wood} {...out} />
            <path d={`M ${x - 170} 730 L ${x - 140} 650 H ${x + 140} L ${x + 170} 730 Z`} fill="#F3E6C2" {...out} />
            {[-110, -50, 10, 70].map((k) => <path key={k} d={`M ${x + k} 652 L ${x + k - 6} 730`} stroke={T.red} strokeWidth={24} />)}
            {[-90, -30, 30, 90].map((k) => <circle key={k} cx={x + k} cy={720} r={20} fill={k % 60 ? "#C8553D" : "#E3A857"} {...out} strokeWidth={4} />)}
          </g>
        ))
      : null}
    {children}
  </Stage>
);

/** Printed railway timetable. */
export const Timetable: React.FC<{ rows: [string, string][]; hi?: number; title?: string; x?: number; y?: number; s?: number }> = ({ rows, hi = -1, title = "Down trains", x = 960, y = 560, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-380} y={-360} width={760} height={720} fill="#F6EBCB" {...out} />
      <Txt x={0} y={-280} size={52}>{title}</Txt>
      <path d="M -330 -240 H 330" stroke={T.ink} strokeWidth={6} />
      {rows.map(([a, b], i) => (
        <g key={a} opacity={ease(f, 4 + i * 6, 10)}>
          {i === hi ? <rect x={-350} y={-200 + i * 100} width={700} height={84} rx={14} fill={T.gold} opacity={0.6} /> : null}
          <Txt x={-320} y={-142 + i * 100} size={46} anchor="start">{a}</Txt>
          <path d={`M -20 ${-156 + i * 100} H 150`} stroke={T.ink} strokeWidth={4} strokeDasharray="4 12" opacity={0.5} />
          <Txt x={320} y={-142 + i * 100} size={46} anchor="end" fill={i === hi ? T.red : T.ink}>{b}</Txt>
        </g>
      ))}
    </g>
  );
};

/** Strip of towns west → east; the sun travels a → b and each town clock shows its own sun time. */
export const Noon: React.FC<View & { towns: [string, number][]; a?: number; b?: number; perPx?: number; children?: React.ReactNode }> = ({ towns, a = 300, b = 1600, perPx = 0.06, children, ...v }) => {
  const f = useCurrentFrame();
  const sx = a + (b - a) * ease(f, 0, 110);
  return (
    <Stage mood={v.mood ?? "day"} from={v.from} to={v.to}>
      <rect width={1920} height={1080} fill={K.sky} />
      <path d="M 160 520 Q 960 60 1760 520" fill="none" stroke="#FFFFFF" strokeWidth={6} strokeDasharray="20 18" opacity={0.7} />
      <Sun x={sx} y={520 - 460 * Math.sin((Math.PI * (sx - 160)) / 1600)} r={56} />
      <path d="M 0 760 Q 480 680 960 740 T 1920 720 V 1080 H 0 Z" fill={K.grass} {...out} />
      <Txt x={120} y={1020} size={44} anchor="start" fill="#F7EBD0">West</Txt>
      <Txt x={1800} y={1020} size={44} anchor="end" fill="#F7EBD0">East</Txt>
      {towns.map(([n, x]) => {
        const mins = 720 - (x - sx) * perPx;
        const noon = Math.abs(x - sx) < 26;
        return (
          <g key={n}>
            <rect x={x - 80} y={680} width={60} height={90} fill="#E3D2A8" {...out} strokeWidth={4} />
            <rect x={x + 20} y={700} width={70} height={70} fill={K.brick} {...out} strokeWidth={4} />
            <rect x={x - 20} y={620} width={44} height={150} fill={K.stone} {...out} strokeWidth={4} />
            <path d={`M ${x - 26} 620 L ${x + 2} 560 L ${x + 30} 620 Z`} fill="#6A4A3A" {...out} strokeWidth={4} />
            <Face x={x} y={430} r={70} h={Math.floor(mins / 60)} m={mins % 60} rim={noon ? T.gold : K.iron} />
            <Txt x={x} y={860} size={48} fill={T.ink}>{n}</Txt>
            {noon ? <Txt x={x} y={330} size={48} fill={T.red}>Noon!</Txt> : null}
          </g>
        );
      })}
      {children}
    </Stage>
  );
};

/** Stylised USA: dozens of local times (k = 0) snapping into four zones (k = 1). */
export const Zones: React.FC<{ k?: number }> = ({ k = 0 }) => {
  const f = useCurrentFrame();
  const id = useUid("usa");
  const shape = "M 300 330 L 520 300 L 900 320 L 1150 330 L 1250 380 L 1380 330 L 1500 290 L 1570 320 L 1500 420 L 1440 520 L 1400 600 L 1440 640 L 1330 760 L 1370 880 L 1300 810 L 1200 730 L 1050 760 L 960 830 L 880 720 L 760 700 L 640 690 L 520 640 L 420 570 L 330 480 Z";
  const bands: [number, number, string, string][] = [
    [200, 600, "#C8D8E8", "Pacific"],
    [600, 880, "#E8D8B0", "Mountain"],
    [880, 1180, "#D8E4C0", "Central"],
    [1180, 1700, "#EED0C0", "Eastern"],
  ];
  return (
    <g>
      <clipPath id={id}>
        <path d={shape} />
      </clipPath>
      <path d={shape} fill="#E9DDBE" {...out} strokeWidth={8} />
      <g clipPath={`url(#${id})`} opacity={k}>
        {bands.map(([a, b, c]) => <rect key={a} x={a} y={200} width={b - a} height={800} fill={c} />)}
        {bands.slice(1).map(([a]) => <path key={a} d={`M ${a} 200 V 1000`} stroke={T.ink} strokeWidth={6} strokeDasharray="18 12" />)}
      </g>
      <path d={shape} fill="none" {...out} strokeWidth={8} />
      {bands.map(([a, b, , n], i) => (
        <g key={n} opacity={k}>
          <Txt x={(a + b) / 2 + (i === 0 ? 120 : i === 3 ? -100 : 0)} y={260 + (i % 2) * 0} size={40}>{n}</Txt>
        </g>
      ))}
      {Array.from({ length: 34 }).map((_, i) => {
        const x = 380 + random(`zx${i}`) * 1040;
        const y = 400 + random(`zy${i}`) * 260 + (x > 900 && x < 1200 ? 40 : 0);
        const zone = Math.max(0, bands.findIndex(([a, b]) => x >= a && x < b));
        const own = Math.round((x - 960) * 0.09);
        const snap = k > 0.5;
        return (
          <g key={i} opacity={ease(f, i * 0.6, 8)}>
            <Face x={x} y={y} r={26} h={snap ? 9 + zone : 12} m={snap ? 0 : own} rim={snap ? bands[zone][2] : K.iron} />
          </g>
        );
      })}
    </g>
  );
};

/** American main street, 1883: false-front stores, a street clock, the depot. */
export const Main: React.FC<View & { h?: number; m?: number; spin?: number; children?: React.ReactNode }> = ({ h = 12, m = 0, spin = 0, children, ...v }) => (
  <Stage mood={v.mood ?? "warm"} from={v.from} to={v.to} glow={[[960, 80, 900, "#FFF2C0", 0.35]]}>
    <rect width={1920} height={1080} fill="#BFD8E2" />
    <path d="M 0 560 Q 500 470 1000 540 T 1920 520 V 700 H 0 Z" fill="#C9B490" />
    {[
      [60, 300, "#A86A4A", "GENERAL STORE"],
      [500, 340, "#C9A36A", "JEWELER"],
      [1140, 280, "#7A8C6A", "HOTEL"],
      [1560, 320, "#9A5A4A", "BANK"],
    ].map(([x, y, c, n]) => (
      <g key={n as string}>
        <rect x={x as number} y={y as number} width={360} height={780 - (y as number)} fill={c as string} {...out} />
        <rect x={(x as number) + 20} y={(y as number) + 20} width={320} height={70} fill="#F3E6C2" {...out} strokeWidth={4} />
        <Txt x={(x as number) + 180} y={(y as number) + 70} size={36}>{n}</Txt>
        <rect x={(x as number) + 40} y={(y as number) + 140} width={110} height={150} fill="#E9F0F2" {...out} strokeWidth={4} />
        <rect x={(x as number) + 210} y={(y as number) + 140} width={110} height={150} fill="#E9F0F2" {...out} strokeWidth={4} />
        <rect x={(x as number) + 130} y={640} width={100} height={140} fill={K.woodD} {...out} strokeWidth={4} />
      </g>
    ))}
    {[440, 1100, 1500].map((x) => (
      <g key={x}>
        <path d={`M ${x} 220 V 790 M ${x - 60} 250 H ${x + 60}`} stroke={K.woodD} strokeWidth={14} />
      </g>
    ))}
    <path d="M 0 236 Q 220 270 440 246 Q 770 290 1100 246 Q 1300 280 1500 246 Q 1700 280 1920 250" fill="none" stroke={T.ink} strokeWidth={3} />
    <rect y={780} width={1920} height={50} fill={K.wood} {...out} />
    <rect y={830} width={1920} height={250} fill="#C9A878" {...out} />
    {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M ${i * 210} 960 q 40 -10 80 0`} stroke="#B08E60" strokeWidth={8} fill="none" />)}
    <rect x={952} y={420} width={16} height={400} fill={K.iron} {...out} strokeWidth={4} />
    <Face x={960} y={400} r={80} h={h} m={m} spin={spin} rim="#2E4A3A" />
    {children}
  </Stage>
);

/* ------------------------- sun ------------------------- */

/** Ancient Egypt: Nile, palms, a shadow clock or a stick. sun 0 = dawn, 0.5 = noon, 1 = dusk. */
export const Desert: React.FC<View & { sun?: number; kind?: "clock" | "stick" | "none"; children?: React.ReactNode }> = ({ sun = 0.25, kind = "clock", children, ...v }) => {
  const sx = 200 + 1520 * sun;
  const sy = 620 - 480 * Math.sin(Math.PI * sun);
  const elev = Math.max(0.1, Math.sin(Math.PI * sun)) * 1.25;
  const dir = sun <= 0.5 ? 1 : -1;
  const H = kind === "stick" ? 300 : 150;
  const L = Math.min(kind === "stick" ? 700 : 780, H / Math.tan(elev));
  const gx = kind === "stick" ? 960 : dir > 0 ? 580 : 1340;
  return (
    <Stage mood={v.mood ?? "warm"} from={v.from} to={v.to} glow={[[sx, sy, 360, "#FFE6A8", 0.3]]}>
      <rect width={1920} height={1080} fill={K.skyGold} />
      <rect width={1920} height={300} fill="#F7E6BC" opacity={0.6} />
      <Sun x={sx} y={sy} r={60} />
      <path d="M 1300 640 L 1460 420 L 1620 640 Z M 1560 640 L 1680 480 L 1800 640 Z" fill="#E0B878" {...out} />
      <rect y={630} width={1920} height={40} fill={K.nile} {...out} strokeWidth={4} />
      {[120, 260, 1140].map((x) => (
        <g key={x}>
          <path d={`M ${x} 640 Q ${x + 10} 560 ${x - 6} 480`} stroke={K.woodD} strokeWidth={14} fill="none" />
          {[-60, -20, 20, 60].map((a) => <path key={a} d={`M ${x - 6} 480 q ${a} -30 ${a * 1.8} 10`} stroke={K.palm} strokeWidth={16} fill="none" strokeLinecap="round" />)}
        </g>
      ))}
      <path d="M 0 680 Q 500 640 960 680 T 1920 670 V 1080 H 0 Z" fill={K.sand} {...out} />
      {kind === "clock" ? (
        <g>
          <path d={`M ${gx} 878 L ${gx + dir * L} 878 L ${gx + dir * L} 904 L ${gx} 904 Z`} fill="#3A2614" opacity={0.55} />
          <rect x={Math.min(gx, gx + dir * 800)} y={860} width={800} height={30} fill={K.stone} {...out} />
          {[0.15, 0.3, 0.48, 0.7, 0.95].map((k) => <path key={k} d={`M ${gx + dir * 800 * k} 860 v 30`} stroke={T.ink} strokeWidth={6} />)}
          <rect x={gx - 20} y={860 - H} width={40} height={H} fill={K.stone} {...out} />
          <rect x={gx - 70} y={840 - H} width={140} height={26} rx={6} fill={K.stoneD} {...out} />
        </g>
      ) : null}
      {kind === "stick" ? (
        <g>
          <path d={`M ${gx - 10} 900 L ${gx + 10} 900 L ${gx + dir * L + 12} 930 L ${gx + dir * L - 12} 930 Z`} fill="#3A2614" opacity={0.5} />
          <rect x={gx - 14} y={900 - H} width={28} height={H} rx={8} fill={K.woodD} {...out} />
          {[0.2, 0.4, 0.6, 0.8].map((k) => <circle key={k} cx={gx + dir * 700 * k} cy={915} r={12} fill={K.stoneD} {...out} strokeWidth={4} />)}
        </g>
      ) : null}
      {children}
    </Stage>
  );
};

/** Plan view of a sundial plate; sun 0..1 swings the shadow; off hides it (cloud or night). */
export const Dial: React.FC<{ x: number; y: number; r?: number; sun?: number; off?: number; flat?: number }> = ({ x, y, r = 200, sun = 0.4, off = 0, flat = 1 }) => {
  const a = -80 + 160 * sun;
  return (
    <g transform={`translate(${x} ${y}) scale(1 ${flat})`}>
      <path d={`M ${-r} 0 A ${r} ${r} 0 0 0 ${r} 0 Z`} fill={K.marble} {...out} />
      {Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M 0 0 L ${Math.sin(((-90 + i * 15) * Math.PI) / 180) * r * 0.92} ${Math.cos(((-90 + i * 15) * Math.PI) / 180) * r * 0.92}`} stroke={T.ink} strokeWidth={4} opacity={0.5} />)}
      <path d={`M 0 0 L ${Math.sin((a * Math.PI) / 180) * r * 0.86} ${Math.cos((a * Math.PI) / 180) * r * 0.86}`} stroke="#2A1E14" strokeWidth={r * 0.06} strokeLinecap="round" opacity={0.45 * (1 - off)} />
      <path d={`M -8 0 L 8 0 L 0 ${r * 0.8} Z`} fill={K.brass} {...out} strokeWidth={4} transform="rotate(180) scale(1 -1)" />
      <circle r={r * 0.06} fill={K.brass} {...out} strokeWidth={4} />
    </g>
  );
};

/** Greek / Roman place with a sundial on a pedestal. */
export const Garden: React.FC<View & { place?: "square" | "temple" | "garden"; sun?: number; cloud?: number; night?: boolean; children?: React.ReactNode }> = ({ place = "garden", sun = 0.4, cloud = 0, night, children, ...v }) => {
  const sx = 300 + 1320 * sun;
  const sy = 420 - 300 * Math.sin(Math.PI * sun);
  const off = night ? 1 : cloud;
  return (
    <Stage mood={v.mood ?? (night ? "night" : cloud > 0.5 ? "cold" : "day")} from={v.from} to={v.to}>
      <rect width={1920} height={1080} fill={night ? K.night : cloud > 0.5 ? "#9AA8B4" : K.sky} />
      {night ? <Stars /> : null}
      {night ? <circle cx={1500} cy={200} r={60} fill="#F3EED8" {...out} /> : <Sun x={sx} y={sy} r={58} o={1 - cloud * 0.9} />}
      {cloud > 0 ? (
        <g>
          <Cloud x={sx - 300 + 300 * cloud} y={sy} s={1.6} color="#DADDE0" />
          <Cloud x={sx + 300 - 260 * cloud} y={sy + 70} s={1.2} color="#C9CED4" />
        </g>
      ) : null}
      {place === "temple" ? (
        <g>
          <path d="M 260 300 L 960 150 L 1660 300 Z" fill={K.marble} {...out} />
          <rect x={260} y={300} width={1400} height={50} fill={K.marble} {...out} />
          {[320, 520, 720, 1200, 1400, 1600].map((x) => <rect key={x} x={x - 40} y={350} width={80} height={400} fill={K.marble} {...out} />)}
        </g>
      ) : null}
      {place === "garden"
        ? [160, 420, 1500, 1760].map((x) => (
            <g key={x}>
              <rect x={x - 12} y={640} width={24} height={110} fill={K.woodD} />
              <path d={`M ${x} 300 C ${x + 90} 460 ${x + 70} 640 ${x} 660 C ${x - 70} 640 ${x - 90} 460 ${x} 300 Z`} fill="#3E6A3A" {...out} />
            </g>
          ))
        : null}
      {place === "square" ? (
        <g>
          {[0, 1500].map((x) => (
            <g key={x}>
              <rect x={x} y={360} width={420} height={400} fill="#E8C9A0" {...out} />
              <path d={`M ${x - 20} 360 L ${x + 210} 290 L ${x + 440} 360 Z`} fill="#B8553D" {...out} />
              {[0, 1, 2].map((i) => <path key={i} d={`M ${x + 60 + i * 120} 760 V 560 A 40 40 0 0 1 ${x + 140 + i * 120} 560 V 760`} fill="#5A3A2A" {...out} strokeWidth={4} />)}
            </g>
          ))}
        </g>
      ) : null}
      <rect y={750} width={1920} height={330} fill={place === "garden" ? K.grass : "#D8B88A"} {...out} />
      {place !== "garden" ? Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M ${i * 170} 750 L ${i * 170 - 120} 1080`} stroke="#C09A6A" strokeWidth={4} />) : null}
      <rect x={900} y={760} width={120} height={230} fill={K.marble} {...out} />
      <rect x={870} y={960} width={180} height={40} fill={K.marble} {...out} />
      <rect x={870} y={740} width={180} height={30} fill={K.marble} {...out} />
      <Dial x={960} y={730} r={190} sun={sun} off={off} flat={0.38} />
      {children}
    </Stage>
  );
};

/** Close-up of a small portable sundial in a palm. */
export const Pocket: React.FC<View> = (v) => (
  <Stage mood={v.mood ?? "day"} from={v.from} to={v.to}>
    <rect width={1920} height={1080} fill="#B8D0C0" />
    <circle cx={400} cy={300} r={300} fill="#CFE0D0" />
    <circle cx={1500} cy={800} r={380} fill="#A8C4B0" />
    <path d="M 1300 1080 C 1200 900 1100 860 900 860 C 700 860 560 900 520 980 L 500 1080 Z" fill="#D9A07A" {...out} />
    <ellipse cx={920} cy={820} rx={330} ry={120} fill="#D9A07A" {...out} />
    <g transform="translate(920 760)">
      <ellipse rx={230} ry={100} fill={K.brass} {...out} />
      <ellipse cy={-14} rx={200} ry={84} fill="#F0D890" {...out} strokeWidth={4} />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M 0 -14 L ${Math.cos((Math.PI * i) / 8) * -180} ${-14 - Math.sin((Math.PI * i) / 8) * 70}`} stroke={T.ink} strokeWidth={4} opacity={0.5} />)}
      <path d="M 0 -14 L -110 -60" stroke="#2A1E14" strokeWidth={14} strokeLinecap="round" opacity={0.4} />
      <path d="M 0 -14 L 0 -110 L 40 -14 Z" fill={K.brass} {...out} strokeWidth={4} />
    </g>
    <path d="M 640 860 C 600 800 640 760 700 790 L 760 840" fill="#D9A07A" {...out} />
  </Stage>
);

/** Roman hours: daylight split into 12 parts. s = 0 midwinter, 1 midsummer. */
export const Hours: React.FC<{ s: number; y?: number; fixed?: boolean }> = ({ s, y = 520, fixed = true }) => {
  const D = 9 + 6 * s;
  const px = 1600 / 24;
  const a = 160 + (12 - D / 2) * px;
  const w = (D * px) / 12;
  const num = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
  return (
    <g>
      <rect x={160} y={y - 80} width={1600} height={160} rx={20} fill="#2E3A5A" {...out} />
      {num.map((n, i) => (
        <g key={n}>
          <rect x={a + i * w} y={y - 80} width={w} height={160} fill={i % 2 ? "#F2CB6A" : "#F7E0A0"} stroke={T.ink} strokeWidth={4} />
          <Txt x={a + i * w + w / 2} y={y + 16} size={Math.min(44, w * 0.5)}>{n}</Txt>
        </g>
      ))}
      <Txt x={a} y={y - 110} size={36}>sunrise</Txt>
      <Txt x={a + 12 * w} y={y - 110} size={36}>sunset</Txt>
      {fixed ? (
        <g>
          <path d={`M 160 ${y + 150} H 1760`} stroke={T.ink} strokeWidth={6} />
          {Array.from({ length: 25 }).map((_, i) => <path key={i} d={`M ${160 + i * px} ${y + 150} v ${i % 6 ? 18 : 34}`} stroke={T.ink} strokeWidth={5} />)}
          {[0, 6, 12, 18, 24].map((h) => <Txt key={h} x={160 + h * px} y={y + 230} size={34} fill="#6A5A44">{`${h}:00`}</Txt>)}
        </g>
      ) : null}
      <Txt x={960} y={y + 330} size={64} fill={T.red}>{`1 hour ≈ ${Math.round((D * 60) / 12)} minutes`}</Txt>
    </g>
  );
};

/* ------------------------- water, fire, sand ------------------------- */

/** Water clock: an upper pot drains through a small hole into a lower one. */
export const Clepsydra: React.FC<{ x: number; y: number; s?: number; level?: number; drip?: boolean; frozen?: boolean; float?: boolean; plug?: boolean }> = ({ x, y, s = 1, level = 0.8, drip = true, frozen, float, plug }) => {
  const f = useCurrentFrame();
  const id = useUid("pot");
  const top = -170 - 240 * level;
  const flowing = drip && !frozen && !plug && level > 0.02;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <clipPath id={id}>
        <path d="M -160 -430 H 160 L 100 -160 H -100 Z" />
      </clipPath>
      <rect x={-200} y={-160} width={400} height={30} fill={K.woodD} {...out} />
      <path d="M -170 -130 V 0 M 170 -130 V 0" stroke={K.woodD} strokeWidth={20} />
      <path d="M -160 -430 H 160 L 100 -160 H -100 Z" fill="#E9D2B0" {...out} />
      <g clipPath={`url(#${id})`}>
        <rect x={-200} y={top} width={400} height={400} fill={frozen ? "#DDEFF8" : "#5FA0C8"} />
        {frozen ? [-80, 0, 70].map((k) => <path key={k} d={`M ${k} ${top + 20} l 20 40 l -30 30`} stroke="#FFFFFF" strokeWidth={6} fill="none" />) : null}
      </g>
      <path d="M -160 -430 H 160 L 100 -160 H -100 Z" fill="none" {...out} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${-150 + i * 12} ${-400 + i * 50} h 34`} stroke={T.red} strokeWidth={6} />)}
      <path d="M -14 -160 h 28 v 22 h -28 Z" fill={K.brass} {...out} strokeWidth={4} />
      {plug ? <path d="M -30 -132 h 60 v 30 h -60 Z" fill={K.wood} {...out} strokeWidth={4} /> : null}
      {flowing
        ? [0, 1, 2, 3].map((i) => {
            const k = ((f + i * 6) % 24) / 24;
            return <ellipse key={i} cx={0} cy={-130 + k * 100} rx={7} ry={11} fill="#5FA0C8" stroke={T.ink} strokeWidth={2} />;
          })
        : null}
      <path d="M -140 -40 Q -150 40 -60 50 H 60 Q 150 40 140 -40 Z" fill="#C9A07A" {...out} />
      <path d={`M -138 ${-30 + 60 * level} Q -140 40 -60 46 H 60 Q 140 40 138 ${-30 + 60 * level} Z`} fill="#5FA0C8" opacity={0.85} />
      {float ? (
        <g>
          <rect x={-70} y={top - 26} width={140} height={26} rx={10} fill={K.wood} {...out} strokeWidth={4} />
          <rect x={-8} y={-640} width={16} height={top - 26 + 640} fill={K.brass} {...out} strokeWidth={3} />
          {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M 8 ${-620 + i * 22} h 14`} stroke={T.ink} strokeWidth={5} />)}
          <g transform={`translate(70 -560) rotate(${-level * 400})`}>
            <circle r={52} fill={K.brass} {...out} />
            {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={-7} y={-64} width={14} height={18} fill={K.brass} {...out} strokeWidth={3} transform={`rotate(${i * 36})`} />)}
            <path d="M 0 0 V -40" stroke={T.ink} strokeWidth={8} />
          </g>
        </g>
      ) : null}
    </g>
  );
};

/** Athenian law court: colonnade, jurors on benches, a speaker, the water clock. */
export const Court: React.FC<View & { level?: number; plug?: boolean; speaker?: boolean; children?: React.ReactNode }> = ({ level = 0.7, plug, speaker = true, children, ...v }) => (
  <Stage mood={v.mood ?? "day"} from={v.from} to={v.to} glow={[[960, 100, 800, "#FFF2C8", 0.3]]}>
    <rect width={1920} height={1080} fill={K.sky} />
    <rect y={200} width={1920} height={80} fill={K.marble} {...out} />
    {Array.from({ length: 9 }).map((_, i) => (
      <g key={i}>
        <rect x={60 + i * 220} y={280} width={80} height={480} fill={K.marble} {...out} />
        {[0, 1, 2].map((k) => <path key={k} d={`M ${80 + i * 220 + k * 20} 290 V 750`} stroke={K.stoneD} strokeWidth={3} />)}
      </g>
    ))}
    <rect y={760} width={1920} height={320} fill="#D9C8A4" {...out} />
    {[0, 1].map((r) => (
      <g key={r}>
        <rect x={40} y={840 + r * 110} width={620} height={30} fill={K.wood} {...out} />
      </g>
    ))}
    {[100, 260, 420, 580].map((x, i) => <Folk key={x} x={x} y={850} s={0.42} who={i % 2 ? "roman" : "greek"} pose="sit" seed={i} flip />)}
    {[180, 340, 500].map((x, i) => <Folk key={x} x={x} y={960} s={0.42} who={i % 2 ? "greek" : "roman"} pose="sit" seed={i + 4} flip />)}
    <Clepsydra x={900} y={930} s={0.62} level={level} plug={plug} />
    <rect x={1240} y={820} width={360} height={90} fill={K.marble} {...out} />
    {speaker ? <Folk x={1420} y={830} s={0.7} who="greek" pose="point" talk flip /> : null}
    {children}
  </Stage>
);

/** Chinese dragon-boat incense clock: the burning trail cuts threads and drops balls. burn 0..1. */
export const IncenseBoat: React.FC<{ x: number; y: number; s?: number; burn?: number }> = ({ x, y, s = 1, burn = 0.3 }) => {
  const bx = -460 + 920 * burn;
  const threads = [-300, -120, 60, 240, 400];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-520} y={110} width={1040} height={30} rx={14} fill={K.brass} {...out} />
      <path d="M -520 -60 Q -500 40 -380 40 H 420 Q 520 40 540 -60 Z" fill={K.lacquer} {...out} />
      <path d="M -500 -40 H 520" stroke={K.brass} strokeWidth={8} />
      <path d="M 520 -60 Q 600 -160 660 -120 Q 700 -80 640 -60 Q 600 -40 560 -40" fill={K.lacquer} {...out} />
      <circle cx={630} cy={-104} r={9} fill={T.ink} />
      <path d="M -460 -70 H 460" stroke="#6A5A4A" strokeWidth={14} strokeLinecap="round" />
      <path d={`M -460 -70 H ${bx}`} stroke="#BDB6AA" strokeWidth={14} strokeLinecap="round" strokeDasharray="10 8" />
      <circle cx={bx} cy={-70} r={12} fill="#FF8A3A" />
      <circle cx={bx} cy={-70} r={22} fill="#FFB060" opacity={0.4} />
      <Smoke x={bx} y={-90} h={360} n={6} size={16} color="#D8D2C6" o={0.6} drift={50} />
      {threads.map((t) => {
        const gone = bx > t;
        const fall = gone ? Math.min(1, (bx - t) / 50) : 0;
        return (
          <g key={t}>
            {!gone ? <path d={`M ${t - 70} -20 Q ${t} -80 ${t + 70} -20`} stroke="#C8553D" strokeWidth={5} fill="none" /> : null}
            {[-70, 70].map((k) => (
              <g key={k}>
                {!gone ? <path d={`M ${t + k} -20 V 30`} stroke="#C8553D" strokeWidth={4} /> : null}
                <circle cx={t + k} cy={gone ? 30 + fall * 70 : 30} r={18} fill="#9AA0A8" {...out} strokeWidth={4} />
              </g>
            ))}
          </g>
        );
      })}
    </g>
  );
};

/** Chinese study at lamplight: moon window, red pillars, a low table. */
export const Study: React.FC<View & { children?: React.ReactNode }> = ({ children, ...v }) => (
  <Stage mood={v.mood ?? "warm"} from={v.from} to={v.to} glow={[[960, 600, 700, "#FFC878", 0.45]]}>
    <rect width={1920} height={1080} fill="#E8D8B8" />
    <circle cx={460} cy={420} r={230} fill="#2E3A5A" {...out} />
    {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M ${280 + i * 60} 200 V 640 M 240 ${240 + i * 60} H 680`} stroke={K.woodD} strokeWidth={10} opacity={0.9} />)}
    <circle cx={460} cy={420} r={230} fill="none" stroke={K.woodD} strokeWidth={26} />
    <rect x={1300} y={180} width={280} height={520} fill="#F3EAD4" {...out} />
    <path d="M 1340 600 Q 1420 400 1540 520 M 1360 300 q 40 -40 100 0" stroke="#4E6A5A" strokeWidth={10} fill="none" />
    <rect x={1290} y={160} width={300} height={30} fill={K.woodD} {...out} />
    {[120, 860, 1800].map((x) => <rect key={x} x={x - 30} y={0} width={60} height={860} fill={K.lacquer} {...out} />)}
    <rect y={840} width={1920} height={240} fill="#7A5232" {...out} />
    <rect x={360} y={780} width={1200} height={60} rx={10} fill="#5A3A26" {...out} />
    {children}
  </Stage>
);

/** Candle marked in bands; burn 0..1. */
export const MarkCandle: React.FC<{ x: number; y: number; s?: number; burn?: number; lantern?: boolean }> = ({ x, y, s = 1, burn = 0.2, lantern }) => {
  const f = useCurrentFrame();
  const h = 420 * (1 - burn * 0.7);
  const fl = 1 + Math.sin(f / 3) * 0.08;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cy={0} rx={110} ry={22} fill={K.brass} {...out} />
      <rect x={-50} y={-h} width={100} height={h} fill="#F3E6C2" {...out} />
      {Array.from({ length: 7 }).map((_, i) => (-60 - i * 60 > -h ? <path key={i} d={`M -50 ${-60 - i * 60} H 50`} stroke={T.red} strokeWidth={10} /> : null))}
      <path d={`M 0 ${-h} v -24`} stroke={T.ink} strokeWidth={6} />
      <path d={`M 0 ${-h - 100 * fl} C 34 ${-h - 50} 26 ${-h - 10} 0 ${-h - 10} C -26 ${-h - 10} -34 ${-h - 50} 0 ${-h - 100 * fl} Z`} fill="#FFC04A" stroke="#E08A2A" strokeWidth={4} />
      <path d={`M 0 ${-h - 56} C 12 ${-h - 34} 10 ${-h - 18} 0 ${-h - 18} C -10 ${-h - 18} -12 ${-h - 34} 0 ${-h - 56} Z`} fill="#FFF2C0" />
      {lantern ? (
        <g>
          <rect x={-120} y={-560} width={240} height={560} rx={14} fill="#F6D9A0" opacity={0.35} {...out} />
          <path d="M -130 -560 L 0 -640 L 130 -560 Z" fill={K.woodD} {...out} />
          {[-120, 120].map((k) => <path key={k} d={`M ${k} -560 V 0`} stroke={K.woodD} strokeWidth={16} />)}
        </g>
      ) : null}
    </g>
  );
};

/** Dark Saxon hall at night, lit by one candle. */
export const Wessex: React.FC<View & { burn?: number; lantern?: boolean; children?: React.ReactNode }> = ({ burn = 0.2, lantern, children, ...v }) => (
  <Stage mood={v.mood ?? "fire"} from={v.from} to={v.to} glow={[[1120, 520, 520, "#FFB860", 0.8]]}>
    <rect width={1920} height={1080} fill="#4A3424" />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M ${i * 170 + 40} 0 V 820`} stroke="#3A281A" strokeWidth={12} />)}
    <path d="M 0 120 L 960 0 L 1920 120" stroke="#2A1C12" strokeWidth={40} fill="none" />
    <rect x={240} y={260} width={160} height={220} fill="#1E2A4A" {...out} />
    <circle cx={320} cy={340} r={22} fill="#F3EED8" opacity={0.8} />
    <rect y={820} width={1920} height={260} fill="#3A281A" />
    <rect x={720} y={760} width={760} height={60} fill={K.wood} {...out} />
    <rect x={760} y={820} width={30} height={200} fill={K.woodD} />
    <rect x={1410} y={820} width={30} height={200} fill={K.woodD} />
    <MarkCandle x={1120} y={760} s={0.72} burn={burn} lantern={lantern} />
    {children}
  </Stage>
);

/** Sand glass; k = sand still on top (0..1), turn rotates it. */
export const Glass: React.FC<{ x: number; y: number; s?: number; k?: number; turn?: number }> = ({ x, y, s = 1, k = 0.5, turn = 0 }) => {
  const f = useCurrentFrame();
  const id = useUid("glass");
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${turn * 180})`}>
      <clipPath id={id}>
        <path d="M -90 -180 H 90 C 90 -80 20 -40 12 0 C 20 40 90 80 90 180 H -90 C -90 80 -20 40 -12 0 C -20 -40 -90 -80 -90 -180 Z" />
      </clipPath>
      <path d="M -90 -180 H 90 C 90 -80 20 -40 12 0 C 20 40 90 80 90 180 H -90 C -90 80 -20 40 -12 0 C -20 -40 -90 -80 -90 -180 Z" fill={K.glass} opacity={0.6} />
      <g clipPath={`url(#${id})`}>
        <rect x={-100} y={-10 - 130 * k} width={200} height={130 * k + 10} fill="#E3B860" />
        <path d={`M -100 180 L -100 ${180 - 20 - 130 * (1 - k)} Q 0 ${180 - 70 - 150 * (1 - k)} 100 ${180 - 20 - 130 * (1 - k)} V 180 Z`} fill="#E3B860" />
        {k > 0.01 && turn % 1 === 0 ? <path d={`M 0 0 V ${170 - 120 * (1 - k)}`} stroke="#E3B860" strokeWidth={6} strokeDasharray="8 6" strokeDashoffset={-f * 2} /> : null}
      </g>
      <path d="M -90 -180 H 90 C 90 -80 20 -40 12 0 C 20 40 90 80 90 180 H -90 C -90 80 -20 40 -12 0 C -20 -40 -90 -80 -90 -180 Z" fill="none" {...out} />
      <rect x={-130} y={-210} width={260} height={34} rx={8} fill={K.wood} {...out} />
      <rect x={-130} y={176} width={260} height={34} rx={8} fill={K.wood} {...out} />
      {[-115, 115].map((p) => <rect key={p} x={p - 9} y={-180} width={18} height={360} fill={K.wood} {...out} strokeWidth={4} />)}
    </g>
  );
};

/** Sailing ship deck at sea: the half-hour glass and the ship's bell. */
export const Deck: React.FC<View & { k?: number; turn?: number; bell?: number; children?: React.ReactNode }> = ({ k = 0.5, turn = 0, bell = 0, children, ...v }) => {
  const f = useCurrentFrame();
  const roll = Math.sin(f / 30) * 1.5;
  return (
    <Stage mood={v.mood ?? "cold"} from={v.from} to={v.to}>
      <rect width={1920} height={1080} fill="#9CC4DC" />
      <Cloud x={500} y={160} s={0.8} />
      <g transform={`rotate(${roll} 960 900)`}>
        <rect y={480} width={1920} height={400} fill={K.sea} />
        {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M ${((i * 260 + f * 2) % 2100) - 100} ${520 + (i % 4) * 40} q 30 -14 60 0`} stroke="#E8F2F8" strokeWidth={6} fill="none" />)}
      </g>
      <g transform={`rotate(${-roll * 0.6} 960 1000)`}>
        <rect x={1500} y={0} width={60} height={760} fill={K.wood} {...out} />
        <path d="M 1530 60 L 1880 640 M 1530 60 L 1200 640 M 1530 200 L 1900 600" stroke={T.ink} strokeWidth={5} />
        <rect y={600} width={1920} height={80} fill={K.woodD} {...out} />
        <rect y={680} width={1920} height={400} fill="#A87A4A" {...out} />
        {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M 0 ${700 + i * 40} H 1920`} stroke="#8A6038" strokeWidth={4} />)}
        <path d="M 1240 360 V 600 M 1160 360 H 1320" stroke={K.woodD} strokeWidth={22} />
        <Bell x={1240} y={370} s={0.8} swing={bell} />
        {bell > 0 ? <Rings x={1240} y={460} r={240} /> : null}
        <rect x={560} y={700} width={220} height={160} rx={20} fill={K.wood} {...out} />
        <Glass x={670} y={500} s={0.95} k={k} turn={turn} />
        {children}
      </g>
    </Stage>
  );
};

/* ------------------------- monasteries and towers ------------------------- */

/** Night monastery with a ringing bell tower. */
export const Abbey: React.FC<View & { bell?: number; children?: React.ReactNode; day?: boolean }> = ({ bell = 0, children, day, ...v }) => (
  <Stage mood={v.mood ?? (day ? "day" : "night")} from={v.from} to={v.to} glow={day ? [] : [[700, 560, 300, "#FFC06A", 0.5], [1240, 560, 300, "#FFC06A", 0.5]]}>
    <rect width={1920} height={1080} fill={day ? K.sky : K.night} />
    {day ? null : <Stars n={70} h={500} />}
    {day ? null : <circle cx={300} cy={180} r={56} fill="#F3EED8" {...out} />}
    <rect x={460} y={380} width={1000} height={420} fill="#B8AC94" {...out} />
    <path d="M 440 380 L 960 230 L 1480 380 Z" fill="#6A5A4E" {...out} />
    {[600, 760, 1160, 1320].map((x) => <path key={x} d={`M ${x - 40} 620 V 520 A 40 40 0 0 1 ${x + 40} 520 V 620 Z`} fill={day ? "#4A4A5A" : "#FFC06A"} {...out} strokeWidth={4} />)}
    <rect x={880} y={120} width={160} height={680} fill="#C4B8A0" {...out} />
    <path d="M 870 120 L 960 20 L 1050 120 Z" fill="#6A5A4E" {...out} />
    <path d="M 900 340 V 200 A 60 60 0 0 1 1020 200 V 340 Z" fill="#2A2430" {...out} />
    <Bell x={960} y={180} s={0.7} swing={bell} />
    {bell > 0 ? <Rings x={960} y={260} r={420} /> : null}
    <rect y={800} width={1920} height={280} fill={day ? K.grassD : "#2E3A30"} {...out} />
    {Array.from({ length: 6 }).map((_, i) => (
      <g key={i}>
        <path d={`M ${i * 340 - 20} 1080 V 860 A 150 150 0 0 1 ${i * 340 + 280} 860 V 1080`} fill="none" stroke="#8A7E6A" strokeWidth={40} />
      </g>
    ))}
    {children}
  </Stage>
);

/** Medieval strip fields with a church tower in the distance. */
export const Fields: React.FC<View & { ring?: boolean; children?: React.ReactNode }> = ({ ring, children, ...v }) => (
  <Stage mood={v.mood ?? "day"} from={v.from} to={v.to}>
    <rect width={1920} height={1080} fill={K.sky} />
    <Cloud x={820} y={150} s={0.8} />
    <path d="M 0 560 Q 500 480 960 540 T 1920 520 V 700 H 0 Z" fill="#9DB08A" />
    <rect x={1400} y={300} width={110} height={260} fill={K.stone} {...out} />
    <path d="M 1390 300 L 1455 210 L 1520 300 Z" fill="#6A5A4E" {...out} />
    <path d="M 1430 380 V 340 A 25 25 0 0 1 1480 340 V 380 Z" fill="#2A2430" />
    {ring ? <Rings x={1455} y={360} r={360} /> : null}
    {Array.from({ length: 8 }).map((_, i) => (
      <path key={i} d={`M ${-200 + i * 300} 1080 L ${420 + i * 160} 600 L ${560 + i * 160} 600 L ${100 + i * 300} 1080 Z`} fill={i % 2 ? "#C9B060" : "#8DB06A"} stroke={T.ink} strokeWidth={3} />
    ))}
    {children}
  </Stage>
);

/** Medieval tower clock with no face: weight, gears, swinging foliot and a striking hammer. */
export const Tower: React.FC<View & { strike?: boolean; children?: React.ReactNode }> = ({ strike, children, ...v }) => {
  const f = useCurrentFrame();
  const fol = Math.sin(f / 7) * 22;
  const hit = strike ? Math.max(0, Math.sin(f / 5)) : 0;
  return (
    <Stage mood={v.mood ?? "warm"} from={v.from} to={v.to} glow={[[960, 300, 600, "#FFE0A0", 0.3]]}>
      <rect width={1920} height={1080} fill="#7E7262" />
      {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M 0 ${i * 80} H 1920`} stroke="#6A5E50" strokeWidth={4} />)}
      <rect x={420} y={0} width={1080} height={1080} fill="#A89A82" {...out} />
      <path d="M 520 1080 V 160 A 440 140 0 0 1 1400 160 V 1080" fill="#5A4E42" {...out} />
      <Bell x={960} y={110} s={0.9} swing={0.15 * hit} />
      <path d={`M 1150 520 L 1040 ${330 - hit * 50}`} stroke={K.iron} strokeWidth={16} strokeLinecap="round" />
      <circle cx={1040} cy={330 - hit * 50} r={26} fill={K.iron} {...out} />
      {strike ? <Rings x={960} y={250} r={380} /> : null}
      <rect x={700} y={420} width={520} height={340} fill="none" stroke={K.iron} strokeWidth={22} />
      {[[820, 600, 90, 1], [1020, 560, 70, -1.3], [1120, 680, 50, 2]].map(([x, y, r, sp], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${(f * (sp as number)) % 360})`}>
          <circle r={r as number} fill="#8A8E96" {...out} />
          {Array.from({ length: 12 }).map((_, j) => <rect key={j} x={-8} y={-(r as number) - 16} width={16} height={20} fill="#8A8E96" stroke={T.ink} strokeWidth={3} transform={`rotate(${j * 30})`} />)}
          <circle r={12} fill={T.ink} />
        </g>
      ))}
      <g transform={`translate(960 400) rotate(${fol})`}>
        <path d="M -260 0 H 260" stroke={K.iron} strokeWidth={16} strokeLinecap="round" />
        <rect x={-290} y={-24} width={40} height={48} fill="#8A8E96" {...out} strokeWidth={4} />
        <rect x={250} y={-24} width={40} height={48} fill="#8A8E96" {...out} strokeWidth={4} />
        <path d="M 0 0 V 40" stroke={K.iron} strokeWidth={14} />
      </g>
      <path d={`M 820 600 V ${840 + (f % 300) * 0.2}`} stroke="#C9A878" strokeWidth={6} />
      <rect x={780} y={840 + (f % 300) * 0.2} width={80} height={120} rx={10} fill="#6A6E76" {...out} />
      {children}
    </Stage>
  );
};

/** Modern station platform with a digital clock. */
export const Today: React.FC<View & { t?: string; children?: React.ReactNode }> = ({ t = "10:02", children, ...v }) => (
  <Stage mood={v.mood ?? "none"} from={v.from} to={v.to}>
    <rect width={1920} height={1080} fill="#DDE6EE" />
    <rect y={0} width={1920} height={120} fill="#5A6878" />
    {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={i * 230 + 40} y={120} width={20} height={680} fill="#8A98A8" />)}
    <rect x={660} y={180} width={600} height={180} rx={20} fill="#1E2028" {...out} />
    <Txt x={960} y={310} size={120} fill="#FFB040">{t}</Txt>
    <rect x={200} y={420} width={520} height={110} rx={14} fill="#26385E" {...out} strokeWidth={4} />
    <Txt x={460} y={492} size={48} fill="#FFFFFF">London  Platform 2</Txt>
    <rect y={800} width={1920} height={280} fill="#9AA4AE" {...out} />
    <path d="M 0 830 H 1920" stroke="#F2D04A" strokeWidth={18} />
    {children}
  </Stage>
);

/** Atomic clock lab: racks, laser beam, seconds counting. */
export const Lab: React.FC<View & { children?: React.ReactNode }> = ({ children, ...v }) => {
  const f = useCurrentFrame();
  const sec = Math.floor(f / 30) % 60;
  return (
    <Stage mood={v.mood ?? "cold"} from={v.from} to={v.to} glow={[[960, 520, 500, "#7AD0FF", 0.5]]}>
      <rect width={1920} height={1080} fill="#1E2A3A" />
      {[120, 1520].map((x) => (
        <g key={x}>
          <rect x={x} y={160} width={280} height={720} rx={10} fill="#3A4656" {...out} />
          {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={x + 30} y={200 + i * 82} width={220} height={56} rx={6} fill="#2A3442" stroke={T.ink} strokeWidth={3} />)}
          {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={x + 220} cy={228 + i * 82} r={8} fill={(i + Math.floor(f / 8)) % 3 ? "#5AE07A" : "#2A6A3A"} />)}
        </g>
      ))}
      <rect x={560} y={560} width={800} height={260} rx={30} fill="#C9D2DC" {...out} />
      <path d="M 600 690 H 1320" stroke="#FF5A5A" strokeWidth={8} opacity={0.6 + 0.4 * Math.sin(f / 3)} />
      <rect x={640} y={200} width={640} height={200} rx={20} fill="#0E1218" {...out} />
      <Txt x={960} y={340} size={110} fill="#7AD0FF">{`10:02:${String(sec).padStart(2, "0")}`}</Txt>
      <rect y={880} width={1920} height={200} fill="#2A3442" />
      {children}
    </Stage>
  );
};

/** Etymology card: words for bell. */
export const Words: React.FC<{ n?: number }> = ({ n = 4 }) => {
  const f = useCurrentFrame();
  const list: [string, string][] = [
    ["clocca", "Medieval Latin"],
    ["cloche", "French"],
    ["Glocke", "German"],
    ["clock", "English"],
  ];
  return (
    <g>
      {list.slice(0, n).map(([w, l], i) => {
        const k = ease(f, 6 + i * 12, 12);
        const last = i === 3;
        return (
          <g key={w} opacity={k} transform={`translate(${260 + i * 460} ${560 - (1 - k) * 40})`}>
            <rect x={-200} y={-150} width={400} height={300} rx={30} fill={last ? T.gold : T.paper} {...out} />
            <Bell x={0} y={-130} s={0.5} />
            <Txt x={0} y={60} size={72} fill={last ? T.ink : T.red}>{w}</Txt>
            <Txt x={0} y={120} size={34} fill="#6A5A44">{l}</Txt>
          </g>
        );
      })}
    </g>
  );
};
