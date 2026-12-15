import React from "react";
import { random, useCurrentFrame } from "remotion";
import { ease } from "../../lib/anim";
import { Fire, Key, Mood, out, Smoke, Stage, T } from "../../timetales/kit";
import { Txt } from "../castles/sets";

/*
 * TT09 sets: how people washed their hair before shampoo.
 * Grades: clean bright modern shower; candlelit Georgian green-and-gold for 1780 London;
 * golden sunlit sandstone for Egypt; steamy amber for the Roman baths; smoky cold
 * hearth-light for medieval lye; parchment sepia for herbals; warm marigold for India;
 * powdery sepia for the wig salon; lamplit plum for the Victorian vanity;
 * sepia Regency London for the coffee house; breezy seaside blue for Brighton.
 */

export const P = {
  tile: "#E6EEF2",
  tileD: "#C8D6DE",
  georgian: "#4E6A58",
  georgianD: "#3A5244",
  gold: "#C9A043",
  sand: "#E8C890",
  sandD: "#C9A06A",
  sky: "#BFDDEE",
  water: "#5FA8C8",
  waterL: "#CFE8FA",
  stone: "#8E8A84",
  stoneD: "#6A6660",
  ash: "#9A948C",
  wood: "#8A5A32",
  woodD: "#5E3E22",
  parch: "#EFE2C4",
  parchD: "#C9B48A",
  marigold: "#E8A030",
  plum: "#4A3442",
  powder: "#F2EEE6",
  sea: "#4E8AB0",
  foam: "#FFFFFF",
  red: "#A8322A",
  green: "#5E8A3A",
};

type View = { from?: Key; to?: Key; mood?: Mood };
type Kids = { children?: React.ReactNode };

/* ------------------------- props ------------------------- */

const BOTTLE_C = ["#E07A9A", "#5FA8C8", "#7AB86A", "#E8B040", "#9A7AC8", "#E86A4A", "#4AB8B0", "#F2F2F2"];

/** Modern plastic bottle with a cap and a label. */
export const Bottle: React.FC<{ x: number; y: number; s?: number; c?: string; label?: string; pump?: boolean }> = ({ x, y, s = 1, c = BOTTLE_C[0], label, pump }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -50 0 V -170 Q -50 -200 -20 -210 H 20 Q 50 -200 50 -170 V 0 Z" fill={c} {...out} />
    {pump ? <path d="M -14 -210 V -250 H 30 V -236" fill="none" stroke={T.ink} strokeWidth={12} /> : <rect x={-22} y={-236} width={44} height={28} rx={6} fill="#F4F4F4" {...out} strokeWidth={5} />}
    <rect x={-38} y={-140} width={76} height={80} rx={8} fill="#FFFFFFCC" />
    {label ? <Txt x={0} y={-92} size={18}>{label}</Txt> : <path d="M -26 -112 H 26 M -26 -92 H 16" stroke="#9AA4AE" strokeWidth={6} />}
  </g>
);

