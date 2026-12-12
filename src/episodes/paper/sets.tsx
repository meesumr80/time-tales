import React from "react";
import { interpolate, random, useCurrentFrame } from "remotion";
import { ease } from "../../lib/anim";
import { Glow, Key, Mood, out, Smoke, Snow, Stage, T, useUid, Wind } from "../../timetales/kit";
import { Folk, Head, Who } from "../../timetales/Folk";
import { Txt } from "../castles/sets";

/*
 * TT04 sets: Edo-period Japanese houses in winter.
 * Grade: snowy night blues outside, amber charcoal light inside, humid green summer.
 */

export const J = {
  wood: "#8A5A36",
  woodL: "#A8774C",
  dark: "#4E3322",
  beam: "#3A2618",
  tatami: "#CDBB7C",
  tatamiL: "#D9C98E",
  edge: "#2F4A34",
  washi: "#F6EEDC",
  lattice: "#6E4C30",
  thatch: "#B08A4E",
  thatchD: "#7E6236",
  indigo: "#2E3F6E",
  sky: "#24315C",
  snow: "#F4F8FF",
  ash: "#B9B2A8",
  coal: "#2B2522",
  ember: "#FF7A2E",
};

export type View = { from?: Key; to?: Key; mood?: Mood };
const warmGlow = (x: number, y: number, r = 620, o = 0.5): Glow => [x, y, r, "#FFB25A", o];

/* ------------------------------ building parts ------------------------------ */

/** Tatami floor from y down: mats with dark cloth borders, in light perspective. */
export const Tatami: React.FC<{ y?: number }> = ({ y = 820 }) => (
  <g>
    <rect x={0} y={y} width={1920} height={1080 - y} fill={J.tatami} />
    {Array.from({ length: 40 }).map((_, i) => (
      <path key={i} d={`M 0 ${y + 8 + i * 7} H 1920`} stroke={J.tatamiL} strokeWidth={2} opacity={0.6} />
    ))}
    <path d={`M 0 ${y} H 1920`} stroke={T.ink} strokeWidth={6} />
    {[0.42].map((k) => (
      <path key={k} d={`M 0 ${y + (1080 - y) * k} H 1920`} stroke={J.edge} strokeWidth={12} />
    ))}
    {[-3, -1, 1, 3].map((i) => (
      <path key={i} d={`M ${960 + i * 230} ${y} L ${960 + i * 330} 1080`} stroke={J.edge} strokeWidth={12} />
    ))}
  </g>
);

/** Wooden boards (farmhouse floor). */
export const Boards: React.FC<{ y?: number; color?: string }> = ({ y = 820, color = "#7A5232" }) => (
  <g>
    <rect x={0} y={y} width={1920} height={1080 - y} fill={color} />
    <path d={`M 0 ${y} H 1920`} stroke={T.ink} strokeWidth={6} />
    {Array.from({ length: 13 }).map((_, i) => (
      <path key={i} d={`M ${960 + (i - 6) * 200} ${y} L ${960 + (i - 6) * 330} 1080`} stroke="#5E3E24" strokeWidth={5} />
    ))}
  </g>
);

/** Outside, seen through an opening. */
export type Outside = "snow" | "night" | "summer" | "dusk" | "none";
const Scenery: React.FC<{ x: number; y: number; w: number; h: number; view: Outside }> = ({ x, y, w, h, view }) => {
  const id = useUid("scn");
  const sky = view === "summer" ? "#8FC7E8" : view === "dusk" ? "#C98A7A" : view === "night" ? "#22305A" : "#9FB3CC";
  const ground = view === "summer" ? "#6E9C4E" : J.snow;
  return (
    <g>
      <clipPath id={id}>
        <rect x={x} y={y} width={w} height={h} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={x} y={y} width={w} height={h} fill={sky} />
        <path d={`M ${x} ${y + h * 0.62} L ${x + w * 0.3} ${y + h * 0.32} L ${x + w * 0.55} ${y + h * 0.55} L ${x + w * 0.8} ${y + h * 0.28} L ${x + w} ${y + h * 0.5} V ${y + h} H ${x} Z`} fill={view === "summer" ? "#4F7F4A" : "#C8D6E8"} />
        <rect x={x} y={y + h * 0.72} width={w} height={h * 0.28} fill={ground} />
        {view === "summer" ? (
          [0.2, 0.5, 0.8].map((k) => <circle key={k} cx={x + w * k} cy={y + h * 0.68} r={w * 0.09} fill="#3E6E3A" {...out} strokeWidth={4} />)
        ) : view !== "none" ? (
          <Snow x={x} y={y} w={w} h={h} n={Math.round((w * h) / 9000)} r={3.5} />
        ) : null}
      </g>
    </g>
  );
};

/** Sliding shoji screen: wood lattice over translucent washi. */
export const Shoji: React.FC<{ x: number; y: number; w: number; h: number; lit?: number; hole?: number; cols?: number; rows?: number }> = ({ x, y, w, h, lit = 0.5, hole = 0, cols = 4, rows = 6 }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={J.washi} />
    <rect x={x} y={y} width={w} height={h} fill="#FFD9A0" opacity={lit * 0.35} />
    {Array.from({ length: cols - 1 }).map((_, i) => (
      <path key={`c${i}`} d={`M ${x + ((i + 1) * w) / cols} ${y} V ${y + h}`} stroke={J.lattice} strokeWidth={7} />
    ))}
    {Array.from({ length: rows - 1 }).map((_, i) => (
      <path key={`r${i}`} d={`M ${x} ${y + ((i + 1) * h) / rows} H ${x + w}`} stroke={J.lattice} strokeWidth={7} />
    ))}
    {hole ? <path d={`M ${x + w * 0.62} ${y + h * 0.48} l ${18 * hole} ${-10 * hole} l ${10 * hole} ${16 * hole} l ${-6 * hole} ${18 * hole} l ${-22 * hole} ${2 * hole} l ${-10 * hole} ${-16 * hole} Z`} fill="#22305A" stroke={J.lattice} strokeWidth={3} /> : null}
    <rect x={x} y={y} width={w} height={h} fill="none" stroke={J.dark} strokeWidth={16} />
  </g>
);

