import React from "react";
import { random, useCurrentFrame } from "remotion";
import { Fire, Floor, Glow, Key, Mood, out, Smoke, Snow, Stage, Stone, T, Wind } from "../../timetales/kit";
import { Folk, Who } from "../../timetales/Folk";
import { Txt } from "../castles/sets";

/*
 * TT10 sets: keeping food fresh before refrigerators.
 * Grades: cool modern kitchen with a blue fridge glow; golden autumn farmyard, 1700;
 * smoky amber farm kitchen; mossy green pantry, cellar and springhouse; icy pond and
 * domed ice house; Boston wharf in snow vs. bright Caribbean and hot Calcutta;
 * sepia 1850s icebox kitchen; French candlelit workshop; grey London cannery.
 */

export const F = {
  wood: "#7A5230",
  woodD: "#5A3A22",
  plaster: "#E8D8B8",
  stone: "#9A948C",
  stoneD: "#7A746C",
  pig: "#E8A8A0",
  pigD: "#C87E78",
  salt: "#F4F1EA",
  ham: "#B8584A",
  hamD: "#8A3A30",
  tin: "#B8BEC6",
  tinD: "#8A9098",
  ice: "#CDEBF7",
  iceD: "#9CCBE4",
  straw: "#E2C068",
  strawD: "#B8963E",
  brick: "#A8553A",
  grass: "#7E9A4E",
  sea: "#3E7FA8",
  sand: "#E8D2A0",
  glass: "#BFE0E8",
};

type View = { from?: Key; to?: Key; mood?: Mood };
type Kids = { children?: React.ReactNode };

/* ============================ props ============================ */

/** Pig, side-on, facing right. (x, y) = between the hooves. */
export const Pig: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip }) => {
  const f = useCurrentFrame();
  const t = Math.sin(f / 9) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={4} rx={210} ry={16} fill="#000" opacity={0.2} />
      {[-120, -70, 80, 130].map((lx) => <rect key={lx} x={lx - 18} y={-90} width={36} height={90} rx={14} fill={F.pigD} {...out} />)}
      <path d={`M -200 -150 q -40 ${-20 + t} -30 -60 q 12 -10 20 6`} stroke={T.ink} strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d={`M -200 -150 q -40 ${-20 + t} -30 -60 q 12 -10 20 6`} stroke={F.pig} strokeWidth={6} fill="none" strokeLinecap="round" />
      <ellipse cx={-10} cy={-150} rx={200} ry={110} fill={F.pig} {...out} />
      <ellipse cx={-30} cy={-120} rx={120} ry={50} fill="#F2C0B8" opacity={0.6} />
      <circle cx={170} cy={-180} r={88} fill={F.pig} {...out} />
      <path d="M 130 -250 l 10 -60 l 40 50 Z M 190 -255 l 30 -50 l 18 60 Z" fill={F.pigD} {...out} strokeWidth={5} />
      <ellipse cx={250} cy={-165} rx={34} ry={40} fill="#F0B8B0" {...out} />
      <ellipse cx={244} cy={-176} rx={6} ry={9} fill={T.ink} />
      <ellipse cx={258} cy={-156} rx={6} ry={9} fill={T.ink} />
      <circle cx={190} cy={-205} r={9} fill={T.ink} />
      <circle cx={193} cy={-208} r={3} fill="#FFF" />
      <path d="M 200 -130 q 20 10 36 -2" stroke={T.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** Wooden barrel. kind: salt (heaped white), pork (salted meat), plain. */
export const Barrel: React.FC<{ x: number; y: number; s?: number; kind?: "salt" | "pork" | "plain" | "ice" }> = ({ x, y, s = 1, kind = "plain" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -110 0 Q -135 -130 -110 -260 H 110 Q 135 -130 110 0 Z" fill={F.wood} {...out} />
    {[-70, -10, 50].map((bx) => <path key={bx} d={`M ${bx} -255 Q ${bx + 6} -130 ${bx} -5`} stroke={F.woodD} strokeWidth={5} fill="none" />)}
    {[-220, -40].map((hy) => <path key={hy} d={`M -124 ${hy} Q 0 ${hy + 16} 124 ${hy}`} stroke="#4A4A50" strokeWidth={18} fill="none" />)}
    <ellipse cx={0} cy={-260} rx={110} ry={26} fill={kind === "plain" ? F.woodD : "#3A2A1E"} {...out} />
    {kind === "salt" ? <path d="M -100 -262 Q -50 -320 0 -300 Q 60 -330 100 -262 Z" fill={F.salt} {...out} strokeWidth={4} /> : null}
    {kind === "pork" ? (
      <g>
        <path d="M -90 -262 Q -60 -300 -10 -280 Q 40 -310 90 -262 Z" fill={F.ham} {...out} strokeWidth={4} />
        {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={-80 + i * 12} cy={-266 - (i % 3) * 8} r={6} fill={F.salt} />)}
      </g>
    ) : null}
    {kind === "ice" ? <path d="M -90 -262 l 20 -50 h 60 l 10 40 l 30 -46 h 50 l 10 56 Z" fill={F.ice} {...out} strokeWidth={4} /> : null}
  </g>
);

/** A cured ham hanging from a hook. */
export const Ham: React.FC<{ x: number; y: number; s?: number; smoked?: boolean; swing?: number }> = ({ x, y, s = 1, smoked, swing = 0 }) => {
  const f = useCurrentFrame();
  const r = Math.sin(f / 20 + x) * 3 * swing;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M 0 0 V 50" stroke={T.ink} strokeWidth={5} />
      <path d="M -14 50 h 28 v 40 h -28 Z" fill="#F0E6D4" {...out} strokeWidth={4} />
      <path d="M -10 90 Q -80 140 -70 230 Q -60 300 0 300 Q 60 300 70 230 Q 80 140 10 90 Z" fill={smoked ? "#8A4A2A" : F.ham} {...out} />
      <path d="M -40 200 Q 0 240 40 200" stroke={smoked ? "#5A2E1A" : F.hamD} strokeWidth={6} fill="none" />
    </g>
  );
};

/** A smoked fish hanging by its tail. */
export const HangFish: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 0 V 30" stroke={T.ink} strokeWidth={4} />
    <path d="M -20 30 L 0 60 L 20 30 Z" fill="#B87A3A" {...out} strokeWidth={4} />
    <path d="M 0 60 Q -40 120 -10 230 Q 0 250 10 230 Q 40 120 0 60 Z" fill="#C88A44" {...out} strokeWidth={5} />
    <circle cx={0} cy={210} r={5} fill={T.ink} />
  </g>
);

/** A string of sausages. */
export const Sausages: React.FC<{ x: number; y: number; n?: number; s?: number }> = ({ x, y, n = 5, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }).map((_, i) => (
      <g key={i}>
        <ellipse cx={i * 70} cy={Math.sin(i * 1.2) * 14 + 40} rx={36} ry={20} fill="#9A4A30" {...out} strokeWidth={4} />
      </g>
    ))}
  </g>
);