/** Large bust of a 1780s lady with a towering powdered hairstyle. powder 0..1, mouse peeks out. */
export const Bust: React.FC<{ x: number; y: number; s?: number; powder?: number; mouse?: boolean; lice?: boolean; feather?: boolean }> = ({ x, y, s = 1, powder = 1, mouse, lice, feather = true }) => {
  const f = useCurrentFrame();
  const hair = powder > 0.5 ? P.powder : "#7A4A2A";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* gown and shoulders */}
      <path d="M -330 420 Q -300 220 -110 200 H 110 Q 300 220 330 420 Z" fill="#7A9AB8" {...out} />
      <path d="M -120 205 Q 0 300 120 205" fill="#F0C8A8" {...out} strokeWidth={6} />
      <path d="M -150 230 Q 0 330 150 230" fill="none" stroke="#F6F0E4" strokeWidth={16} />
      <rect x={-40} y={100} width={80} height={120} fill="#F0C8A8" {...out} strokeWidth={6} />
      {/* hair tower */}
      <path d="M -150 20 Q -210 -180 -150 -380 Q -60 -560 40 -560 Q 170 -540 170 -360 Q 210 -180 150 20 Z" fill={hair} {...out} />
      {[-300, -220, -140, -60].map((yy, i) => <path key={i} d={`M -150 ${yy} Q 0 ${yy - 40} 150 ${yy}`} stroke={powder > 0.5 ? "#D8D2C6" : "#5A3420"} strokeWidth={8} fill="none" />)}
      {[[-170, -40], [170, -40], [-180, 40], [180, 40]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={34} fill={hair} {...out} strokeWidth={6} />)}
      {feather ? <path d="M 60 -540 Q 160 -700 110 -760 Q 60 -660 40 -560 Z" fill="#E8C8D0" {...out} strokeWidth={6} /> : null}
      <path d="M -100 -440 q 40 -30 80 0 q -40 40 -80 0" fill="#C9A043" {...out} strokeWidth={5} />
      {/* face */}
      <ellipse cx={0} cy={20} rx={120} ry={140} fill="#F0C8A8" {...out} />
      <circle cx={-44} cy={0} r={12} fill={T.ink} />
      <circle cx={44} cy={0} r={12} fill={T.ink} />
      <circle cx={-70} cy={60} r={22} fill="#E8909A" opacity={0.6} />
      <circle cx={70} cy={60} r={22} fill="#E8909A" opacity={0.6} />
      <path d="M -30 80 Q 0 100 30 80" stroke={T.ink} strokeWidth={8} fill="none" strokeLinecap="round" />
      <circle cx={60} cy={40} r={5} fill={T.ink} />
      {powder > 0.5 ? Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={-160 + random(`p${i}`) * 320} cy={-500 + ((random(`q${i}`) * 500 + f * 2) % 520)} r={5} fill="#FFFFFF" opacity={0.7} />) : null}
      {lice ? Array.from({ length: 8 }).map((_, i) => <ellipse key={i} cx={-120 + random(`l${i}`) * 240 + Math.sin(f / 5 + i) * 4} cy={-420 + random(`m${i}`) * 380} rx={7} ry={5} fill="#3A2A1E" />) : null}
      {mouse ? (
        <g transform={`translate(110 ${-300 - 20 * Math.abs(Math.sin(f / 10))})`}>
          <ellipse cx={0} cy={0} rx={46} ry={34} fill="#8A807A" {...out} strokeWidth={6} />
          <circle cx={-26} cy={-34} r={16} fill="#A89A94" {...out} strokeWidth={5} />
          <circle cx={20} cy={-36} r={16} fill="#A89A94" {...out} strokeWidth={5} />
          <circle cx={-10} cy={-6} r={5} fill={T.ink} />
          <circle cx={14} cy={-6} r={5} fill={T.ink} />
          <circle cx={2} cy={10} r={6} fill="#E8A0A8" />
        </g>
      ) : null}
    </g>
  );
};

/** Egyptian wig on a stand. */
export const WigStand: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-14} y={-200} width={28} height={200} fill={P.wood} {...out} strokeWidth={5} />
    <rect x={-70} y={-16} width={140} height={20} fill={P.woodD} {...out} strokeWidth={5} />
    <ellipse cx={0} cy={-250} rx={60} ry={70} fill="#C9A07A" {...out} />
    <path d="M -90 -260 Q -90 -350 0 -350 Q 90 -350 90 -260 V -120 H -90 Z" fill="#1E1A1A" {...out} />
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${-80 + i * 20} -300 V -124`} stroke="#3A3434" strokeWidth={5} />)}
    <path d="M -90 -150 H 90" stroke={P.gold} strokeWidth={12} />
  </g>
);

/** Shallow basin of water. */
export const Basin: React.FC<{ x: number; y: number; s?: number; c?: string; foam?: number; film?: boolean }> = ({ x, y, s = 1, c = "#C27A48", foam = 0, film }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -180 -60 Q -160 40 0 40 Q 160 40 180 -60 Z" fill={c} {...out} />
    <ellipse cx={0} cy={-60} rx={180} ry={34} fill={P.water} {...out} />
    {film ? <ellipse cx={0} cy={-60} rx={150} ry={24} fill="#D8D0B8" opacity={0.85} /> : null}
    {foam > 0 ? Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={-140 + i * 25} cy={-70 - (i % 3) * 14} r={(18 + (i % 4) * 6) * foam} fill={P.foam} {...out} strokeWidth={4} />) : null}
  </g>
);

/** Roman strigil: curved metal scraper. */
export const Strigil: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-30} y={-20} width={140} height={40} rx={14} fill={P.woodD} {...out} />
    <path d="M -30 0 Q -200 -10 -260 -140 Q -270 -170 -240 -160 Q -180 -60 -30 -30 Z" fill="#B8A06A" {...out} />
  </g>
);

/** Small oil flask (aryballos). */
export const Flask: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={-60} r={60} fill="#B8653E" {...out} />
    <rect x={-16} y={-150} width={32} height={40} fill="#B8653E" {...out} strokeWidth={5} />
    <ellipse cx={0} cy={-150} rx={30} ry={10} fill="#B8653E" {...out} strokeWidth={5} />
    <path d="M -56 -60 H 56" stroke={T.ink} strokeWidth={6} />
    {[-30, 0, 30].map((k) => <path key={k} d={`M ${k} -50 l 10 20 l -20 0 Z`} fill={T.ink} />)}
  </g>
);

/** Barrel of wood ash with water dripping out as lye. drip 0..1. */
export const LyeBarrel: React.FC<{ x: number; y: number; s?: number; drip?: boolean }> = ({ x, y, s = 1, drip = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-200} y={-120} width={40} height={120} fill={P.woodD} {...out} />
      <rect x={160} y={-120} width={40} height={120} fill={P.woodD} {...out} />
      <path d="M -190 -460 Q -210 -300 -170 -120 H 170 Q 210 -300 190 -460 Z" fill={P.wood} {...out} />
      <ellipse cx={0} cy={-460} rx={190} ry={36} fill={P.ash} {...out} />
      {[-380, -230].map((yy) => <path key={yy} d={`M -200 ${yy} H 200`} stroke="#3A3A3A" strokeWidth={14} />)}
      <rect x={-12} y={-140} width={24} height={40} fill="#5A4A3A" {...out} strokeWidth={5} />
      {drip ? [0, 1, 2].map((i) => {
        const t = ((f / 18 + i / 3) % 1);
        return <ellipse key={i} cx={0} cy={-90 + t * 90} rx={8} ry={12} fill="#C9B87A" opacity={1 - t * 0.3} />;
      }) : null}
      <Basin x={0} y={40} s={0.7} c="#9A7A5A" />
    </g>
  );
};

/** Herb sprigs. */
export const Chamomile: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 0 Q 10 -120 0 -220" stroke={P.green} strokeWidth={10} fill="none" />
    {Array.from({ length: 12 }).map((_, i) => <ellipse key={i} cx={0} cy={-260} rx={14} ry={44} fill="#FFFFFF" {...out} strokeWidth={4} transform={`rotate(${i * 30} 0 -230)`} />)}
    <circle cx={0} cy={-230} r={26} fill="#F2C42A" {...out} strokeWidth={5} />
  </g>
);
export const Rosemary: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 0 V -300" stroke={P.woodD} strokeWidth={10} />
    {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M 0 ${-30 - i * 19} l ${i % 2 ? 60 : -60} -20`} stroke="#4E7A5A" strokeWidth={12} strokeLinecap="round" />)}
  </g>
);
export const Sage: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 0 V -260" stroke="#7A8A6A" strokeWidth={10} />
    {[[-1, -60], [1, -110], [-1, -160], [1, -210]].map(([d, yy], i) => <ellipse key={i} cx={d * 60} cy={yy} rx={60} ry={26} fill="#9AAA8A" {...out} strokeWidth={5} transform={`rotate(${d * -20} ${d * 60} ${yy})`} />)}
  </g>
);