/** Opaque fusuma panel with a painted pine and a round handle. */
export const Fusuma: React.FC<{ x: number; y: number; w: number; h: number; art?: number }> = ({ x, y, w, h, art = 0 }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={art % 2 ? "#E6D6AE" : "#E9DDBE"} {...out} strokeWidth={10} />
    <path d={`M ${x + w * 0.1} ${y + h * 0.82} Q ${x + w * 0.45} ${y + h * 0.7} ${x + w * 0.9} ${y + h * 0.84}`} stroke="#8DA08A" strokeWidth={18} fill="none" opacity={0.7} />
    {art % 2 === 0 ? (
      <g opacity={0.75}>
        <path d={`M ${x + w * 0.5} ${y + h * 0.78} C ${x + w * 0.46} ${y + h * 0.5} ${x + w * 0.6} ${y + h * 0.4} ${x + w * 0.52} ${y + h * 0.2}`} stroke="#5E4A36" strokeWidth={14} fill="none" />
        <ellipse cx={x + w * 0.4} cy={y + h * 0.38} rx={w * 0.22} ry={h * 0.06} fill="#4E7A56" />
        <ellipse cx={x + w * 0.62} cy={y + h * 0.26} rx={w * 0.2} ry={h * 0.05} fill="#4E7A56" />
      </g>
    ) : (
      <circle cx={x + w * 0.5} cy={y + h * 0.3} r={w * 0.18} fill="#E3A857" opacity={0.6} />
    )}
    <ellipse cx={x + w * 0.88} cy={y + h * 0.52} rx={12} ry={18} fill="#5A4636" stroke={T.ink} strokeWidth={4} />
  </g>
);

/** Outer wooden storm shutter (amado): vertical planks. */
export const Amado: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill="#7E5634" {...out} strokeWidth={8} />
    {Array.from({ length: Math.max(2, Math.round(w / 60)) }).map((_, i, a) => (
      <path key={i} d={`M ${x + ((i + 1) * w) / (a.length + 1)} ${y} V ${y + h}`} stroke="#5E3E24" strokeWidth={5} />
    ))}
    <path d={`M ${x} ${y + h * 0.33} H ${x + w} M ${x} ${y + h * 0.66} H ${x + w}`} stroke="#5E3E24" strokeWidth={8} />
  </g>
);

/* ------------------------------ interiors ------------------------------ */

/**
 * A tatami room. Back wall of shoji (or fusuma), posts and a beam.
 * `open` slides the middle shoji pair aside onto the view; `amado` slides storm shutters across outside.
 */
export const Interior: React.FC<
  View & { wall?: "shoji" | "fusuma"; open?: number; view?: Outside; amado?: number; lit?: number; glow?: Glow[]; dim?: boolean; children?: React.ReactNode; floorY?: number }
> = ({ wall = "shoji", open = 0, view = "snow", amado = 0, lit = 0.6, glow, children, floorY = 820, ...v }) => {
  const top = 150;
  const H = floorY - top;
  const panels = [0, 1, 2, 3, 4, 5];
  const pw = 1920 / 6;
  return (
    <Stage mood={v.mood ?? "warm"} from={v.from} to={v.to} glow={glow ?? [warmGlow(960, 640, 760, 0.35)]}>
      <rect width={1920} height={1080} fill={J.dark} />
      <rect y={0} width={1920} height={top} fill="#5A3D28" />
      {Array.from({ length: 9 }).map((_, i) => (
        <path key={i} d={`M ${i * 240} 0 V ${top}`} stroke={J.beam} strokeWidth={10} opacity={0.6} />
      ))}
      {/* view behind the middle opening */}
      <Scenery x={pw * 2} y={top} w={pw * 2} h={H} view={view} />
      {amado ? <Amado x={pw * 2} y={top} w={pw * 2 * amado} h={H} /> : null}
      {panels.map((i) => {
        const mid = i === 2 || i === 3;
        const dx = mid ? (i === 2 ? -1 : 1) * open * pw : 0;
        return wall === "fusuma" && !mid ? (
          <Fusuma key={i} x={i * pw} y={top} w={pw} h={H} art={i} />
        ) : (
          <Shoji key={i} x={i * pw + dx} y={top} w={pw} h={H} lit={lit} />
        );
      })}
      {[0, 640, 1280, 1920].map((x) => (
        <rect key={x} x={x - 22} y={top - 20} width={44} height={H + 40} fill={J.wood} {...out} strokeWidth={6} />
      ))}
      <rect x={0} y={top - 40} width={1920} height={52} fill={J.wood} {...out} strokeWidth={6} />
      <Tatami y={floorY} />
      {children}
    </Stage>
  );
};

/** Farmhouse interior: smoke-blackened beams, thatch above, boards, room for an irori. */
export const Farmhouse: React.FC<View & { glow?: Glow[]; children?: React.ReactNode; smoke?: number; floorY?: number; bugs?: boolean }> = ({ glow, children, smoke = 0, floorY = 760, bugs, ...v }) => {
  const f = useCurrentFrame();
  return (
    <Stage mood={v.mood ?? "fire"} from={v.from} to={v.to} glow={glow ?? [warmGlow(960, 760, 700, 0.55)]}>
      <rect width={1920} height={1080} fill="#3B2A1E" />
      {/* thatch underside */}
      <path d="M 0 0 H 1920 V 300 L 960 120 L 0 300 Z" fill={J.thatchD} />
      {Array.from({ length: 60 }).map((_, i) => (
        <path key={i} d={`M ${i * 34} 0 L ${i * 34 + 10} ${300 - Math.abs(i * 34 - 960) * 0.19}`} stroke="#5E4826" strokeWidth={4} opacity={0.7} />
      ))}
      {/* rafters and beams, blackened */}
      {[-1, 1].map((s) => (
        <path key={s} d={`M 960 110 L ${960 + s * 1100} 330`} stroke={T.ink} strokeWidth={46} />
      ))}
      {[-1, 1].map((s) => (
        <path key={`b${s}`} d={`M 960 110 L ${960 + s * 1100} 330`} stroke="#2A1E16" strokeWidth={34} />
      ))}
      <rect x={-10} y={300} width={1940} height={50} fill="#2A1E16" {...out} />
      <path d="M 0 420 Q 960 380 1920 420" stroke="#2A1E16" strokeWidth={44} fill="none" />
      {/* walls: dark wood and paper */}
      <rect x={0} y={350} width={1920} height={floorY - 350} fill="#5A3D28" />
      {[240, 720, 1200, 1680].map((x) => (
        <rect key={x} x={x - 20} y={350} width={40} height={floorY - 350} fill="#2E2018" />
      ))}
      <Shoji x={300} y={430} w={360} h={floorY - 470} lit={0.2} cols={3} rows={4} />
      <Shoji x={1260} y={430} w={360} h={floorY - 470} lit={0.2} cols={3} rows={4} />
      <Boards y={floorY} />
      {smoke ? <Smoke x={960} y={floorY - 60} h={floorY - 140} n={9} size={50} o={0.35 * smoke} color="#9A928A" drift={90} /> : null}
      {bugs
        ? [0, 1, 2, 3, 4].map((i) => {
            const k = ((f + i * 20) % 100) / 100;
            return <circle key={i} cx={700 + i * 130 + k * 260 * (i % 2 ? 1 : -1)} cy={220 - k * 200} r={7} fill={T.ink} opacity={1 - k} />;
          })
        : null}
      {children}
    </Stage>
  );
};