/** Strings of drying apple rings, peas or herbs. */
export const DryString: React.FC<{ x: number; y: number; w?: number; kind?: "apple" | "herb" | "pea" }> = ({ x, y, w = 400, kind = "apple" }) => {
  const n = Math.floor(w / 46);
  return (
    <g>
      <path d={`M ${x} ${y} Q ${x + w / 2} ${y + 40} ${x + w} ${y}`} stroke="#6A5034" strokeWidth={5} fill="none" />
      {Array.from({ length: n }).map((_, i) => {
        const px = x + (i + 0.5) * (w / n);
        const py = y + Math.sin(((i + 0.5) / n) * Math.PI) * 38;
        if (kind === "apple") return <g key={i}><circle cx={px} cy={py + 24} r={20} fill="#E8C878" {...out} strokeWidth={4} /><circle cx={px} cy={py + 24} r={7} fill="#B89040" /></g>;
        if (kind === "pea") return <circle key={i} cx={px} cy={py + 14} r={12} fill="#9AA858" {...out} strokeWidth={3} />;
        return <path key={i} d={`M ${px} ${py} v 70 m 0 -20 l -18 -16 m 18 30 l 18 -16 m -18 -26 l -14 -14 m 14 0 l 14 -14`} stroke="#5E7A3A" strokeWidth={7} strokeLinecap="round" fill="none" />;
      })}
    </g>
  );
};