/** Indian hair-wash plants. */
export const Reetha: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 5 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }).map((_, i) => {
      const cx = (i - (n - 1) / 2) * 90;
      const cy = (i % 2) * 40;
      return (
        <g key={i}>
          <circle cx={cx} cy={cy} r={50} fill="#8A5A2A" {...out} />
          <path d={`M ${cx - 30} ${cy - 10} q 20 -20 40 0 M ${cx - 20} ${cy + 20} q 20 -14 36 4`} stroke="#5E3A1A" strokeWidth={6} fill="none" />
        </g>
      );
    })}
  </g>
);
export const Shikakai: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-120, 0, 120].map((dx, i) => (
      <path key={dx} d={`M ${dx - 30} 160 Q ${dx + 40} 80 ${dx - 20} 0 Q ${dx + 50} -80 ${dx} -160 L ${dx + 30} -150 Q ${dx + 80} -80 ${dx + 10} 0 Q ${dx + 70} 80 ${dx} 170 Z`} fill={i % 2 ? "#9A7A3A" : "#8A6A2E"} {...out} />
    ))}
  </g>
);
export const Amla: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 3 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }).map((_, i) => {
      const cx = (i - (n - 1) / 2) * 140;
      return (
        <g key={i}>
          <circle cx={cx} cy={0} r={64} fill="#B8C85A" {...out} />
          {[-30, 0, 30].map((k) => <path key={k} d={`M ${cx + k} -60 Q ${cx + k * 1.6} 0 ${cx + k} 60`} stroke="#8A9A3A" strokeWidth={5} fill="none" />)}
        </g>
      );
    })}
  </g>
);

/** Georgian periwig, white with side curls. */
export const Periwig: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = P.powder }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-10} y={-120} width={20} height={120} fill={P.wood} {...out} strokeWidth={5} />
    <ellipse cx={0} cy={-170} rx={55} ry={65} fill="#D8C0A0" {...out} />
    <path d="M -70 -180 Q -70 -260 0 -260 Q 70 -260 70 -180 V -150 H -70 Z" fill={c} {...out} />
    {[-1, 1].map((d) => [0, 1, 2].map((k) => <circle key={`${d}${k}`} cx={d * 78} cy={-180 + k * 40} r={24} fill={c} {...out} strokeWidth={5} />))}
    <path d="M -20 -110 Q 0 -60 20 -110" fill="#1A1A1A" />
  </g>
);