/* ------------------------------ heat sources ------------------------------ */

/** Sunken square hearth seen in front perspective, with hook and iron pot. */
export const Irori: React.FC<{ x: number; y: number; s?: number; level?: number; pot?: boolean; hook?: boolean; cut?: boolean }> = ({ x, y, s = 1, level = 0.8, pot = true, hook = true, cut }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {hook ? (
        <g>
          <path d="M 0 -900 V -150" stroke={T.ink} strokeWidth={22} />
          <path d="M 0 -900 V -150" stroke="#8A7A52" strokeWidth={12} />
          <path d="M -70 -420 Q 0 -450 70 -420 Q 60 -390 0 -392 Q -60 -390 -70 -420 Z" fill="#6B4426" {...out} strokeWidth={5} />
          <path d="M -48 -425 l -14 -10 M 50 -425 l 16 -8" stroke={T.ink} strokeWidth={5} />
        </g>
      ) : null}
      {/* frame + pit */}
      <path d="M -330 40 L -250 -60 L 250 -60 L 330 40 Z" fill="#5E3E24" {...out} />
      <path d="M -280 30 L -215 -42 L 215 -42 L 280 30 Z" fill={J.ash} {...out} strokeWidth={5} />
      {cut ? (
        <g>
          <path d="M -280 30 L 280 30 L 260 150 L -260 150 Z" fill="#8C7E6E" {...out} strokeWidth={5} />
          {[-180, -60, 60, 180].map((k) => (
            <rect key={k} x={k - 50} y={60} width={100} height={70} rx={12} fill="#A39A90" stroke={T.ink} strokeWidth={4} />
          ))}
        </g>
      ) : null}
      {[-90, -30, 30, 90, -60, 60].map((k, i) => (
        <rect key={i} x={k - 30} y={-34 + (i > 3 ? 18 : 0)} width={60} height={26} rx={8} fill={J.coal} stroke={T.ink} strokeWidth={3} />
      ))}
      <ellipse cx={0} cy={-12} rx={150 * level} ry={24} fill={J.ember} opacity={(0.5 + 0.3 * Math.sin(f / 6)) * level} />
      {level > 0.5 ? (
        <g opacity={level}>
          <path d={`M -40 -20 C -50 -70 ${-10 + Math.sin(f / 4) * 8} -90 0 -120 C 20 -90 40 -70 40 -20 Z`} fill="#FFA033" />
          <path d={`M -20 -20 C -24 -50 ${Math.sin(f / 3) * 6} -66 4 -80 C 14 -60 22 -46 20 -20 Z`} fill="#FFE07A" />
        </g>
      ) : null}
      {pot ? (
        <g transform="translate(0 -170)">
          <path d="M -110 -20 C -120 90 120 90 110 -20 Z" fill="#2E2A28" {...out} />
          <rect x={-124} y={-40} width={248} height={30} rx={14} fill="#3A3634" {...out} />
          <path d="M -60 -40 Q 0 -110 60 -40" fill="none" stroke={T.ink} strokeWidth={8} />
          <Smoke x={-20} y={-60} h={220} n={5} size={22} o={0.45} color="#F2F2F2" drift={30} />
        </g>
      ) : null}
    </g>
  );
};

/** Hibachi: round ceramic pot of ash with a few glowing coals and metal chopsticks. */
export const Hibachi: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={170} ry={24} fill="#000" opacity={0.25} />
      <path d="M -150 -150 C -170 -20 -120 0 0 0 C 120 0 170 -20 150 -150 Z" fill="#E7E2D6" {...out} />
      <path d="M -140 -100 Q 0 -70 140 -100" stroke="#3E5A8A" strokeWidth={10} fill="none" />
      <path d="M -60 -60 q 20 -26 40 0 q 20 26 40 0" stroke="#3E5A8A" strokeWidth={8} fill="none" />
      <ellipse cx={0} cy={-150} rx={150} ry={34} fill={J.ash} {...out} />
      {[-40, 10, 50].map((k, i) => (
        <rect key={i} x={k - 26} y={-168 + i * 6} width={52} height={22} rx={7} fill={J.coal} stroke={T.ink} strokeWidth={3} />
      ))}
      <ellipse cx={4} cy={-158} rx={70} ry={12} fill={J.ember} opacity={0.55 + 0.3 * Math.sin(f / 6)} />
      <path d="M 70 -170 L 150 -330 M 90 -168 L 176 -320" stroke={T.ink} strokeWidth={10} strokeLinecap="round" />
      <path d="M 70 -170 L 150 -330 M 90 -168 L 176 -320" stroke="#A8A29A" strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};

/** Charcoal brazier pot (the kind placed inside a kotatsu). */
const Pot: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -90 -90 C -100 -10 -70 0 0 0 C 70 0 100 -10 90 -90 Z" fill="#8A5A3A" {...out} />
      <ellipse cx={0} cy={-90} rx={90} ry={20} fill={J.ash} {...out} strokeWidth={4} />
      <ellipse cx={0} cy={-96} rx={50} ry={9} fill={J.ember} opacity={0.6 + 0.3 * Math.sin(f / 5)} />
    </g>
  );
};

export type Seat = { who: Who; expr?: React.ComponentProps<typeof Folk>["expr"]; talk?: boolean; side?: "back" | "left" | "right"; dx?: number };

/**
 * Kotatsu: low frame over a charcoal pot, padded quilt draped over, tabletop on top.
 * People sit behind/beside with legs under the quilt. `cut` shows the warm cave inside.
 * `build` 0..3 assembles it (frame, pot, quilt, top) for the diagram.
 */