/** Glass or stoneware jar. kind: pickle, kraut, jam, appert (corked bottle). */
export const Jar: React.FC<{ x: number; y: number; s?: number; kind?: "pickle" | "kraut" | "jam" | "appert" | "empty"; bubbles?: boolean }> = ({ x, y, s = 1, kind = "pickle", bubbles }) => {
  const f = useCurrentFrame();
  const fill = { pickle: "#9AB85A", kraut: "#E6E0A8", jam: "#B8304A", appert: "#D8A040", empty: "#E8F2F4" }[kind];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -80 0 Q -100 -60 -90 -170 Q -84 -200 -60 -210 H 60 Q 84 -200 90 -170 Q 100 -60 80 0 Z" fill={F.glass} opacity={0.6} />
      <path d="M -76 -8 Q -92 -60 -84 -150 H 84 Q 92 -60 76 -8 Z" fill={fill} opacity={0.9} />
      {kind === "pickle"
        ? [[-40, -80], [10, -110], [40, -60], [-20, -40]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={18} ry={44} fill="#6A8A3A" {...out} strokeWidth={4} transform={`rotate(${i * 20 - 20} ${a} ${b})`} />)
        : null}
      {kind === "kraut" ? Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M ${-60 + i * 12} ${-30 - (i % 3) * 30} q 20 -20 40 0`} stroke="#B8B070" strokeWidth={5} fill="none" />) : null}
      {bubbles
        ? [0, 1, 2].map((i) => {
            const k = ((f + i * 20) % 60) / 60;
            return <circle key={i} cx={-30 + i * 30} cy={-20 - k * 120} r={6} fill="#FFF" opacity={0.7 * Math.sin(k * Math.PI)} />;
          })
        : null}
      <path d="M -80 0 Q -100 -60 -90 -170 Q -84 -200 -60 -210 H 60 Q 84 -200 90 -170 Q 100 -60 80 0 Z" fill="none" {...out} />
      {kind === "appert" ? <rect x={-30} y={-250} width={60} height={50} rx={8} fill="#B8905A" {...out} /> : <rect x={-70} y={-236} width={140} height={34} rx={8} fill={kind === "jam" ? "#F3ECDD" : F.woodD} {...out} />}
      {kind === "jam" ? <path d="M -70 -220 l 20 -16 l 20 16 l 20 -16 l 20 16 l 20 -16 l 20 16" stroke={T.red} strokeWidth={4} fill="none" /> : null}
    </g>
  );
};

/** Earthenware pot of meat sealed under a layer of fat. cut = show the inside. */
export const PottedPot: React.FC<{ x: number; y: number; s?: number; seal?: number }> = ({ x, y, s = 1, seal = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -120 0 Q -140 -100 -120 -200 H 120 Q 140 -100 120 0 Z" fill="#B86A3A" {...out} />
    <path d="M -104 -20 Q -120 -100 -106 -170 H 106 Q 120 -100 104 -20 Z" fill="#8A3A2A" />
    {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={-70 + (i % 4) * 46} cy={-60 - Math.floor(i / 4) * 50} r={20} fill="#A84A3A" />)}
    <path d={`M -106 -170 H 106 V ${-170 + 44 * seal} H -106 Z`} fill="#F4E6B0" stroke={T.ink} strokeWidth={4} />
    <ellipse cx={0} cy={-200} rx={120} ry={18} fill="#D88A4A" {...out} />
  </g>
);

/** Milk jug. */
export const MilkJug: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -50 0 Q -70 -80 -40 -140 L -46 -170 H 46 L 40 -140 Q 70 -80 50 0 Z" fill="#E8DCC8" {...out} />
    <path d="M 50 -120 q 40 10 30 60 q -6 20 -30 20" stroke={T.ink} strokeWidth={10} fill="none" />
    <path d="M -40 -100 H 40" stroke="#6A8AB8" strokeWidth={10} />
  </g>
);

/** Butter crock. */
export const Butter: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -60 0 V -80 H 60 V 0 Z" fill="#C8B898" {...out} />
    <path d="M -50 -80 Q 0 -120 50 -80 Z" fill="#F6E08A" {...out} strokeWidth={4} />
  </g>
);

/** A block of ice, slightly glinting. */
export const IceBlock: React.FC<{ x: number; y: number; s?: number; melt?: number; glow?: boolean }> = ({ x, y, s = 1, melt = 0, glow }) => {
  const f = useCurrentFrame();
  const h = 140 * (1 - melt * 0.6);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {glow ? <ellipse cx={0} cy={-h / 2} rx={130} ry={100} fill="#E8F8FF" opacity={0.35 + 0.1 * Math.sin(f / 8)} /> : null}
      <path d={`M -90 0 V ${-h} L -60 ${-h - 30} H 110 V -30 L 90 0 Z`} fill={F.ice} {...out} />
      <path d={`M 90 0 V ${-h} L 110 ${-h - 30}`} fill="none" stroke={T.ink} strokeWidth={5} />
      <path d={`M -60 ${-h + 20} l 40 0 M -50 ${-h + 50} l 70 0`} stroke="#FFF" strokeWidth={8} strokeLinecap="round" opacity={0.8} />
      {melt ? <ellipse cx={0} cy={6} rx={140 + melt * 60} ry={16} fill="#8CC0DC" opacity={0.6} /> : null}
    </g>
  );
};

/** Big early tin can. dent = chisel dents; open 0..1 = lid prised up. */
export const Can: React.FC<{ x: number; y: number; s?: number; label?: string; dent?: number; open?: number }> = ({ x, y, s = 1, label = "ROAST BEEF", dent = 0, open = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-320} width={300} height={320} rx={18} fill={F.tin} {...out} />
    {[-280, -40].map((ry) => <path key={ry} d={`M -150 ${ry} H 150`} stroke={F.tinD} strokeWidth={10} />)}
    <rect x={-150} y={-230} width={300} height={150} fill="#E8D8B0" {...out} strokeWidth={5} />
    <Txt x={0} y={-170} size={40} fill={T.red}>{label}</Txt>
    <Txt x={0} y={-112} size={24} fill="#5A4A30">LONDON · 1813</Txt>
    <g transform={`translate(0 -320) rotate(${-open * 24} -150 0)`}>
      <ellipse cx={0} cy={0} rx={150} ry={30} fill="#D0D6DE" {...out} />
      {Array.from({ length: Math.round(dent * 8) }).map((_, i) => <path key={i} d={`M ${-120 + i * 34} ${-10 + (i % 2) * 14} l 14 10`} stroke={T.ink} strokeWidth={5} />)}
    </g>
  </g>
);

/** Hammer and chisel. strike 0..1 animates the hammer. */
export const Chisel: React.FC<{ x: number; y: number; s?: number; strike?: boolean }> = ({ x, y, s = 1, strike = true }) => {
  const f = useCurrentFrame();
  const k = strike ? Math.abs(Math.sin(f / 5)) : 0.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform="rotate(-20)">
        <rect x={-10} y={-180} width={20} height={150} fill="#9AA0A8" {...out} />
        <path d="M -10 -30 L 0 0 L 10 -30 Z" fill="#C8CED6" {...out} strokeWidth={4} />
        <rect x={-16} y={-200} width={32} height={30} fill={F.wood} {...out} />
      </g>
      <g transform={`translate(-70 ${-240 - k * 70}) rotate(${-30 + k * 30})`}>
        <rect x={-10} y={0} width={20} height={180} fill={F.wood} {...out} />
        <rect x={-50} y={-30} width={100} height={40} rx={8} fill="#6A6E76" {...out} />
      </g>
    </g>
  );
};

/** 1850s-style lever can opener. */
export const Opener: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -160 -20 Q -60 -60 60 -40 L 160 -80 L 170 -60 L 70 -10 Q -60 10 -160 20 Z" fill="#7A7E86" {...out} />
    <path d="M -170 -24 Q -200 0 -170 24 L -150 18 Q -170 0 -150 -18 Z" fill={F.woodD} {...out} strokeWidth={4} />
    <path d="M 160 -80 l 30 20 l -16 10" fill="#B8BEC6" {...out} strokeWidth={4} />
  </g>
);

/** Wooden icebox, metal-lined. open = door open showing the ice. */
export const Icebox: React.FC<{ x: number; y: number; s?: number; open?: boolean }> = ({ x, y, s = 1, open }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-420} width={340} height={420} rx={14} fill="#A8743A" {...out} />
    <rect x={-150} y={-400} width={300} height={150} fill="#8A5A2A" {...out} strokeWidth={4} />
    <rect x={-150} y={-230} width={300} height={210} fill="#8A5A2A" {...out} strokeWidth={4} />
    {open ? (
      <g>
        <rect x={-140} y={-392} width={280} height={134} fill="#C8D0D8" {...out} strokeWidth={4} />
        <IceBlock x={0} y={-262} s={0.8} />
        <path d="M -150 -400 L -260 -380 V -270 L -150 -250 Z" fill="#9A6A32" {...out} strokeWidth={4} />
      </g>
    ) : (
      [-330, -130].map((hy) => <rect key={hy} x={100} y={hy} width={34} height={14} rx={6} fill="#C8A040" {...out} strokeWidth={3} />)
    )}
  </g>
);

/** Ice tongs with a block. */
export const Tongs: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -80 0 Q -100 -120 0 -170 Q 100 -120 80 0" stroke="#4A4A50" strokeWidth={14} fill="none" />
    <IceBlock x={0} y={30} s={0.9} />
  </g>
);

/** Three-masted sailing ship, side-on, facing right. ice = cargo glow showing in the hold. */
export const Clipper: React.FC<{ x: number; y: number; s?: number; flip?: boolean; ice?: boolean; name?: string }> = ({ x, y, s = 1, flip, ice, name }) => {
  const f = useCurrentFrame();
  const bob = Math.sin(f / 14) * 6;
  const rock = Math.sin(f / 18) * 1.5;
  return (
    <g transform={`translate(${x} ${y + bob}) rotate(${rock}) scale(${flip ? -s : s} ${s})`}>
      <path d="M -330 -40 H 360 L 300 70 H -290 Z" fill="#5A3A22" {...out} />
      <path d="M -330 -40 H 360 L 350 -10 H -326 Z" fill="#E8D8B8" {...out} strokeWidth={4} />
      {[-200, -80, 40, 160, 280].map((px) => <circle key={px} cx={px} cy={20} r={12} fill="#2A1E14" />)}
      {ice ? (
        <g>
          <rect x={-240} y={-36} width={460} height={60} fill="#2A2420" />
          {[-200, -110, -20, 70, 160].map((bx) => <rect key={bx} x={bx} y={-30} width={70} height={44} fill={F.ice} {...out} strokeWidth={3} />)}
        </g>
      ) : null}
      {[-170, 40, 230].map((mx, i) => (
        <g key={mx}>
          <rect x={mx - 8} y={-460 + i * 30} width={16} height={430 - i * 30} fill={F.woodD} {...out} strokeWidth={4} />
          {[0, 1, 2].map((r) => (
            <path key={r} d={`M ${mx - 110 + r * 14} ${-430 + i * 30 + r * 120} Q ${mx} ${-400 + i * 30 + r * 120} ${mx + 110 - r * 14} ${-430 + i * 30 + r * 120} L ${mx + 100 - r * 14} ${-340 + i * 30 + r * 120} Q ${mx} ${-310 + i * 30 + r * 120} ${mx - 100 + r * 14} ${-340 + i * 30 + r * 120} Z`} fill="#F3ECDD" {...out} strokeWidth={4} />
          ))}
        </g>
      ))}
      <path d="M 360 -40 L 470 -120" stroke={F.woodD} strokeWidth={10} />
      {name ? <Txt x={0} y={58} size={30} fill="#F3ECDD">{name}</Txt> : null}
    </g>
  );
};

/** Bright sun. */
export const Sun: React.FC<{ x: number; y: number; r?: number; hot?: boolean }> = ({ x, y, r = 90, hot }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <circle cx={x} cy={y} r={r * 1.8} fill="#FFE8A0" opacity={0.35} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2 + f / 120;
        return <path key={i} d={`M ${x + Math.cos(a) * r * 1.2} ${y + Math.sin(a) * r * 1.2} L ${x + Math.cos(a) * r * 1.6} ${y + Math.sin(a) * r * 1.6}`} stroke={hot ? "#FF9A3A" : "#FFD24A"} strokeWidth={12} strokeLinecap="round" />;
      })}
      <circle cx={x} cy={y} r={r} fill={hot ? "#FFB43A" : "#FFD860"} {...out} />
    </g>
  );
};

/** Palm tree. */
export const Palm: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const w = Math.sin(f / 25) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M 0 0 Q 20 -180 -10 -360" stroke={T.ink} strokeWidth={34} fill="none" strokeLinecap="round" />
      <path d="M 0 0 Q 20 -180 -10 -360" stroke="#9A7448" strokeWidth={22} fill="none" strokeLinecap="round" />
      <g transform={`translate(-10 -360) rotate(${w})`}>
        {[-150, -100, -40, 20, 80, 140, 200].map((a) => (
          <path key={a} d={`M 0 0 Q ${Math.cos((a * Math.PI) / 180) * 120} ${Math.sin((a * Math.PI) / 180) * 120 - 40} ${Math.cos((a * Math.PI) / 180) * 220} ${Math.sin((a * Math.PI) / 180) * 220 + 20}`} stroke="#3E7A3A" strokeWidth={26} fill="none" strokeLinecap="round" />
        ))}
      </g>
    </g>
  );
};

/** Heat shimmer lines. */
export const Heat: React.FC<{ x: number; y: number; n?: number }> = ({ x, y, n = 3 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const k = ((f + i * 16) % 48) / 48;
        return <path key={i} d={`M ${x + i * 60} ${y - k * 90} q 16 -20 0 -40 t 0 -40`} stroke="#F09A4A" strokeWidth={8} fill="none" strokeLinecap="round" opacity={Math.sin(k * Math.PI)} />;
      })}
    </g>
  );
};

/** Thermometer showing a temperature, °C. */
export const Thermo: React.FC<{ x: number; y: number; s?: number; c: number }> = ({ x, y, s = 1, c }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-30} y={-300} width={60} height={300} rx={30} fill="#F3ECDD" {...out} />
    <rect x={-12} y={-20 - Math.max(10, Math.min(260, 60 + c * 6))} width={24} height={Math.max(10, Math.min(260, 60 + c * 6))} fill={c > 20 ? T.red : "#4F7FBF"} />
    <circle cx={0} cy={0} r={46} fill={c > 20 ? T.red : "#4F7FBF"} {...out} />
    <Txt x={110} y={-130} size={56}>{`${c}°C`}</Txt>
  </g>
);

/* ============================ sets ============================ */

/** Modern kitchen: a fridge, door open, cold light spilling out. */
export const ModernKitchen: React.FC<View & Kids & { open?: number; who?: Who }> = ({ open = 1, who, children, ...v }) => (
  <Stage mood={v.mood ?? "warm"} from={v.from} to={v.to} glow={open ? [[1040, 560, 520, "#CFEFFF", 0.5 * open]] : []}>
    <rect width={1920} height={1080} fill="#E8DCC8" />
    {Array.from({ length: 8 }).map((_, i) => Array.from({ length: 4 }).map((_, j) => <rect key={`${i}${j}`} x={120 + i * 110} y={420 + j * 60} width={104} height={54} fill="#F4EEE4" stroke="#D8CCB8" strokeWidth={3} />))}
    <rect x={80} y={660} width={680} height={280} fill="#5E7A8A" {...out} />
    <rect x={60} y={640} width={720} height={40} fill="#D8D0C4" {...out} />
    <rect x={160} y={160} width={520} height={200} rx={10} fill="#6E8A9A" {...out} />
    <rect x={880} y={140} width={420} height={800} rx={20} fill="#F4F6F8" {...out} />
    <rect x={900} y={160} width={380} height={760} rx={12} fill={open ? "#E8F6FF" : "#F4F6F8"} {...out} strokeWidth={4} />
    {open ? (
      <g opacity={open}>
        {[360, 560, 740].map((sy) => <rect key={sy} x={910} y={sy} width={360} height={10} fill="#C8D8E0" />)}
        <MilkJug x={980} y={358} s={0.9} />
        <rect x={1060} y={290} width={100} height={68} rx={10} fill="#F6D86A" {...out} strokeWidth={4} />
        <rect x={1180} y={300} width={80} height={58} rx={8} fill="#E8E2D8" {...out} strokeWidth={4} />
        <rect x={960} y={480} width={140} height={78} rx={12} fill="#9AB85A" opacity={0.85} {...out} strokeWidth={4} />
        <path d="M 1150 558 Q 1150 490 1200 490 Q 1250 490 1250 558 Z" fill="#B8D4E0" {...out} strokeWidth={4} />
        <path d="M 940 738 Q 990 690 1040 738 Z" fill="#7A9A4A" {...out} strokeWidth={4} />
        <path d="M 1300 160 L 1470 230 V 870 L 1300 920 Z" fill="#E8ECF0" {...out} />
      </g>
    ) : (
      <rect x={1240} y={300} width={16} height={180} rx={8} fill="#B8C0C8" />
    )}
    <Floor y={940} color="#B8A890" line="#A89878" />
    {who ? <Folk x={1640} y={1020} s={1} who={who} pose="point" expr="smile" flip /> : null}
    {children}
  </Stage>
);

/** Autumn farmyard, about 1700: thatched farmhouse, golden trees, the pig. */
export const Farmyard: React.FC<View & Kids & { pig?: boolean; family?: boolean; leaves?: boolean }> = ({ pig = true, family = true, leaves = true, children, ...v }) => {
  const f = useCurrentFrame();
  return (
    <Stage mood={v.mood ?? "warm"} from={v.from} to={v.to}>
      <rect width={1920} height={1080} fill="#E8B878" />
      <circle cx={1560} cy={220} r={90} fill="#FFE0A0" opacity={0.8} />
      <path d="M 0 520 Q 500 430 1000 480 T 1920 460 V 1080 H 0 Z" fill="#B89A4E" />
      {[160, 300, 1700, 1820].map((tx, i) => (
        <g key={tx}>
          <rect x={tx - 14} y={400} width={28} height={180} fill={F.woodD} {...out} strokeWidth={4} />
          <circle cx={tx} cy={380} r={90 + (i % 2) * 20} fill={i % 2 ? "#D8842A" : "#C8602A"} {...out} />
        </g>
      ))}
      <rect x={520} y={380} width={820} height={330} fill={F.plaster} {...out} />
      {[600, 760, 920, 1080, 1240].map((bx) => <path key={bx} d={`M ${bx} 380 V 710`} stroke={F.woodD} strokeWidth={14} />)}
      <path d="M 470 400 Q 520 250 700 220 H 1160 Q 1340 250 1390 400 Z" fill="#C8A048" {...out} />
      {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M ${540 + i * 60} 236 q -6 80 -20 160`} stroke="#9A7A30" strokeWidth={5} fill="none" />)}
      <rect x={1180} y={160} width={70} height={120} fill={F.brick} {...out} />
      <Smoke x={1215} y={150} h={220} n={6} size={24} o={0.5} color="#C8C0B8" />
      <rect x={880} y={560} width={110} height={150} fill={F.woodD} {...out} />
      <rect x={640} y={500} width={110} height={90} fill="#FFD88A" {...out} />
      <path d="M 0 700 H 1920 V 1080 H 0 Z" fill="#A88A54" {...out} />
      <rect x={40} y={720} width={420} height={18} fill={F.wood} {...out} strokeWidth={4} />
      <rect x={40} y={780} width={420} height={18} fill={F.wood} {...out} strokeWidth={4} />
      {[60, 200, 340, 440].map((px) => <rect key={px} x={px} y={700} width={18} height={140} fill={F.woodD} {...out} strokeWidth={4} />)}
      {leaves
        ? Array.from({ length: 14 }).map((_, i) => {
            const k = ((f * 0.8 + i * 37) % 300) / 300;
            const lx = (random(`lx${i}`) * 2000 + f * 1.5) % 2000;
            return <ellipse key={i} cx={lx} cy={-20 + k * 1100} rx={14} ry={8} fill={i % 2 ? "#D8842A" : "#C8602A"} transform={`rotate(${f * 3 + i * 40} ${lx} ${-20 + k * 1100})`} />;
          })
        : null}
      {pig ? <Pig x={1100} y={960} s={1.1} /> : null}
      {family ? (
        <g>
          <Folk x={560} y={1000} s={1} who="farmer" pose="point" expr="worry" />
          <Folk x={720} y={1010} s={0.95} who="farmW" pose="stand" expr="worry" seed={2} />
          <Folk x={840} y={1020} s={0.75} who="child" pose="stand" expr="shock" seed={3} />
        </g>
      ) : null}
      {children}
    </Stage>
  );
};