/** Wire frame and pad for a tall hairstyle. */
export const HairFrame: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -160 0 Q -200 -220 -120 -400 Q 0 -500 120 -400 Q 200 -220 160 0 Z" fill="none" stroke="#6A6A6A" strokeWidth={10} />
    {[-320, -220, -120].map((yy) => <path key={yy} d={`M ${-150 - (yy + 320) * 0.05} ${yy} Q 0 ${yy - 50} ${150 + (yy + 320) * 0.05} ${yy}`} stroke="#6A6A6A" strokeWidth={8} fill="none" />)}
    <path d="M 0 0 V -470" stroke="#6A6A6A" strokeWidth={8} />
    <ellipse cx={0} cy={-20} rx={180} ry={50} fill="#C9A07A" {...out} />
  </g>
);

/** Jar of pomatum. */
export const PomJar: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -120 0 V -180 H 120 V 0 Z" fill="#E8E0CC" {...out} />
    <rect x={-136} y={-220} width={272} height={50} rx={10} fill="#4E6A8A" {...out} />
    <ellipse cx={0} cy={-90} rx={70} ry={40} fill="#FFFFFF" {...out} strokeWidth={5} />
    <Txt x={0} y={-78} size={28}>POMATUM</Txt>
  </g>
);

/** Paper certificate with a seal. */
export const Certificate: React.FC<{ x: number; y: number; s?: number; title?: string; year?: string }> = ({ x, y, s = 1, title = "HAIR POWDER", year = "1795" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-220} width={600} height={440} fill={P.parch} {...out} />
    <rect x={-270} y={-190} width={540} height={380} fill="none" stroke={P.parchD} strokeWidth={6} />
    <Txt x={0} y={-110} size={34} fill="#5A4A2E">CERTIFICATE FOR</Txt>
    <Txt x={0} y={-40} size={58}>{title}</Txt>
    <Txt x={0} y={30} size={40} fill="#5A4A2E">{year}</Txt>
    {[0, 1].map((i) => <path key={i} d={`M -200 ${90 + i * 36} H 100`} stroke={P.parchD} strokeWidth={5} />)}
    <circle cx={190} cy={120} r={50} fill={P.red} {...out} />
    <path d="M 170 160 l -20 60 l 30 -20 l 10 30 l 10 -60" fill={P.red} {...out} strokeWidth={4} />
  </g>
);

/** Hairbrush. */
export const Brush: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-20} y={0} width={40} height={180} rx={18} fill={P.woodD} {...out} />
    <ellipse cx={0} cy={-60} rx={70} ry={90} fill={P.wood} {...out} />
    {Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={-36 + (i % 3) * 36} cy={-110 + Math.floor(i / 3) * 50} r={7} fill="#F4ECD8" />)}
  </g>
);

/** An egg. */
export const Egg: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 -110 Q 70 -100 76 0 Q 70 70 0 70 Q -70 70 -76 0 Q -70 -100 0 -110 Z" fill="#F6EEDA" {...out} />
  </g>
);

/** Glass bottle with a cork and a hand label. */
export const Phial: React.FC<{ x: number; y: number; s?: number; label?: string; c?: string }> = ({ x, y, s = 1, label, c = "#9AC8A8" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -70 0 V -150 Q -70 -190 -24 -200 V -250 H 24 V -200 Q 70 -190 70 -150 V 0 Z" fill={c} opacity={0.9} {...out} />
    <rect x={-22} y={-290} width={44} height={44} rx={8} fill="#B8875A" {...out} strokeWidth={5} />
    <rect x={-56} y={-130} width={112} height={70} fill={P.parch} {...out} strokeWidth={4} />
    {label ? <Txt x={0} y={-85} size={22}>{label}</Txt> : null}
  </g>
);

/** 1900s paper packet of powdered shampoo (no brand). */
export const Packet: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-150} y={-200} width={300} height={400} rx={10} fill="#E8D8A8" {...out} />
    <path d="M -150 -160 H 150" stroke="#9A3A2A" strokeWidth={14} />
    <Txt x={0} y={-70} size={44} fill="#9A3A2A">SHAMPOO</Txt>
    <Txt x={0} y={-20} size={30} fill="#5A4A2E">powder</Txt>
    <circle cx={0} cy={90} r={60} fill="none" stroke="#9A3A2A" strokeWidth={8} />
    <Txt x={0} y={102} size={30} fill="#9A3A2A">1903</Txt>
  </g>
);

/** Little lying customer covered by a towel, on a couch. */
export const Couch: React.FC<{ x: number; y: number; s?: number; press?: boolean }> = ({ x, y, s = 1, press }) => {
  const f = useCurrentFrame();
  const k = press ? Math.abs(Math.sin(f / 6)) * 8 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-320} y={-40} width={640} height={60} rx={12} fill={P.woodD} {...out} />
      {[-280, 280].map((dx) => <rect key={dx} x={dx - 14} y={20} width={28} height={120} fill={P.woodD} {...out} strokeWidth={5} />)}
      <path d={`M -240 ${-40} Q -240 ${-130 + k} -60 ${-130 + k} H 230 Q 280 -110 270 -40 Z`} fill="#F4ECD8" {...out} />
      <circle cx={-290} cy={-80} r={56} fill="#E2AE86" {...out} />
      <path d="M -340 -100 Q -300 -150 -240 -110" fill="#4A3020" />
      <path d="M -300 -80 q 10 6 20 0" stroke={T.ink} strokeWidth={5} fill="none" />
    </g>
  );
};