export const Kotatsu: React.FC<{ x: number; y: number; s?: number; seats?: Seat[]; cut?: number; heat?: number; build?: number; quilt?: string; items?: boolean; legs?: boolean }> = ({ x, y, s = 1, seats = [], cut = 0, heat = 0.6, build = 3, quilt = "#B8583A", items = true, legs }) => {
  const f = useCurrentFrame();
  const back = seats.filter((p) => (p.side ?? "back") === "back");
  const sides = seats.filter((p) => p.side === "left" || p.side === "right");
  const q = Math.min(1, Math.max(0, build - 1.5) * 2);
  const top = Math.min(1, Math.max(0, build - 2.5) * 2);
  const glow = heat * (0.75 + 0.25 * Math.sin(f / 7));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* people behind */}
      {back.map((p, i) => (
        <Folk key={i} x={(p.dx ?? (i - (back.length - 1) / 2) * 300) - 40} y={-60} s={1.4} who={p.who} pose="sit" expr={p.expr ?? "smile"} talk={p.talk} seed={i + 3} />
      ))}
      {sides.map((p, i) => (
        <Folk key={`s${i}`} x={p.side === "left" ? -560 : 560} y={20} s={1.4} who={p.who} pose="sit" flip={p.side === "right"} expr={p.expr ?? "smile"} talk={p.talk} seed={i + 9} />
      ))}
      {/* frame */}
      <g opacity={Math.min(1, build * 2)}>
        {[-300, 300].map((k) => (
          <rect key={k} x={k - 16} y={-200} width={32} height={200} fill={J.woodL} {...out} strokeWidth={5} />
        ))}
        <rect x={-320} y={-210} width={640} height={30} fill={J.woodL} {...out} strokeWidth={5} />
      </g>
      {build >= 1 ? <Pot x={0} y={-4} s={1.1} /> : null}
      {/* warm cave */}
      {glow > 0 ? <ellipse cx={0} cy={-90} rx={330} ry={110} fill="#FF9A40" opacity={0.25 * glow * (cut ? 1.6 : q ? 0.4 : 1)} /> : null}
      {legs || cut
        ? [-1, 1].map((k) => (
            <g key={k} opacity={cut || legs ? 1 : 0}>
              <path d={`M ${k * 420} -70 Q ${k * 260} -40 ${k * 120} -40`} stroke={T.ink} strokeWidth={50} fill="none" strokeLinecap="round" />
              <path d={`M ${k * 420} -70 Q ${k * 260} -40 ${k * 120} -40`} stroke={k < 0 ? "#33476E" : "#B8583A"} strokeWidth={38} fill="none" strokeLinecap="round" />
              <ellipse cx={k * 112} cy={-44} rx={30} ry={22} fill="#F3ECDD" {...out} strokeWidth={4} />
            </g>
          ))
        : null}
      {/* quilt */}
      {q > 0 ? (
        <g opacity={cut ? 1 - cut * 0.75 : 1} transform={`translate(0 ${(1 - q) * -260})`}>
          <path d="M -380 0 C -400 -120 -360 -230 -330 -232 L 330 -232 C 360 -230 400 -120 380 0 Q 0 22 -380 0 Z" fill={quilt} {...out} />
          {[-220, -60, 100, 250].map((k, i) => (
            <path key={i} d={`M ${k} -200 q 30 -20 60 0 q -30 22 -60 0`} fill="none" stroke="#F3D7A8" strokeWidth={6} opacity={0.75} />
          ))}
          <path d="M -360 -80 Q 0 -60 360 -80" stroke="#F3D7A8" strokeWidth={5} fill="none" opacity={0.5} />
        </g>
      ) : null}
      {/* tabletop */}
      {top > 0 ? (
        <g transform={`translate(0 ${(1 - top) * -200})`} opacity={top}>
          <rect x={-370} y={-262} width={740} height={40} rx={8} fill="#6E4426" {...out} />
          {items ? (
            <g>
              <path d="M -170 -262 C -180 -300 -110 -300 -120 -262 Z" fill="#E8E2D2" {...out} strokeWidth={4} />
              <path d="M 120 -262 C 110 -300 180 -300 170 -262 Z" fill="#E8E2D2" {...out} strokeWidth={4} />
              {[0, 30, 15].map((k, i) => (
                <circle key={i} cx={-10 + k} cy={-282 - (i === 2 ? 22 : 0)} r={20} fill="#F08A2E" stroke={T.ink} strokeWidth={4} />
              ))}
              <Smoke x={-145} y={-300} h={120} n={4} size={12} o={0.4} color="#FFFFFF" drift={14} />
            </g>
          ) : null}
        </g>
      ) : null}
    </g>
  );
};

/** Futon laid on tatami, with a sleeper. */
export const Futon: React.FC<{ x: number; y: number; s?: number; who: Who; expr?: React.ComponentProps<typeof Head>["expr"]; quilt?: string }> = ({ x, y, s = 1, who, expr = "sleep", quilt = "#3E5A8A" }) => {
  const f = useCurrentFrame();
  const b = Math.sin(f / 18) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={60} cy={8} rx={420} ry={22} fill="#000" opacity={0.2} />
      <rect x={-340} y={-50} width={760} height={56} rx={24} fill="#F1EADB" {...out} />
      <rect x={-320} y={-104} width={110} height={56} rx={26} fill="#E2D2A8" {...out} strokeWidth={5} />
      <g transform="translate(-250 -150) rotate(-10) scale(0.85)">
        <Head who={who} expr={expr} />
      </g>
      <path d={`M -200 -40 C -210 ${-140 - b} 380 ${-150 - b} 400 -40 Z`} fill={quilt} {...out} />
      {[-60, 90, 240].map((k) => (
        <path key={k} d={`M ${k} ${-110 - b} q 26 -18 52 0 q -26 18 -52 0`} fill="none" stroke="#E3C88A" strokeWidth={6} opacity={0.8} />
      ))}
    </g>
  );
};

/* ------------------------------ exteriors ------------------------------ */