/** Farm kitchen, about 1700: hearth, hams on the beams, barrels, shelves. */
export const FarmKitchen: React.FC<View & Kids & { hams?: number; fire?: number; smoke?: number; barrels?: boolean; shelf?: React.ReactNode }> = ({ hams = 3, fire = 1, smoke = 0.3, barrels = true, shelf, children, ...v }) => {
  const g: Glow[] = [[420, 760, 420, "#FF9A40", 0.5 * fire]];
  return (
    <Stage mood={v.mood ?? "fire"} from={v.from} to={v.to} glow={g}>
      <rect width={1920} height={1080} fill={F.plaster} />
      <rect x={0} y={0} width={1920} height={150} fill="#4A3628" />
      {[300, 760, 1220, 1680].map((bx) => <rect key={bx} x={bx - 26} y={0} width={52} height={1080} fill={F.woodD} opacity={0.9} />)}
      <rect x={0} y={130} width={1920} height={50} fill={F.woodD} {...out} />
      <rect x={130} y={420} width={580} height={480} fill="#A8A2A8" {...out} />
      <path d="M 200 900 V 560 Q 200 500 260 500 H 580 Q 640 500 640 560 V 900 Z" fill="#2A1E1C" {...out} />
      <rect x={100} y={380} width={640} height={60} rx={8} fill={F.wood} {...out} />
      {fire ? <Fire x={420} y={890} s={1} level={fire} /> : null}
      {smoke ? <Smoke x={420} y={700} h={500} n={8} size={30} o={smoke} drift={30} color="#B8B0A8" /> : null}
      {Array.from({ length: hams }).map((_, i) => <Ham key={i} x={280 + i * 150} y={180} s={0.7} smoked={smoke > 0.5} swing={1} />)}
      <rect x={1040} y={320} width={600} height={20} fill={F.wood} {...out} strokeWidth={4} />
      <rect x={1040} y={520} width={600} height={20} fill={F.wood} {...out} strokeWidth={4} />
      {shelf}
      <Floor y={900} color="#8A7A64" line="#6E6052" />
      {barrels ? (
        <g>
          <Barrel x={1280} y={980} s={0.9} kind="salt" />
          <Barrel x={1560} y={990} s={0.95} kind="pork" />
        </g>
      ) : null}
      {children}
    </Stage>
  );
};