/* ------------------------- scenes ------------------------- */

/** Modern shower with a shelf of bottles. n = bottles shown. */
export const Shower: React.FC<View & Kids & { n?: number; pop?: boolean }> = ({ n = 8, pop, children, ...v }) => {
  const f = useCurrentFrame();
  return (
    <Stage mood={v.mood ?? "none"} from={v.from} to={v.to}>
      <rect width={1920} height={1080} fill={P.tile} />
      {Array.from({ length: 13 }).map((_, i) => <path key={`v${i}`} d={`M ${i * 160} 0 V 1080`} stroke={P.tileD} strokeWidth={5} />)}
      {Array.from({ length: 8 }).map((_, i) => <path key={`h${i}`} d={`M 0 ${i * 160} H 1920`} stroke={P.tileD} strokeWidth={5} />)}
      <path d="M 1560 0 V 200 Q 1560 240 1500 240 H 1440" stroke="#9AA4AE" strokeWidth={22} fill="none" />
      <path d="M 1360 230 H 1520 L 1490 270 H 1390 Z" fill="#C9D2DA" {...out} />
      {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M ${1380 + i * 9} ${280 + ((f * 14 + i * 40) % 120)} v 30`} stroke={P.water} strokeWidth={4} opacity={0.6} />)}
      <rect x={180} y={640} width={1080} height={36} rx={8} fill="#C9D2DA" {...out} />
      {Array.from({ length: Math.min(n, 8) }).map((_, i) => {
        const a = pop ? ease(f, 4 + i * 5, 8) : 1;
        return <g key={i} opacity={a}><Bottle x={260 + i * 132} y={640} s={(0.85 + (i % 3) * 0.12) * (0.6 + 0.4 * a)} c={BOTTLE_C[i]} pump={i % 3 === 1} /></g>;
      })}
      <rect y={960} width={1920} height={120} fill="#A8B4BE" {...out} />
      {children}
    </Stage>
  );
};

/** Candlelit Georgian dressing room, 1780: panelled green walls, an oval mirror, a dressing table. */
export const Dressing: React.FC<View & Kids & { powder?: number }> = ({ powder = 0, children, ...v }) => (
  <Stage mood={v.mood ?? "warm"} from={v.from} to={v.to} glow={[[1380, 420, 320, "#FFD890", 0.6]]}>
    <rect width={1920} height={1080} fill={P.georgian} />
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={60 + i * 380} y={100} width={320} height={520} fill="none" stroke={P.gold} strokeWidth={8} />)}
    <rect x={0} y={680} width={1920} height={40} fill={P.georgianD} {...out} />
    <path d="M 120 40 Q 180 400 140 820 H 360 Q 320 400 360 40 Z" fill="#9A3A4A" {...out} />
    <ellipse cx={1180} cy={380} rx={170} ry={220} fill={P.gold} {...out} />
    <ellipse cx={1180} cy={380} rx={140} ry={190} fill="#C8D8DE" {...out} />
    <path d="M 1100 300 L 1180 220 M 1120 360 L 1240 240" stroke="#FFFFFF" strokeWidth={12} opacity={0.5} />
    <rect x={920} y={660} width={560} height={40} fill={P.woodD} {...out} />
    <rect x={960} y={700} width={480} height={220} fill={P.wood} {...out} />
    {[1000, 1360].map((x) => <rect key={x} x={x} y={920} width={40} height={140} fill={P.woodD} {...out} strokeWidth={5} />)}
    <rect x={1380} y={560} width={30} height={100} fill="#F4ECD8" {...out} strokeWidth={5} />
    <ellipse cx={1395} cy={545} rx={10} ry={20} fill="#FF9A3A" />
    <rect x={1000} y={600} width={60} height={60} rx={10} fill="#E8E0CC" {...out} strokeWidth={5} />
    <rect y={1060} width={1920} height={20} fill={P.woodD} />
    {powder > 0 ? <Smoke x={700} y={400} h={300} n={8} size={60} color="#FFFFFF" o={0.6 * powder} drift={120} /> : null}
    {children}
  </Stage>
);

/** Sunlit Egyptian house: sandstone, columns, a palm. */
export const Egypt: React.FC<View & Kids> = ({ children, ...v }) => (
  <Stage mood={v.mood ?? "day"} from={v.from} to={v.to} glow={[[1600, 160, 320, "#FFE8A0", 0.5]]}>
    <rect width={1920} height={1080} fill="#F2D8A0" />
    <circle cx={1600} cy={160} r={80} fill="#FFF0C0" />
    <rect x={0} y={220} width={1920} height={560} fill={P.sand} {...out} />
    {[260, 760, 1260, 1760].map((x) => (
      <g key={x}>
        <rect x={x - 50} y={220} width={100} height={560} fill={P.sandD} {...out} />
        <path d={`M ${x - 80} 220 H ${x + 80} L ${x + 60} 270 H ${x - 60} Z`} fill="#3E8A8A" {...out} strokeWidth={5} />
      </g>
    ))}
    <path d="M 0 300 H 1920" stroke="#3E8A8A" strokeWidth={14} />
    <path d="M 0 330 H 1920" stroke={P.red} strokeWidth={10} />
    <rect y={780} width={1920} height={300} fill="#D8B07A" {...out} />
    {children}
  </Stage>
);

/** Steamy Roman bath hall. */
export const RomanBath: React.FC<View & Kids> = ({ children, ...v }) => {
  const f = useCurrentFrame();
  return (
    <Stage mood={v.mood ?? "warm"} from={v.from} to={v.to} glow={[[960, 160, 600, "#FFE0A0", 0.45]]}>
      <rect width={1920} height={1080} fill="#E8CFA0" />
      <path d="M 0 0 H 1920 V 160 Q 960 -40 0 160 Z" fill="#C9A47A" {...out} />
      {[200, 600, 1320, 1720].map((x) => <rect key={x} x={x - 50} y={140} width={100} height={600} fill="#EFE8D8" {...out} />)}
      <path d="M 700 740 V 360 A 260 260 0 0 1 1220 360 V 740 Z" fill="#C9A47A" {...out} />
      <rect y={740} width={1920} height={340} fill="#D8C8A8" {...out} />
      <path d="M 300 820 H 1620 V 1000 H 300 Z" fill={P.water} {...out} />
      {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M ${320 + ((i * 140 + f * 3) % 1240)} 860 q 30 -12 60 0 t 60 0`} stroke={P.waterL} strokeWidth={6} fill="none" />)}
      <Smoke x={700} y={840} h={500} n={8} size={70} color="#FFFFFF" o={0.35} drift={80} />
      <Smoke x={1300} y={840} h={500} n={8} size={70} color="#FFFFFF" o={0.35} drift={80} />
      {children}
    </Stage>
  );
};