/** Gassho-style thatched farmhouse with steep roof. */
export const Minka: React.FC<{ x: number; y: number; s?: number; snow?: number; lit?: number; smoke?: boolean; fire?: number }> = ({ x, y, s = 1, snow = 1, lit = 0.8, smoke, fire = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {smoke ? <Smoke x={0} y={-760} h={380} n={6} size={40} o={0.35} color="#C9C4BE" drift={70} /> : null}
      <path d="M -330 -60 V -300 H 330 V -60 Z" fill="#6E4A2E" {...out} />
      {[-200, 0, 200].map((k) => (
        <g key={k}>
          <rect x={k - 70} y={-250} width={140} height={150} fill={J.washi} {...out} strokeWidth={5} />
          <rect x={k - 70} y={-250} width={140} height={150} fill="#FFB65A" opacity={lit * (0.55 + 0.1 * Math.sin(f / 8 + k))} />
          <path d={`M ${k} -250 V -100 M ${k - 70} -175 H ${k + 70}`} stroke={J.lattice} strokeWidth={5} />
        </g>
      ))}
      <path d="M -460 -280 L 0 -820 L 460 -280 Z" fill={J.thatch} {...out} />
      {Array.from({ length: 16 }).map((_, i) => (
        <path key={i} d={`M ${-420 + i * 56} -300 L ${-420 + i * 56 + (i - 8) * -10} -330`} stroke={J.thatchD} strokeWidth={5} />
      ))}
      <path d="M -150 -540 H 150 V -420 H -150 Z" fill="#5E3E24" {...out} strokeWidth={5} />
      <rect x={-110} y={-520} width={220} height={80} fill={J.washi} {...out} strokeWidth={4} />
      <rect x={-110} y={-520} width={220} height={80} fill="#FFB65A" opacity={lit * 0.5} />
      {snow ? (
        <g>
          <path d={`M -470 -282 L 0 ${-830} L 470 -282 L 440 ${-282 + 30 * snow} Q 0 -760 -440 ${-282 + 30 * snow} Z`} fill={J.snow} {...out} strokeWidth={5} />
          <path d={`M -470 -60 Q 0 ${-60 - 50 * snow} 470 -60 L 470 0 L -470 0 Z`} fill={J.snow} />
        </g>
      ) : null}
      {fire ? (
        <g opacity={fire}>
          {[-260, 0, 240].map((k, i) => (
            <path key={i} d={`M ${k - 90} -280 C ${k - 120} -420 ${k - 20 + Math.sin(f / 4 + i) * 20} -460 ${k} -560 C ${k + 40} -440 ${k + 120} -400 ${k + 90} -280 Z`} fill={i === 1 ? "#FFA033" : "#E8622C"} />
          ))}
        </g>
      ) : null}
    </g>
  );
};

/** Snowy mountain valley with one or more farmhouses. */
export const Valley: React.FC<View & { houses?: [number, number, number][]; night?: boolean; snow?: number; children?: React.ReactNode; smoke?: boolean }> = ({ houses = [[960, 900, 1]], night = true, snow = 140, children, smoke = true, ...v }) => (
  <Stage mood={v.mood ?? (night ? "night" : "cold")} from={v.from} to={v.to} glow={houses.map(([hx, hy, hs]) => warmGlow(hx, hy - 200 * hs, 320 * hs, night ? 0.55 : 0.2))}>
    <rect width={1920} height={1080} fill={night ? J.sky : "#A9BDD6"} />
    <path d="M 0 560 L 380 240 L 640 420 L 1000 160 L 1360 400 L 1640 260 L 1920 460 V 1080 H 0 Z" fill={night ? "#3C4C78" : "#C3D2E6"} />
    <path d="M 300 300 L 380 240 L 460 300 Z M 920 230 L 1000 160 L 1080 230 Z M 1570 320 L 1640 260 L 1710 320 Z" fill={J.snow} />
    {Array.from({ length: 22 }).map((_, i) => {
      const tx = random(`tr${i}`) * 1920;
      const ty = 600 + random(`ty${i}`) * 140;
      return <path key={i} d={`M ${tx} ${ty - 120} L ${tx - 44} ${ty} L ${tx + 44} ${ty} Z`} fill={night ? "#26385A" : "#4E6E5A"} />;
    })}
    <path d="M 0 800 Q 960 740 1920 800 V 1080 H 0 Z" fill={J.snow} />
    {houses.map(([hx, hy, hs], i) => (
      <Minka key={i} x={hx} y={hy} s={hs} lit={night ? 0.9 : 0.3} smoke={smoke} />
    ))}
    {children}
    <Snow n={snow} speed={3.5} wind={night ? 3 : 2} r={4.5} />
  </Stage>
);

/** Kyoto townhouse street (machiya) in snow. */
export const Kyoto: React.FC<View & { night?: boolean; children?: React.ReactNode }> = ({ night = false, children, ...v }) => (
  <Stage mood={v.mood ?? (night ? "night" : "cold")} from={v.from} to={v.to} glow={[[1500, 520, 260, "#FFB25A", night ? 0.6 : 0.25]]}>
    <rect width={1920} height={1080} fill={night ? J.sky : "#B6C4D8"} />
    {[0, 1, 2, 3].map((i) => {
      const x0 = i * 480;
      return (
        <g key={i}>
          <rect x={x0 + 10} y={330} width={460} height={500} fill="#5A3D28" {...out} />
          <path d={`M ${x0 - 20} 340 L ${x0 + 30} 270 L ${x0 + 450} 270 L ${x0 + 500} 340 Z`} fill="#4A4E5A" {...out} />
          <path d={`M ${x0 - 20} 340 L ${x0 + 30} 262 L ${x0 + 450} 262 L ${x0 + 500} 340 L ${x0 + 470} 336 L ${x0 + 30} 290 Z`} fill={J.snow} opacity={0.95} />
          <rect x={x0 + 60} y={390} width={360} height={120} fill={J.washi} {...out} strokeWidth={5} />
          {Array.from({ length: 9 }).map((_, k) => (
            <path key={k} d={`M ${x0 + 70 + k * 40} 560 V 800`} stroke="#3A2618" strokeWidth={12} />
          ))}
          <path d={`M ${x0 + 60} 560 H ${x0 + 420} M ${x0 + 60} 800 H ${x0 + 420}`} stroke={T.ink} strokeWidth={8} />
          <path d={`M ${x0} 520 L ${x0 + 30} 490 L ${x0 + 450} 490 L ${x0 + 480} 520 Z`} fill="#4A4E5A" {...out} strokeWidth={5} />
        </g>
      );
    })}
    <g transform="translate(1500 470)">
      <path d="M 0 -70 V -40" stroke={T.ink} strokeWidth={6} />
      <ellipse cx={0} cy={20} rx={44} ry={62} fill="#F6E6C6" {...out} />
      <ellipse cx={0} cy={20} rx={44} ry={62} fill="#FFB25A" opacity={0.5} />
      <path d="M -40 -2 H 40 M -42 40 H 42" stroke={T.red} strokeWidth={5} />
    </g>
    <rect y={830} width={1920} height={250} fill={J.snow} />
    <path d="M 0 830 H 1920" stroke={T.ink} strokeWidth={6} />
    {children}
    <Snow n={110} speed={3} wind={1.5} r={4} />
  </Stage>
);