/** A table top close-up: whatever goes on it, against a warm wall. */
export const Table: React.FC<View & Kids & { mood?: Mood; wall?: string }> = ({ wall = F.plaster, children, ...v }) => (
  <Stage mood={v.mood ?? "warm"} from={v.from} to={v.to} glow={[[960, 500, 700, "#FFC070", 0.25]]}>
    <rect width={1920} height={1080} fill={wall} />
    {[380, 960, 1540].map((bx) => <rect key={bx} x={bx - 26} y={0} width={52} height={700} fill={F.woodD} opacity={0.5} />)}
    <rect x={0} y={700} width={1920} height={380} fill={F.wood} {...out} />
    {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M 0 ${760 + i * 70} H 1920`} stroke={F.woodD} strokeWidth={5} opacity={0.6} />)}
    {children}
  </Stage>
);

/** Stone pantry on the north side: cold window, shelves of food. */
export const Pantry: React.FC<View & Kids> = ({ children, ...v }) => (
  <Stage mood={v.mood ?? "cold"} from={v.from} to={v.to}>
    <Stone color="#A8A49A" line="#8A867C" />
    <rect x={820} y={120} width={280} height={240} fill="#9AB8D0" {...out} strokeWidth={12} />
    <path d="M 960 120 V 360 M 820 240 H 1100" stroke={T.ink} strokeWidth={8} />
    <Txt x={960} y={100} size={40} fill="#3E4C6A">N</Txt>
    {[460, 700].map((sy) => <rect key={sy} x={200} y={sy} width={1520} height={26} fill="#C8C0B4" {...out} />)}
    <Jar x={340} y={460} s={0.7} kind="pickle" />
    <Jar x={500} y={460} s={0.7} kind="jam" />
    <Butter x={680} y={460} s={1.1} />
    <MilkJug x={1260} y={460} s={1} />
    <PottedPot x={1480} y={460} s={0.7} />
    <Barrel x={420} y={940} s={0.8} kind="plain" />
    <DryString x={1150} y={720} w={460} kind="apple" />
    <Floor y={940} color="#8A867C" line="#6E6A62" />
    {children}
  </Stage>
);

/** Cellar cutaway: house above, steady cool room below ground. */
export const Cellar: React.FC<View & Kids & { thermo?: boolean }> = ({ thermo = true, children, ...v }) => (
  <Stage mood={v.mood ?? "cold"} from={v.from} to={v.to}>
    <rect width={1920} height={1080} fill="#BFD8E8" />
    <Sun x={1700} y={140} r={60} />
    <rect x={500} y={160} width={920} height={300} fill={F.plaster} {...out} />
    <path d="M 440 180 L 960 40 L 1480 180 Z" fill="#C8A048" {...out} />
    <rect y={460} width={1920} height={620} fill="#6A5442" {...out} />
    {Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={random(`c${i}`) * 1920} cy={480 + random(`d${i}`) * 580} r={6 + random(`e${i}`) * 10} fill="#5A4636" />)}
    <rect x={600} y={540} width={720} height={400} fill="#3E3630" {...out} />
    <Stone x={604} y={544} w={712} h={392} color="#7A746C" line="#5E5850" scale={0.6} />
    <rect x={640} y={840} width={640} height={20} fill={F.wood} {...out} strokeWidth={4} />
    <Barrel x={720} y={930} s={0.55} kind="plain" />
    <Jar x={900} y={840} s={0.55} kind="kraut" />
    <Butter x={1040} y={840} s={0.9} />
    <MilkJug x={1180} y={840} s={0.8} />
    <path d="M 520 460 L 600 540" stroke={T.ink} strokeWidth={8} />
    {thermo ? <Thermo x={1500} y={900} s={0.9} c={10} /> : null}
    {children}
  </Stage>
);

/** Springhouse: stone hut over a stream, jugs and butter standing in running water. */
export const Springhouse: React.FC<View & Kids & { cut?: boolean }> = ({ cut = true, children, ...v }) => {
  const f = useCurrentFrame();
  return (
    <Stage mood={v.mood ?? "day"} from={v.from} to={v.to}>
      <rect width={1920} height={1080} fill="#C8E0E8" />
      <path d="M 0 520 Q 600 440 1200 500 T 1920 480 V 1080 H 0 Z" fill={F.grass} />
      {[180, 1760].map((tx) => <g key={tx}><rect x={tx - 16} y={360} width={32} height={200} fill={F.woodD} {...out} strokeWidth={4} /><circle cx={tx} cy={340} r={110} fill="#5E8A3A" {...out} /></g>)}
      <path d="M 0 900 Q 500 860 960 880 T 1920 860 V 1000 Q 1400 1020 960 1000 T 0 1010 Z" fill="#6AA8C8" {...out} />
      {Array.from({ length: 8 }).map((_, i) => {
        const k = ((f * 2 + i * 120) % 1920);
        return <path key={i} d={`M ${k} ${920 + (i % 3) * 26} h 60`} stroke="#E8F8FF" strokeWidth={6} strokeLinecap="round" opacity={0.8} />;
      })}
      <rect x={560} y={500} width={800} height={460} fill={cut ? "#5E5850" : "#9A948C"} {...out} />
      {!cut ? <Stone x={564} y={504} w={792} h={452} color="#9A948C" line="#7A746C" scale={0.5} /> : null}
      <path d="M 500 520 L 960 330 L 1420 520 Z" fill="#7A6A5A" {...out} />
      {cut ? (
        <g>
          <path d="M 580 880 Q 960 860 1340 880 V 950 H 580 Z" fill="#6AA8C8" />
          {Array.from({ length: 6 }).map((_, i) => {
            const k = ((f * 2 + i * 130) % 760);
            return <path key={i} d={`M ${580 + k} ${896 + (i % 2) * 24} h 40`} stroke="#E8F8FF" strokeWidth={5} strokeLinecap="round" />;
          })}
          <MilkJug x={720} y={930} s={1.1} />
          <MilkJug x={880} y={930} s={1} />
          <Butter x={1060} y={930} s={1.2} />
          <MilkJug x={1220} y={930} s={1.05} />
          <rect x={560} y={500} width={800} height={460} fill="none" {...out} />
        </g>
      ) : (
        <path d="M 900 960 V 760 H 1020 V 960" fill={F.woodD} {...out} />
      )}
      {children}
    </Stage>
  );
};

/** Domed brick ice house in the trees. cut = cross-section; fill 0..1 = ice stacked. */
export const IceHouse: React.FC<View & Kids & { cut?: boolean; fill?: number; snow?: boolean; summer?: boolean }> = ({ cut = true, fill = 1, snow, summer, children, ...v }) => (
  <Stage mood={v.mood ?? (summer ? "day" : "cold")} from={v.from} to={v.to}>
    <rect width={1920} height={1080} fill={summer ? "#BFE0F0" : "#C8D4E0"} />
    {summer ? <Sun x={1640} y={160} r={70} hot /> : null}
    <path d="M 0 460 H 1920 V 1080 H 0 Z" fill={snow ? "#EEF2F6" : "#6A5442"} />
    <path d="M 0 440 Q 960 400 1920 440 V 470 H 0 Z" fill={snow ? "#F6F8FA" : F.grass} {...out} />
    {[260, 420, 1500, 1660].map((tx, i) => (
      <g key={tx}>
        <rect x={tx - 20} y={200} width={40} height={250} fill={F.woodD} {...out} strokeWidth={4} />
        <circle cx={tx} cy={180} r={120 + (i % 2) * 20} fill={snow ? "#E8EEF2" : "#4E7A3A"} {...out} />
      </g>
    ))}
    {cut ? (
      <g>
        <path d="M 620 460 Q 620 240 960 220 Q 1300 240 1300 460 Z" fill={F.brick} {...out} />
        <path d="M 680 460 Q 680 290 960 276 Q 1240 290 1240 460 Z" fill="#2A2420" />
        <path d="M 680 460 V 960 Q 960 1040 1240 960 V 460 Z" fill="#2A2420" {...out} />
        <path d={`M 700 950 Q 960 1020 1220 950 L 1220 ${960 - 500 * fill} H 700 Z`} fill={F.straw} />
        {Array.from({ length: Math.round(fill * 5) }).map((_, r) =>
          Array.from({ length: 4 }).map((_, c) => <rect key={`${r}${c}`} x={730 + c * 120} y={880 - r * 96} width={100} height={78} fill={F.ice} {...out} strokeWidth={4} />),
        )}
        {Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M ${700 + random(`s${i}`) * 520} ${960 - random(`t${i}`) * 480 * fill} l 30 -8`} stroke={F.strawD} strokeWidth={4} />)}
        <rect x={900} y={380} width={120} height={80} fill={F.woodD} {...out} />
      </g>
    ) : (
      <g>
        <path d="M 640 470 Q 640 230 960 210 Q 1280 230 1280 470 Z" fill={snow ? "#F4F6F8" : "#5E8A3A"} {...out} />
        <path d="M 900 470 V 380 Q 900 340 960 340 Q 1020 340 1020 380 V 470 Z" fill={F.brick} {...out} />
        <path d="M 920 470 V 390 Q 920 360 960 360 Q 1000 360 1000 390 V 470 Z" fill={F.woodD} {...out} strokeWidth={4} />
      </g>
    )}
    {snow ? <Snow n={50} speed={2} /> : null}
    {children}
  </Stage>
);