/** Smoky medieval kitchen: hearth, ash, the lye barrel, a wash tub. */
export const Hearth: React.FC<View & Kids & { barrel?: boolean; tub?: boolean; fire?: boolean }> = ({ barrel = true, tub, fire = true, children, ...v }) => (
  <Stage mood={v.mood ?? "cold"} from={v.from} to={v.to} glow={fire ? [[520, 680, 320, "#FF9A3A", 0.6]] : []}>
    <rect width={1920} height={1080} fill={P.stone} />
    {Array.from({ length: 12 }).map((_, r) => Array.from({ length: 8 }).map((_, c) => (
      <rect key={`${r}${c}`} x={c * 260 - (r % 2) * 130} y={r * 90} width={260} height={90} fill="none" stroke={P.stoneD} strokeWidth={4} />
    )))}
    <path d="M 220 860 V 460 H 820 V 860" fill="#2A2420" {...out} />
    <rect x={180} y={400} width={680} height={70} fill={P.stoneD} {...out} />
    {fire ? <Fire x={520} y={840} s={1.1} /> : null}
    <ellipse cx={520} cy={860} rx={260} ry={30} fill={P.ash} />
    <rect y={860} width={1920} height={220} fill="#5A4E44" {...out} />
    {barrel ? <LyeBarrel x={1300} y={900} s={0.85} /> : null}
    {tub ? (
      <g>
        <path d="M 1450 1000 L 1480 860 H 1860 L 1890 1000 Z" fill={P.wood} {...out} />
        <ellipse cx={1670} cy={862} rx={190} ry={24} fill="#C9C0A0" {...out} strokeWidth={5} />
      </g>
    ) : null}
    {children}
  </Stage>
);