/** Hot humid summer garden seen from the veranda. */
export const Summer: React.FC<View & { children?: React.ReactNode; open?: number }> = ({ children, open = 1, ...v }) => (
  <Interior wall="shoji" view="summer" open={open} lit={0.2} mood={v.mood ?? "day"} from={v.from} to={v.to} glow={[[960, 160, 700, "#FFF2A0", 0.55]]}>
    {children}
  </Interior>
);

/* ------------------------------ diagrams ------------------------------ */

/** Cross-section of a house: raised floor on posts, paper walls, roof. Arrows optional. */
export const Section: React.FC<{ x?: number; y?: number; s?: number; air?: boolean; heat?: number; damp?: boolean; quake?: number }> = ({ x = 960, y = 880, s = 1, air, heat = 0, damp, quake = 0 }) => {
  const f = useCurrentFrame();
  const sway = Math.sin(f / 3) * 14 * quake;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-640} y={0} width={1280} height={60} fill="#8A6A44" {...out} />
      {damp ? [-400, -150, 100, 350].map((k, i) => <path key={i} d={`M ${k} 40 q 20 -30 0 -60 q -20 -30 0 -60`} stroke="#6E9CC8" strokeWidth={8} fill="none" opacity={0.5 + 0.4 * Math.sin(f / 8 + i)} />) : null}
      <g transform={`skewX(${sway * 0.08})`}>
        {[-420, -140, 140, 420].map((k) => (
          <rect key={k} x={k - 16} y={-130} width={32} height={130} fill={J.wood} {...out} strokeWidth={5} />
        ))}
        <rect x={-480} y={-160} width={960} height={36} fill={J.woodL} {...out} />
        <rect x={-460} y={-520} width={920} height={360} fill="none" />
        <Shoji x={-460} y={-510} w={300} h={350} lit={0} cols={3} rows={4} />
        <Shoji x={160} y={-510} w={300} h={350} lit={0} cols={3} rows={4} />
        <rect x={-160} y={-510} width={320} height={350} fill="#F6EEDC" opacity={0.3} />
        {[-470, 470].map((k) => (
          <rect key={k} x={k - 14} y={-520} width={28} height={370} fill={J.wood} {...out} strokeWidth={5} />
        ))}
        <path d="M -600 -500 L 0 -820 L 600 -500 Z" fill={J.thatch} {...out} />
      </g>
      {air
        ? [0, 1, 2].map((i) => {
            const k = ((f + i * 16) % 48) / 48;
            return <path key={i} d={`M ${-760 + k * 1520} ${-400 + i * 70} q 60 -24 120 0 t 120 0`} stroke="#6EB0E0" strokeWidth={10} fill="none" strokeLinecap="round" opacity={Math.sin(k * Math.PI)} />;
          })
        : null}
      {air
        ? [0, 1].map((i) => {
            const k = ((f + i * 24) % 48) / 48;
            return <path key={`u${i}`} d={`M ${-700 + k * 1400} ${-70 + i * 30} h 120`} stroke="#6EB0E0" strokeWidth={8} fill="none" strokeLinecap="round" opacity={Math.sin(k * Math.PI)} />;
          })
        : null}
      {heat
        ? [-380, -120, 140, 380, -250, 260].map((k, i) => {
            const t = ((f * 1.2 + i * 17) % 60) / 60;
            const dir = i < 4 ? (k < 0 ? -1 : 1) : 0;
            return <path key={i} d={`M ${k + dir * t * 300} ${-330 + (i >= 4 ? t * 300 : 0)} l ${dir ? dir * 40 : 0} ${dir ? -10 : 40}`} stroke="#F08A3C" strokeWidth={14} strokeLinecap="round" opacity={heat * Math.sin(t * Math.PI)} />;
          })
        : null}
    </g>
  );
};

/** Stone wall that shakes; `fall` 0..1 tumbles the blocks down. */
export const StoneWall: React.FC<{ x: number; y: number; shake?: number; fall?: number }> = ({ x, y, shake = 0, fall = 0 }) => {
  const f = useCurrentFrame();
  const j = Math.sin(f * 1.3) * 8 * shake;
  return (
    <g transform={`translate(${x + j} ${y})`}>
      {Array.from({ length: 20 }).map((_, i) => {
        const r = Math.floor(i / 4);
        const c = i % 4;
        const bx = -260 + c * 130 + (r % 2) * 40;
        const by = -110 - r * 100;
        const drop = fall * (by + 110) * -1;
        const dx = fall * (random(`sx${i}`) - 0.5) * 300;
        const rot = fall * (random(`sr${i}`) - 0.5) * 80;
        return <rect key={i} x={bx} y={by} width={124} height={94} rx={8} fill="#8D8A93" {...out} strokeWidth={5} transform={`translate(${dx} ${drop}) rotate(${rot} ${bx + 62} ${by + 47})`} />;
      })}
    </g>
  );
};

/** Wooden frame building that sways and springs back. */
export const WoodFrame: React.FC<{ x: number; y: number; shake?: number }> = ({ x, y, shake = 0 }) => {
  const f = useCurrentFrame();
  const sk = Math.sin(f / 3) * 9 * shake;
  return (
    <g transform={`translate(${x} ${y}) skewX(${sk})`}>
      {[-220, 0, 220].map((k) => (
        <rect key={k} x={k - 16} y={-440} width={32} height={440} fill={J.wood} {...out} strokeWidth={5} />
      ))}
      <rect x={-250} y={-460} width={500} height={34} fill={J.woodL} {...out} />
      <rect x={-250} y={-240} width={500} height={26} fill={J.woodL} {...out} />
      <Shoji x={-204} y={-426} w={188} h={180} lit={0} cols={2} rows={3} />
      <Shoji x={16} y={-426} w={188} h={180} lit={0} cols={2} rows={3} />
      <path d="M -330 -450 L 0 -640 L 330 -450 Z" fill={J.thatch} {...out} />
    </g>
  );
};