/** Frozen pond: workers cutting and sawing ice blocks. */
export const Pond: React.FC<View & Kids & { workers?: boolean }> = ({ workers = true, children, ...v }) => {
  const f = useCurrentFrame();
  return (
    <Stage mood={v.mood ?? "cold"} from={v.from} to={v.to}>
      <rect width={1920} height={1080} fill="#C8D8E8" />
      <path d="M 0 420 Q 960 360 1920 420 V 1080 H 0 Z" fill="#EEF2F6" />
      {[200, 380, 1560, 1740].map((tx) => <g key={tx}><rect x={tx - 12} y={250} width={24} height={180} fill={F.woodD} {...out} strokeWidth={4} /><path d={`M ${tx} 120 L ${tx - 80} 320 H ${tx + 80} Z`} fill="#4E6A5A" {...out} /></g>)}
      <ellipse cx={960} cy={780} rx={860} ry={240} fill="#A8D0E4" {...out} />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M ${300 + i * 240} 600 L ${260 + i * 240} 980`} stroke="#E8F6FF" strokeWidth={5} opacity={0.8} />)}
      {[0, 1, 2].map((i) => <path key={i} d={`M 220 ${680 + i * 100} H 1700`} stroke="#E8F6FF" strokeWidth={5} opacity={0.8} />)}
      <IceBlock x={1450} y={760} s={0.8} />
      <IceBlock x={1600} y={800} s={0.7} />
      <path d="M 700 760 h 180 v 80 h -180 Z" fill="#2E5A7A" {...out} strokeWidth={4} />
      {workers ? (
        <g>
          <Folk x={620} y={820} s={0.9} who="worker" pose="poke" expr="cold" seed={2} />
          <Folk x={1040} y={830} s={0.9} who="farmer" pose="hold" expr="cold" flip seed={4} item={<rect x={-10} y={-120} width={16} height={200} fill="#8A8E96" stroke={T.ink} strokeWidth={4} transform={`rotate(${Math.sin(f / 4) * 10})`} />} />
        </g>
      ) : null}
      <Snow n={30} speed={1.5} />
      {children}
    </Stage>
  );
};

/** A grand summer dinner: ice-cold drinks and an ice pudding. */
export const Feast: React.FC<View & Kids> = ({ children, ...v }) => (
  <Stage mood={v.mood ?? "warm"} from={v.from} to={v.to} glow={[[960, 500, 600, "#FFD080", 0.35]]}>
    <rect width={1920} height={1080} fill="#B8C890" />
    {[200, 700, 1220, 1720].map((wx) => <rect key={wx} x={wx - 120} y={120} width={240} height={400} rx={10} fill="#DCEFF8" {...out} strokeWidth={12} />)}
    <rect x={0} y={560} width={1920} height={60} fill="#8A6A44" {...out} />
    <rect x={160} y={640} width={1600} height={120} fill="#F6F0E4" {...out} />
    <path d="M 160 760 H 1760 L 1720 1080 H 200 Z" fill="#F0E8D8" {...out} />
    <path d="M 840 640 Q 840 520 960 470 Q 1080 520 1080 640 Z" fill="#F4E8F0" {...out} />
    <path d="M 860 600 Q 960 560 1060 600" stroke="#E8A8C0" strokeWidth={10} fill="none" />
    <circle cx={960} cy={466} r={16} fill={T.red} {...out} strokeWidth={4} />
    {[420, 560, 1360, 1500].map((gx) => (
      <g key={gx}>
        <path d={`M ${gx - 34} 540 H ${gx + 34} L ${gx + 24} 640 H ${gx - 24} Z`} fill="#DCEFF8" {...out} strokeWidth={4} />
        <rect x={gx - 16} y={580} width={24} height={20} fill="#FFF" opacity={0.9} />
      </g>
    ))}
    <ellipse cx={1200} cy={700} rx={110} ry={30} fill="#C8CED6" {...out} />
    <path d="M 1110 690 Q 1200 640 1290 690" fill="#E8A87A" {...out} strokeWidth={4} />
    <Folk x={300} y={1020} s={1} who="wigman" pose="point" expr="smile" />
    <Folk x={1660} y={1020} s={1} who="georgeW" pose="stand" expr="smile" flip seed={2} />
    {children}
  </Stage>
);

/** Boston wharf in winter: ice blocks waiting, the ship loading. */
export const Wharf: React.FC<View & Kids & { ship?: boolean; blocks?: number; snow?: boolean }> = ({ ship = true, blocks = 6, snow = true, children, ...v }) => (
  <Stage mood={v.mood ?? "cold"} from={v.from} to={v.to}>
    <rect width={1920} height={1080} fill="#B8C8D8" />
    {[120, 300, 480].map((bx, i) => <rect key={bx} x={bx} y={260 - i * 30} width={150} height={400} fill={i % 2 ? "#A86A4A" : "#8A5A3E"} {...out} />)}
    <rect y={640} width={1920} height={440} fill="#5E7A98" />
    {ship ? <Clipper x={1240} y={700} s={1} ice /> : null}
    <rect x={0} y={760} width={1000} height={320} fill="#8A6A44" {...out} />
    {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M ${i * 130} 760 V 1080`} stroke={F.woodD} strokeWidth={5} />)}
    {Array.from({ length: blocks }).map((_, i) => <IceBlock key={i} x={160 + (i % 3) * 200} y={900 - Math.floor(i / 3) * 140} s={0.85} />)}
    <Folk x={820} y={1020} s={1} who="gent" pose="point" expr="smile" flip />
    {snow ? <Snow n={60} speed={2} /> : null}
    {children}
  </Stage>
);