/** Open medieval herbal: drawings of chamomile, rosemary and sage. n = herbs drawn. */
export const HerbBook: React.FC<View & Kids & { n?: number }> = ({ n = 3, children, ...v }) => (
  <Stage mood={v.mood ?? "sepia"} from={v.from} to={v.to}>
    <rect width={1920} height={1080} fill="#5A3E2A" />
    <path d="M 160 140 Q 560 100 960 160 Q 1360 100 1760 140 V 980 Q 1360 940 960 1000 Q 560 940 160 980 Z" fill={P.parch} {...out} />
    <path d="M 960 160 V 1000" stroke={P.parchD} strokeWidth={8} />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M 240 ${260 + i * 56} H ${i % 3 === 2 ? 700 : 880}`} stroke={P.parchD} strokeWidth={6} opacity={0.7} />)}
    <rect x={240} y={190} width={70} height={70} fill={P.red} {...out} strokeWidth={4} />
    {n > 0 ? <Chamomile x={1140} y={900} s={1} /> : null}
    {n > 1 ? <Rosemary x={1380} y={900} s={1.1} /> : null}
    {n > 2 ? <Sage x={1600} y={900} s={1.1} /> : null}
    {n > 0 ? <Txt x={1140} y={950} size={30} fill="#5A4A2E">chamomile</Txt> : null}
    {n > 1 ? <Txt x={1380} y={950} size={30} fill="#5A4A2E">rosemary</Txt> : null}
    {n > 2 ? <Txt x={1600} y={950} size={30} fill="#5A4A2E">sage</Txt> : null}
    {children}
  </Stage>
);

/** Powdery Georgian wig shop: wigs on stands, a powder cloud. */
export const Salon: React.FC<View & Kids & { powder?: number; wigs?: number }> = ({ powder = 0, wigs = 5, children, ...v }) => (
  <Stage mood={v.mood ?? "sepia"} from={v.from} to={v.to} glow={[[960, 200, 520, "#FFF0D0", 0.4]]}>
    <rect width={1920} height={1080} fill="#B8A88A" />
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={60 + i * 380} y={80} width={320} height={420} fill="none" stroke="#8A7A5A" strokeWidth={8} />)}
    <rect x={0} y={520} width={1920} height={40} fill="#8A7A5A" {...out} />
    <rect x={100} y={640} width={1720} height={40} fill={P.woodD} {...out} />
    {Array.from({ length: wigs }).map((_, i) => <Periwig key={i} x={260 + i * 350} y={640} s={1} c={i % 2 ? "#E8E2D6" : P.powder} />)}
    <rect y={680} width={1920} height={400} fill="#7A6A4E" {...out} />
    {powder > 0 ? <Smoke x={960} y={700} h={500} n={10} size={80} color="#FFFFFF" o={0.7 * powder} drift={200} /> : null}
    {children}
  </Stage>
);

/** Lamplit Victorian bedroom with a dressing table and mirror. */
export const Vanity: React.FC<View & Kids> = ({ children, ...v }) => (
  <Stage mood={v.mood ?? "dusk"} from={v.from} to={v.to} glow={[[1500, 420, 300, "#FFD890", 0.65]]}>
    <rect width={1920} height={1080} fill={P.plum} />
    {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M ${i * 130} 0 V 700`} stroke="#5A4252" strokeWidth={30} opacity={0.5} />)}
    <rect y={700} width={1920} height={380} fill="#5A4232" {...out} />
    <rect x={1080} y={180} width={360} height={440} rx={180} fill={P.gold} {...out} />
    <rect x={1110} y={210} width={300} height={380} rx={150} fill="#C8D0D8" {...out} />
    <rect x={1000} y={620} width={560} height={40} fill={P.woodD} {...out} />
    <rect x={1040} y={660} width={480} height={200} fill={P.wood} {...out} />
    <rect x={1480} y={480} width={40} height={140} fill="#2E2E2E" {...out} strokeWidth={5} />
    <path d="M 1440 480 H 1560 L 1530 400 H 1470 Z" fill="#E8D8A0" {...out} />
    {children}
  </Stage>
);

/** Sepia Regency shopfront: the Hindoostanee Coffee House. closed = shuttered. */
export const CoffeeHouse: React.FC<View & Kids & { closed?: boolean }> = ({ closed, children, ...v }) => (
  <Stage mood={v.mood ?? "sepia"} from={v.from} to={v.to} glow={closed ? [] : [[960, 640, 360, "#FFD890", 0.45]]}>
    <rect width={1920} height={1080} fill="#D8CCAA" />
    <rect x={0} y={60} width={360} height={820} fill="#B8A07A" {...out} />
    <rect x={1560} y={60} width={360} height={820} fill="#B8A07A" {...out} />
    <rect x={360} y={100} width={1200} height={780} fill="#C9B48A" {...out} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={430 + i * 280} y={150} width={180} height={220} fill="#5A4A3A" {...out} strokeWidth={5} />)}
    <rect x={380} y={420} width={1160} height={90} fill="#2E4A3A" {...out} />
    <Txt x={960} y={480} size={52} fill="#E8D8A0">HINDOOSTANEE COFFEE HOUSE</Txt>
    <rect x={420} y={540} width={460} height={340} fill={closed ? "#6A5A44" : "#F2D890"} {...out} />
    <rect x={1040} y={540} width={460} height={340} fill={closed ? "#6A5A44" : "#F2D890"} {...out} />
    {closed ? [420, 1040].map((x) => Array.from({ length: 8 }).map((_, i) => <path key={`${x}${i}`} d={`M ${x} ${580 + i * 40} H ${x + 460}`} stroke="#4A3E30" strokeWidth={6} />)) : [420, 1040].map((x) => <path key={x} d={`M ${x + 230} 540 V 880 M ${x} 710 H ${x + 460}`} stroke="#5A4A3A" strokeWidth={8} />)}
    <rect x={900} y={600} width={120} height={280} fill="#3A2E24" {...out} />
    <rect y={880} width={1920} height={200} fill="#9A8A6A" {...out} />
    {children}
  </Stage>
);