/** Little stack of firewood: `n` logs. */
export const Woodpile: React.FC<{ x: number; y: number; n?: number; s?: number }> = ({ x, y, n = 3, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }).map((_, i) => {
      const row = i < 3 ? 0 : i < 5 ? 1 : 2;
      const col = i < 3 ? i : i < 5 ? i - 3 : 0;
      return (
        <g key={i} transform={`translate(${(col - (row === 0 ? 1 : row === 1 ? 0.5 : 0)) * 110} ${-row * 92})`}>
          <rect x={-150} y={-90} width={300} height={90} rx={45} fill="#80552F" {...out} />
          <circle cx={150} cy={-45} r={45} fill="#C9A06A" {...out} />
          <circle cx={150} cy={-45} r={22} fill="none" stroke="#8A6A3A" strokeWidth={4} />
        </g>
      );
    })}
  </g>
);

/** Washi vs. printer paper close-up: long mulberry fibres. */
export const Fibres: React.FC<View> = (v) => (
  <Stage mood={v.mood ?? "day"} from={v.from ?? [960, 540, 1]} to={v.to ?? [960, 540, 1.15]} glow={[[960, 300, 800, "#FFF0C8", 0.5]]}>
    <rect width={1920} height={1080} fill="#EFE4CC" />
    {Array.from({ length: 70 }).map((_, i) => {
      const x0 = random(`fx${i}`) * 1920;
      const y0 = random(`fy${i}`) * 1080;
      const a = random(`fa${i}`) * Math.PI;
      const L = 300 + random(`fl${i}`) * 500;
      return <path key={i} d={`M ${x0} ${y0} q ${Math.cos(a) * L * 0.5 + 60} ${Math.sin(a) * L * 0.5 - 40} ${Math.cos(a) * L} ${Math.sin(a) * L}`} stroke={i % 3 ? "#D8C7A2" : "#C2AE84"} strokeWidth={4 + (i % 4)} fill="none" opacity={0.85} />;
    })}
  </Stage>
);