/** Tropical port (Martinique or Calcutta): blazing sun, the ice being unloaded. */
export const HotPort: React.FC<View & Kids & { place?: "caribbean" | "india"; melt?: number; ship?: boolean; crowd?: boolean }> = ({ place = "caribbean", melt = 0, ship = true, crowd = true, children, ...v }) => {
  const india = place === "india";
  return (
    <Stage mood={v.mood ?? "day"} from={v.from} to={v.to}>
      <rect width={1920} height={1080} fill={india ? "#F0C890" : "#8ED0F0"} />
      <Sun x={1640} y={170} r={90} hot />
      {india ? (
        <g>
          {[200, 420, 640].map((bx, i) => <rect key={bx} x={bx} y={300 - i * 30} width={200} height={360} fill={i % 2 ? "#E8C8A0" : "#D8A878"} {...out} />)}
          <path d="M 420 270 Q 520 160 620 270" fill="#E8C8A0" {...out} />
        </g>
      ) : (
        <g>
          <Palm x={200} y={700} s={1} />
          <Palm x={420} y={720} s={0.8} />
        </g>
      )}
      <rect y={640} width={1920} height={440} fill={F.sea} />
      {ship ? <Clipper x={1360} y={700} s={0.95} flip ice /> : null}
      <rect x={0} y={760} width={1040} height={320} fill={F.sand} {...out} />
      <IceBlock x={560} y={920} s={1.1} melt={melt} glow />
      <Heat x={480} y={820} n={3} />
      {crowd ? (
        <g>
          <Folk x={260} y={1020} s={0.95} who={india ? "deen" : "sailor"} pose="point" expr="shock" />
          <Folk x={860} y={1030} s={0.95} who={india ? "kurta" : "worker"} pose="up" expr="smile" flip seed={3} />
        </g>
      ) : null}
      {children}
    </Stage>
  );
};

/** Open sea: the ice ship under sail. */
export const OpenSea: React.FC<View & Kids & { hot?: boolean; name?: string }> = ({ hot, name, children, ...v }) => {
  const f = useCurrentFrame();
  return (
    <Stage mood={v.mood ?? "day"} from={v.from} to={v.to}>
      <rect width={1920} height={1080} fill={hot ? "#F8D8A0" : "#A8D8F0"} />
      {hot ? <Sun x={360} y={180} r={80} hot /> : <Sun x={1600} y={160} r={60} />}
      <rect y={620} width={1920} height={460} fill={hot ? "#2E8AB0" : F.sea} />
      {Array.from({ length: 10 }).map((_, i) => {
        const wx = ((i * 230 - f * 3) % 2100 + 2100) % 2100 - 100;
        return <path key={i} d={`M ${wx} ${700 + (i % 4) * 80} q 30 -20 60 0 t 60 0`} stroke="#E8F8FF" strokeWidth={6} fill="none" strokeLinecap="round" />;
      })}
      <Clipper x={960} y={720} s={1.15} ice name={name} />
      <Wind x={1800} y={300} dx={-600} n={3} gap={90} color="#FFFFFF" />
      {children}
    </Stage>
  );
};

/** World map with the ice route from Boston. stops: 0 = Boston only, 1 = Martinique, 2 = Calcutta. */
export const IceMap: React.FC<{ stops?: number; draw?: number }> = ({ stops = 2, draw = 1 }) => (
  <g>
    <rect x={60} y={60} width={1800} height={960} rx={30} fill="#9ACAE0" {...out} />
    <path d="M 220 220 Q 320 160 460 200 Q 560 260 520 360 Q 480 420 420 430 Q 400 520 460 600 Q 520 700 470 800 Q 420 760 380 640 Q 300 520 260 420 Q 180 320 220 220 Z" fill="#D8C890" {...out} />
    <path d="M 860 200 Q 1000 160 1120 220 Q 1160 300 1080 340 Q 1020 360 980 420 Q 1060 500 1040 640 Q 980 760 920 700 Q 880 560 840 480 Q 800 380 860 200 Z" fill="#D8C890" {...out} />
    <path d="M 1120 220 Q 1400 160 1680 240 Q 1720 340 1600 400 Q 1480 420 1440 520 Q 1400 600 1360 520 Q 1320 440 1240 420 Q 1160 380 1120 220 Z" fill="#D8C890" {...out} />
    {stops >= 1 ? <path d={`M 430 330 Q 470 400 480 470`} stroke={T.red} strokeWidth={10} fill="none" strokeDasharray="22 14" strokeLinecap="round" /> : null}
    {stops >= 2 ? <path d="M 440 340 Q 700 560 900 820 Q 1060 900 1180 760 Q 1300 600 1380 520" stroke={T.red} strokeWidth={10} fill="none" strokeDasharray={`${22 * draw} 14`} strokeLinecap="round" opacity={draw} /> : null}
    {[[430, 330, "Boston"], ...(stops >= 1 ? [[480, 470, "Martinique"]] : []), ...(stops >= 2 ? [[1380, 520, "Calcutta"]] : [])].map(([x, y, n]) => (
      <g key={n as string}>
        <circle cx={x as number} cy={y as number} r={18} fill={T.gold} {...out} />
        <Txt x={(x as number) + (n === "Martinique" ? 150 : 0)} y={(y as number) - 34} size={44}>{n as string}</Txt>
      </g>
    ))}
  </g>
);