/** Brighton seafront with the bathhouse. */
export const Brighton: React.FC<View & Kids> = ({ children, ...v }) => {
  const f = useCurrentFrame();
  return (
    <Stage mood={v.mood ?? "day"} from={v.from} to={v.to}>
      <rect width={1920} height={1080} fill="#BFE0F2" />
      {[[300, 160], [1200, 120]].map(([x, y], i) => <ellipse key={i} cx={x + ((f * 0.6) % 200)} cy={y} rx={140} ry={44} fill="#FFFFFF" />)}
      <rect x={260} y={300} width={900} height={420} fill="#F2ECDC" {...out} />
      <path d="M 230 310 H 1190 L 1140 250 H 280 Z" fill="#7A9AB0" {...out} />
      <path d="M 560 300 Q 710 140 860 300 Z" fill="#E8E0CC" {...out} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={320 + i * 170} y={420} width={100} height={150} rx={50} fill="#4E6A8A" {...out} strokeWidth={5} />)}
      <rect x={480} y={330} width={460} height={60} fill="#F8F4EA" {...out} strokeWidth={5} />
      <Txt x={710} y={372} size={38}>BATHS</Txt>
      <rect x={640} y={600} width={140} height={120} fill="#5A4A3A" {...out} />
      <rect y={700} width={1920} height={120} fill="#E8D8A8" {...out} />
      <rect y={820} width={1920} height={260} fill={P.sea} {...out} />
      {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M ${((i * 230 + f * 3) % 2140) - 110} ${870 + (i % 3) * 60} q 30 -14 60 0 t 60 0`} stroke="#DCEFFA" strokeWidth={7} fill="none" />)}
      {children}
    </Stage>
  );
};

/** Inside the Brighton bathhouse: steam bath, then a massage couch. */
export const SteamRoom: React.FC<View & Kids & { couch?: boolean; press?: boolean; steam?: number }> = ({ couch = true, press, steam = 1, children, ...v }) => (
  <Stage mood={v.mood ?? "warm"} from={v.from} to={v.to} glow={[[960, 300, 600, "#FFE8C0", 0.5]]}>
    <rect width={1920} height={1080} fill="#E8D4B4" />
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={i * 330 + 40} y={60} width={250} height={560} rx={125} fill="#D8C0A0" {...out} />)}
    <rect y={620} width={1920} height={460} fill="#C9A882" {...out} />
    {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M ${i * 200} 620 L ${i * 200 - 140} 1080`} stroke="#B8946E" strokeWidth={5} />)}
    <rect x={160} y={420} width={420} height={360} rx={20} fill="#B8875A" {...out} />
    <path d="M 160 470 H 580" stroke="#8A5A32" strokeWidth={14} />
    <circle cx={370} cy={400} r={56} fill="#E2AE86" {...out} />
    <path d="M 330 380 q 40 -50 80 0" fill="#4A3020" />
    {couch ? <Couch x={1220} y={820} s={1} press={press} /> : null}
    {steam > 0 ? <Smoke x={370} y={440} h={400} n={8} size={70} color="#FFFFFF" o={0.5 * steam} drift={100} /> : null}
    {steam > 0 ? <Smoke x={960} y={700} h={500} n={8} size={80} color="#FFFFFF" o={0.3 * steam} drift={160} /> : null}
    {children}
  </Stage>
);

/** Sepia 1903 chemist's lab: shelves of jars, a bench. */
export const Lab: React.FC<View & Kids> = ({ children, ...v }) => (
  <Stage mood={v.mood ?? "sepia"} from={v.from} to={v.to} glow={[[960, 200, 500, "#FFF0D0", 0.4]]}>
    <rect width={1920} height={1080} fill="#C9B890" />
    {[220, 420].map((y) => (
      <g key={y}>
        <rect x={100} y={y} width={1720} height={24} fill={P.woodD} {...out} strokeWidth={5} />
        {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={140 + i * 120} y={y - 110} width={70} height={110} rx={10} fill={["#9AC8A8", "#C8A87A", "#A8B8D8"][i % 3]} {...out} strokeWidth={5} />)}
      </g>
    ))}
    <rect y={700} width={1920} height={380} fill="#7A6A4E" {...out} />
    <rect x={300} y={640} width={1320} height={60} fill={P.wood} {...out} />
    <path d="M 1300 640 L 1260 520 H 1360 L 1320 640 Z" fill="#C8E0D8" {...out} strokeWidth={5} />
    <path d="M 1290 520 V 440 H 1330 V 520" fill="#C8E0D8" {...out} strokeWidth={5} />
    {children}
  </Stage>
);