/** Sunbeams through a shoji wall onto tatami (soft greenhouse warmth). */
export const Sunbeams: React.FC<{ o?: number }> = ({ o = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g style={{ mixBlendMode: "screen" }} opacity={o * (0.8 + 0.2 * Math.sin(f / 20))}>
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M ${520 + i * 300} 160 L ${720 + i * 300} 160 L ${1060 + i * 260} 1080 L ${700 + i * 260} 1080 Z`} fill="#FFE8A8" opacity={0.28} />
      ))}
    </g>
  );
};

/** Wind blocked: gusts hit the paper and stop. */
export const BlockedWind: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const f = useCurrentFrame();
  return (
    <g fill="none" stroke="#DDEFFF" strokeWidth={9} strokeLinecap="round">
      {[0, 1, 2].map((i) => {
        const k = ((f + i * 14) % 42) / 42;
        return <path key={i} d={`M ${x - 360 + k * 300} ${y + i * 80} q 50 -20 100 0 t 100 0`} opacity={Math.sin(k * Math.PI)} />;
      })}
    </g>
  );
};

/* ------------------------------ modern + bridge ------------------------------ */

/** Modern Japanese apartment: AC unit, sofa-less room with an electric kotatsu. */
export const Modern: React.FC<View & { children?: React.ReactNode; ac?: boolean }> = ({ children, ac = true, ...v }) => {
  const f = useCurrentFrame();
  return (
    <Stage mood={v.mood ?? "warm"} from={v.from} to={v.to} glow={[[480, 300, 420, "#FFF0D0", 0.35]]}>
      <rect width={1920} height={1080} fill="#E8DCC8" />
      <rect x={1240} y={200} width={520} height={460} fill="#22305A" {...out} />
      <Snow x={1240} y={200} w={520} h={460} n={40} r={3} />
      {[1500].map((k) => <path key={k} d={`M ${k} 200 V 660 M 1240 430 H 1760`} stroke="#F2F2F2" strokeWidth={14} />)}
      {ac ? (
        <g transform="translate(420 0)">
          <rect x={220} y={150} width={520} height={130} rx={30} fill="#F6F6F2" {...out} />
          <path d="M 260 250 H 700" stroke="#9AA4AE" strokeWidth={8} />
          <circle cx={690} cy={190} r={9} fill="#4ACB6A" />
          {[0, 1, 2].map((i) => {
            const k = ((f + i * 14) % 42) / 42;
            return <path key={i} d={`M ${300 + i * 140} ${290 + k * 120} q 20 20 0 40`} stroke="#9FD0F0" strokeWidth={8} fill="none" opacity={Math.sin(k * Math.PI)} />;
          })}
        </g>
      ) : null}
      <Tatami y={820} />
      {children}
    </Stage>
  );
};

/** Flooded Colosseum with small ships (bridge to the next video). */
export const Colosseum: React.FC<View & { water?: number; ships?: number; children?: React.ReactNode }> = ({ water = 0, ships = 0, children, ...v }) => {
  const f = useCurrentFrame();
  return (
    <Stage mood={v.mood ?? "day"} from={v.from} to={v.to} glow={[[1500, 180, 600, "#FFF2C0", 0.4]]}>
      <rect width={1920} height={1080} fill="#9CC8E6" />
      <ellipse cx={960} cy={700} rx={900} ry={360} fill="#C9A878" {...out} />
      {Array.from({ length: 3 }).map((_, r) =>
        Array.from({ length: 18 }).map((_, i) => {
          const a = Math.PI + (i / 17) * Math.PI;
          const rx = 860 - r * 30;
          const ry = 330 - r * 10;
          return <path key={`${r}${i}`} d={`M ${960 + Math.cos(a) * rx - 26} ${700 + Math.sin(a) * ry - 60 + r * 70} a 26 30 0 0 1 52 0 v 40 h -52 Z`} fill="#6E5638" opacity={0.8} />;
        }),
      )}
      <ellipse cx={960} cy={780} rx={620} ry={210} fill="#B08A5A" {...out} />
      <ellipse cx={960} cy={780} rx={620 * (0.4 + 0.6 * water)} ry={210 * (0.4 + 0.6 * water)} fill="#3E7EB4" opacity={water} />
      {water
        ? [0, 1, 2].map((i) => <path key={i} d={`M ${600 + i * 250} ${770 + (i % 2) * 40} q 30 -14 60 0 t 60 0`} stroke="#CFE8FA" strokeWidth={6} fill="none" opacity={water * 0.8} />)
        : null}
      {ships
        ? [-1, 1].map((k) => {
            const bob = Math.sin(f / 10 + k) * 6;
            const sx = 960 + k * (260 - ((f * 1.2) % 120));
            return (
              <g key={k} transform={`translate(${sx} ${790 + bob}) scale(${k} 1)`} opacity={ships}>
                <path d="M -140 0 L 140 0 L 100 50 L -110 50 Z" fill="#6B4426" {...out} />
                <path d="M 0 0 V -170" stroke={T.ink} strokeWidth={8} />
                <path d="M 6 -160 L 110 -60 L 6 -50 Z" fill={k < 0 ? "#E9DCC0" : T.red} {...out} strokeWidth={5} />
                {[-90, -45, 0, 45, 90].map((o) => <path key={o} d={`M ${o} 40 l -24 40`} stroke={T.ink} strokeWidth={6} />)}
              </g>
            );
          })
        : null}
      {children}
    </Stage>
  );
};

/** Woodblock-print style frame: paper margin, keyline border and a title cartouche. */
export const Print: React.FC<{ title?: string; children: React.ReactNode; from?: Key; to?: Key }> = ({ title = "Winter evening", children, from = [960, 540, 1], to = [960, 540, 1.08] }) => (
  <Stage mood="sepia" from={from} to={to}>
    <rect width={1920} height={1080} fill="#E9DCC0" />
    <g>
      <rect x={160} y={70} width={1600} height={940} fill="#F1E6CC" stroke={T.ink} strokeWidth={10} />
      <svg x={170} y={80} width={1580} height={920} viewBox="170 80 1580 920" overflow="hidden">
        {children}
      </svg>
      <rect x={160} y={70} width={1600} height={940} fill="none" stroke={T.ink} strokeWidth={10} />
      <rect x={1560} y={110} width={150} height={360} fill="#F1E6CC" stroke={T.ink} strokeWidth={6} />
      <rect x={1574} y={124} width={122} height={332} fill="none" stroke={T.red} strokeWidth={4} />
      <text x={1635} y={150} fontFamily="serif" fontSize={40} fill={T.ink} writingMode="vertical-rl">{title}</text>
    </g>
    {/* paper grain */}
    {Array.from({ length: 40 }).map((_, i) => (
      <path key={i} d={`M 0 ${i * 27} H 1920`} stroke="#8A6A44" strokeOpacity={0.05} strokeWidth={3} />
    ))}
  </Stage>
);

/** A flat, print-style room scene for inside Print. */
export const PrintRoom: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g>
    <rect x={160} y={70} width={1600} height={940} fill="#E8D7AE" />
    {[0, 1, 2, 3].map((i) => (
      <Shoji key={i} x={180 + i * 260} y={120} w={260} h={520} lit={0} cols={3} rows={5} />
    ))}
    <rect x={1220} y={120} width={540} height={520} fill="#22305A" />
    <Snow x={1220} y={120} w={540} h={520} n={40} r={4} speed={2} />
    <path d="M 1220 520 Q 1500 470 1760 520 V 640 H 1220 Z" fill={J.snow} />
    <rect x={160} y={640} width={1600} height={370} fill="#D6C189" />
    <path d="M 160 640 H 1760" stroke={T.ink} strokeWidth={6} />
    {children}
  </g>
);

/* ------------------------------ small props ------------------------------ */

export const Kairo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-60} y={-80} width={120} height={160} rx={30} fill="#A8A29A" {...out} />
      {[-40, 0, 40].map((k) => <circle key={k} cx={0} cy={k} r={9} fill={J.ember} opacity={0.6 + 0.3 * Math.sin(f / 5 + k)} stroke={T.ink} strokeWidth={3} />)}
    </g>
  );
};

/** Steam above a bowl of soup. */
export const Soup: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Smoke x={0} y={-70} h={200} n={5} size={18} o={0.5} color="#FFFFFF" drift={20} />
    <path d="M -90 -60 C -90 20 90 20 90 -60 Z" fill="#9A2E2A" {...out} />
    <ellipse cx={0} cy={-60} rx={90} ry={18} fill="#C9884A" {...out} strokeWidth={4} />
    <path d="M 40 -70 L 150 -150 M 56 -64 L 164 -140" stroke={T.ink} strokeWidth={8} strokeLinecap="round" />
  </g>
);

/** Heat rising and vanishing at a ceiling. */
export const RisingHeat: React.FC<{ x: number; y: number; top: number; o?: number }> = ({ x, y, top, o = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {[0, 1, 2, 3, 4].map((i) => {
        const k = ((f * 1.3 + i * 24) % 120) / 120;
        const py = interpolate(k, [0, 1], [y, top]);
        return <path key={i} d={`M ${x - 60 + i * 30} ${py} q 20 -30 0 -60 q -20 -30 0 -60`} stroke="#F08A3C" strokeWidth={12} fill="none" strokeLinecap="round" opacity={o * (1 - k)} />;
      })}
    </g>
  );
};

/** Cold breath puff. */
export const Breath: React.FC<{ x: number; y: number; dir?: number }> = ({ x, y, dir = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {[0, 1, 2, 3, 4].map((i) => {
        const k = ((f + i * 13) % 66) / 66;
        return <circle key={i} cx={x + dir * k * 300} cy={y - k * 110} r={18 + k * 52} fill="#F0F8FF" opacity={0.6 * Math.sin(k * Math.PI)} />;
      })}
    </g>
  );
};

/** Big crossed-out mark (red X) drawn on. */
export const Cross: React.FC<{ x: number; y: number; r?: number; at: number }> = ({ x, y, r = 130, at }) => {
  const f = useCurrentFrame();
  const k = ease(f, at, 8);
  return <path d={`M ${x - r} ${y - r} l ${2 * r * k} ${2 * r * k} M ${x + r} ${y - r} l ${-2 * r * k} ${2 * r * k}`} stroke={T.red} strokeWidth={30} strokeLinecap="round" opacity={k} />;
};

/** Pulsing ring to circle something. */
export const Ring: React.FC<{ x: number; y: number; r?: number; at?: number; color?: string }> = ({ x, y, r = 200, at = 6, color = T.gold }) => {
  const f = useCurrentFrame();
  const k = ease(f, at, 14);
  return <circle cx={x} cy={y} r={r * (0.9 + 0.1 * Math.sin(f / 6))} fill="none" stroke={color} strokeWidth={16} strokeDasharray={2 * Math.PI * r} strokeDashoffset={2 * Math.PI * r * (1 - k)} />;
};

export { Txt, Wind };