/** 1850s American kitchen with an icebox; the iceman at the door. */
export const IceboxKitchen: React.FC<View & Kids & { iceman?: boolean; open?: boolean }> = ({ iceman = true, open, children, ...v }) => (
  <Stage mood={v.mood ?? "sepia"} from={v.from} to={v.to}>
    <rect width={1920} height={1080} fill="#D8C8A8" />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M ${i * 170} 0 V 900`} stroke="#C8B490" strokeWidth={22} />)}
    <rect x={1380} y={260} width={300} height={640} fill="#6A4A2E" {...out} />
    <rect x={1410} y={290} width={240} height={250} fill="#B8D0E0" {...out} strokeWidth={6} />
    <Floor y={900} color="#8A6A44" line="#6A4E30" />
    <Icebox x={780} y={920} s={1.2} open={open} />
    {iceman ? <Folk x={1290} y={1000} s={1} who="worker" pose="hold" expr="smile" flip item={<g transform="scale(0.5)"><Tongs x={0} y={0} /></g>} /> : null}
    <Folk x={300} y={1000} s={1} who="lady1840" pose="point" expr="smile" />
    {children}
  </Stage>
);

/** Appert's workshop: glass jars sealed and boiled in a big copper pot. */
export const Workshop: React.FC<View & Kids & { boil?: boolean; who?: boolean }> = ({ boil = true, who = true, children, ...v }) => {
  const f = useCurrentFrame();
  return (
    <Stage mood={v.mood ?? "warm"} from={v.from} to={v.to} glow={[[860, 880, 400, "#FF9A40", 0.5]]}>
      <rect width={1920} height={1080} fill="#C8B490" />
      {Array.from({ length: 4 }).map((_, i) => <rect key={i} x={1180 + i * 150} y={300} width={110} height={360} fill="none" stroke="#9A8460" strokeWidth={10} />)}
      {[1260, 1410, 1560].map((jx) => <Jar key={jx} x={jx} y={480} s={0.5} kind="appert" />)}
      <rect x={1180} y={480} width={480} height={18} fill={F.wood} {...out} strokeWidth={4} />
      <Floor y={940} color="#7A6A54" line="#5E5040" />
      <rect x={600} y={860} width={520} height={80} fill="#5A5450" {...out} />
      <Fire x={860} y={940} s={0.7} />
      <path d="M 560 860 Q 560 640 620 620 H 1100 Q 1160 640 1160 860 Z" fill="#C87A3A" {...out} />
      <ellipse cx={860} cy={620} rx={240} ry={34} fill="#6A9AB8" {...out} />
      {[700, 800, 920, 1020].map((jx) => <Jar key={jx} x={jx} y={660} s={0.42} kind="appert" />)}
      {boil
        ? Array.from({ length: 6 }).map((_, i) => {
            const k = ((f + i * 10) % 40) / 40;
            return <circle key={i} cx={680 + i * 70} cy={620 - k * 30} r={10 + k * 8} fill="#E8F4FA" opacity={1 - k} />;
          })
        : null}
      {boil ? <Smoke x={860} y={600} h={340} n={6} size={40} o={0.45} drift={20} color="#F0F0F0" /> : null}
      {who ? <Folk x={330} y={1010} s={1.05} who="wigman" pose="point" expr="smile" /> : null}
      {children}
    </Stage>
  );
};

/** London cannery, 1810s: rows of cans, a worker soldering lids. */
export const Cannery: React.FC<View & Kids> = ({ children, ...v }) => (
  <Stage mood={v.mood ?? "dusk"} from={v.from} to={v.to} glow={[[700, 760, 260, "#FFB060", 0.6]]}>
    <rect width={1920} height={1080} fill="#8A8A90" />
    {Array.from({ length: 5 }).map((_, i) => <rect key={i} x={160 + i * 340} y={120} width={200} height={300} fill="#B8C0C8" {...out} strokeWidth={10} />)}
    <Floor y={900} color="#5E5A56" line="#4A4642" />
    <rect x={200} y={760} width={1520} height={40} fill={F.wood} {...out} />
    {Array.from({ length: 9 }).map((_, i) => <Can key={i} x={980 + (i % 5) * 150} y={760 - Math.floor(i / 5) * 0} s={0.4} label="BEEF" />)}
    {Array.from({ length: 4 }).map((_, i) => <Can key={`t${i}`} x={1055 + i * 150} y={630} s={0.4} label="MUTTON" />)}
    <Brazier x={560} y={900} />
    <Folk x={700} y={980} s={1} who="worker" pose="hold" expr="ok" seed={4} item={<rect x={-6} y={-90} width={12} height={110} fill="#6A6E76" stroke={T.ink} strokeWidth={3} />} />
    {children}
  </Stage>
);

const Brazier: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>
    <path d={`M ${x - 60} ${y} L ${x - 40} ${y - 120} H ${x + 40} L ${x + 60} ${y} Z`} fill="#4A4A50" {...out} />
    <Fire x={x} y={y - 110} s={0.4} />
  </g>
);

/** A soldier's camp at dusk: tent, fire, a man with a can and a problem. */
export const Camp: React.FC<View & Kids & { tool?: "chisel" | "bayonet" | "rock" | "opener" | "none"; who?: Who; expr?: "worry" | "shock" | "smile" | "ok" }> = ({ tool = "chisel", who = "railman", expr = "worry", children, ...v }) => {
  const f = useCurrentFrame();
  return (
    <Stage mood={v.mood ?? "dusk"} from={v.from} to={v.to} glow={[[420, 860, 300, "#FF9A40", 0.6]]}>
      <rect width={1920} height={1080} fill="#E0A878" />
      <path d="M 0 600 Q 700 520 1400 580 T 1920 560 V 1080 H 0 Z" fill="#8A8A54" />
      <path d="M 1300 820 L 1560 420 L 1820 820 Z" fill="#E8DCC0" {...out} />
      <path d="M 1560 420 L 1540 820 M 1560 420 L 1600 820" stroke={T.ink} strokeWidth={5} />
      <path d="M 0 820 H 1920 V 1080 H 0 Z" fill="#7A7448" {...out} />
      <Fire x={420} y={900} s={0.8} />
      <Can x={1000} y={960} s={0.85} dent={tool === "opener" ? 0 : 1} open={tool === "opener" ? 0.6 : 0} />
      {tool === "chisel" ? <Chisel x={1010} y={690} s={0.9} /> : null}
      {tool === "bayonet" ? <path d={`M 1150 ${560 + Math.sin(f / 4) * 20} L 1020 680`} stroke="#9AA0A8" strokeWidth={14} strokeLinecap="round" /> : null}
      {tool === "rock" ? <ellipse cx={1080} cy={600 + Math.abs(Math.sin(f / 5)) * -60} rx={60} ry={44} fill="#8A847C" {...out} /> : null}
      {tool === "opener" ? <Opener x={1060} y={660} s={0.9} /> : null}
      <Folk x={1300} y={1010} s={1.05} who={who} pose="poke" expr={expr} flip seed={2} />
      {children}
    </Stage>
  );
};

/** Supermarket shelf today: bacon, ham, pickles, jam, smoked salmon. */
export const Shelf: React.FC<View & Kids> = ({ children, ...v }) => (
  <Stage mood={v.mood ?? "day"} from={v.from} to={v.to}>
    <rect width={1920} height={1080} fill="#EEF2F4" />
    {[380, 700].map((sy) => <rect key={sy} x={120} y={sy} width={1680} height={30} fill="#C8D0D8" {...out} />)}
    <Jar x={300} y={380} s={0.8} kind="pickle" />
    <Jar x={500} y={380} s={0.8} kind="jam" />
    <Jar x={700} y={380} s={0.8} kind="kraut" />
    <Ham x={1000} y={60} s={0.9} smoked />
    <rect x={1260} y={260} width={240} height={120} rx={14} fill="#E89A8A" {...out} />
    <path d="M 1280 300 q 40 -20 80 0 t 80 0 t 60 0" stroke="#F6E0D8" strokeWidth={10} fill="none" />
    <rect x={1540} y={280} width={220} height={100} rx={14} fill="#F0A070" {...out} />
    <path d="M 1560 320 q 30 -16 60 0 t 60 0 t 60 0" stroke="#FFE0C8" strokeWidth={10} fill="none" />
    {Array.from({ length: 5 }).map((_, i) => <Can key={i} x={340 + i * 300} y={700} s={0.55} label={["BEANS", "SOUP", "PEACHES", "TUNA", "TOMATO"][i]} />)}
    <Floor y={940} color="#D8DCE0" line="#C8CCD0" />
    {children}
  </Stage>
);

export { Snow };
