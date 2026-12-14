import React from "react";
import { random, useCurrentFrame } from "remotion";
import { ease } from "../../lib/anim";
import { Glow, Key, Mood, out, Smoke, Snow, Stage, T } from "../../timetales/kit";
import { Folk, Who } from "../../timetales/Folk";
import { Txt } from "../castles/sets";

/*
 * TT07 sets: what people used before toilet paper.
 * Grades: cool clean modern bathroom, warm lamplit Roman latrine, bright sun-bleached Greek dig,
 * sepia Japan, cold damp medieval forest, grey coast, warm South Asian courtyard,
 * lamplit Chinese study, gold-and-red Ming storehouse, sepia print shop,
 * icy blue 1800s farm, sepia 1857 New York, sepia patent office, and cool modern blue for today.
 */

export const P = {
  tile: "#DCE8EE",
  tileD: "#B8CCD8",
  plaster: "#E8C9A0",
  plasterD: "#C9A47A",
  marble: "#EFE8D8",
  marbleD: "#C9BFA8",
  water: "#5FA8C8",
  waterL: "#CFE8FA",
  wood: "#8A5A32",
  woodD: "#5E3E22",
  moss: "#5E8A3A",
  mossL: "#86B050",
  sky: "#A9D1E8",
  skyGrey: "#AEB8BE",
  clay: "#B8653E",
  clayD: "#8E4A2C",
  sand: "#E2BE7E",
  paper: "#F6EEDA",
  yellow: "#F2CF5A",
  red: "#A8322A",
  night: "#1E2A4A",
  snow: "#F4F8FC",
  cob: "#C9A05A",
};

type View = { from?: Key; to?: Key; mood?: Mood };

/* ------------------------- props ------------------------- */

/** Toilet roll. Front view on a holder by default; side = seen from the side with the wall on the left,
 * so over/under reads clearly. left 0 = bare cardboard tube. */
export const Roll: React.FC<{ x: number; y: number; s?: number; left?: number; over?: boolean; perf?: boolean; tail?: number; holder?: boolean; side?: boolean }> = ({ x, y, s = 1, left = 1, over = true, perf, tail = 1, holder = true, side }) => {
  const r = 40 + 80 * left;
  const w = 220;
  const L = 170 * tail;
  if (side) {
    const d = over ? `M 0 ${-r} C ${r * 1.2} ${-r} ${r + 14} ${-r * 0.3} ${r + 14} 0 V ${r + L}` : `M 0 ${r} C ${-r * 0.8} ${r} ${-r - 14} ${r * 0.6} ${-r - 14} ${r + 30} V ${r + L}`;
    return (
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <rect x={-r - 90} y={-r - 120} width={30} height={2 * r + L + 240} fill="#C9D2DA" {...out} />
        <path d={`M ${-r - 60} 0 H 0`} stroke="#9AA4AE" strokeWidth={14} strokeLinecap="round" />
        <path d={d} fill="none" stroke={T.ink} strokeWidth={34} strokeLinecap="round" />
        <path d={d} fill="none" stroke="#FFFFFF" strokeWidth={22} strokeLinecap="round" />
        {perf ? [1, 2].map((i) => <path key={i} d={`M ${(over ? r + 14 : -r - 14) - 16} ${r + i * 50} h 32`} stroke="#9AA4AE" strokeWidth={5} />) : null}
        <circle r={r} fill="#FFFFFF" {...out} />
        <circle r={r * 0.45} fill="#C9955E" {...out} strokeWidth={5} />
        <circle r={r * 0.3} fill="#6A4A2E" />
      </g>
    );
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {holder ? <path d={`M ${-w / 2 - 30} -20 V 0 H ${w / 2 + 30} V -20`} fill="none" stroke="#9AA4AE" strokeWidth={14} strokeLinecap="round" /> : null}
      {left > 0.02 && tail > 0 ? (
        <g>
          <rect x={-w / 2 + 6} y={0} width={w - 12} height={r + L} fill="#FFFFFF" {...out} />
          {perf ? [1, 2].map((i) => <path key={i} d={`M ${-w / 2 + 16} ${r + i * 55} H ${w / 2 - 16}`} stroke="#9AA4AE" strokeWidth={5} strokeDasharray="10 10" />) : null}
        </g>
      ) : null}
      <rect x={-w / 2} y={-r} width={w} height={r * 2} rx={r * 0.5} fill={left > 0.02 ? "#FFFFFF" : "#B8875A"} {...out} />
      {left > 0.02 ? <path d={`M ${-w / 2 + 34} ${-r + 10} V ${r - 10} M ${w / 2 - 34} ${-r + 10} V ${r - 10}`} stroke="#E4E8EC" strokeWidth={6} /> : <path d={`M ${-w / 2 + 40} ${-r} L ${w / 2 - 40} ${r}`} stroke="#9A6E44" strokeWidth={5} />}
      {left <= 0.02 ? <ellipse cx={w / 2} cy={0} rx={14} ry={r} fill="#6A4A2E" {...out} strokeWidth={4} /> : null}
    </g>
  );
};

/** Natural sea sponge on a wooden stick. */
export const Tersorium: React.FC<{ x: number; y: number; s?: number; rot?: number; wet?: boolean }> = ({ x, y, s = 1, rot = 0, wet }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-12} y={-420} width={24} height={420} rx={12} fill={P.wood} {...out} />
    <path d="M -20 -470 C -70 -520 -60 -600 0 -600 C 60 -620 80 -520 30 -470 C 50 -420 -40 -400 -20 -470 Z" transform="translate(0 70)" fill={wet ? "#C9A050" : "#E0B860"} {...out} />
    {[[-20, -470], [10, -500], [25, -455], [-5, -440], [-30, -500]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={7} fill="#A87E3A" />)}
  </g>
);

export const Bucket: React.FC<{ x: number; y: number; s?: number; label?: string }> = ({ x, y, s = 1, label }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -80 -150 L 80 -150 L 64 0 L -64 0 Z" fill={P.wood} {...out} />
    {[-110, -40].map((k) => <path key={k} d={`M -78 ${k} H 78`} stroke="#4A4A52" strokeWidth={10} />)}
    <ellipse cx={0} cy={-150} rx={80} ry={18} fill="#B87A8A" {...out} strokeWidth={5} />
    {label ? <Txt x={0} y={-180 - 20} size={40}>{label}</Txt> : null}
  </g>
);

/** Pottery shard (pessos); name scratched into it. */
export const Shard: React.FC<{ x: number; y: number; s?: number; rot?: number; name?: string; color?: string; seed?: number }> = ({ x, y, s = 1, rot = 0, name, color = P.clay, seed = 1 }) => {
  const j = (i: number) => (random(`sh${seed}${i}`) - 0.5) * 30;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d={`M ${-110 + j(1)} ${-40 + j(2)} Q ${-20} ${-90 + j(3)} ${100 + j(4)} ${-50 + j(5)} Q ${130} ${20} ${90 + j(6)} ${70 + j(7)} Q 0 ${100} ${-100 + j(8)} ${60 + j(9)} Q ${-140} 10 ${-110 + j(1)} ${-40 + j(2)} Z`} fill={color} {...out} />
      <path d="M -70 -20 Q 0 -50 70 -24" stroke="#1E1410" strokeWidth={6} fill="none" opacity={0.5} />
      {name ? <Txt x={0} y={42} size={36} fill="#3A2214">{name}</Txt> : null}
    </g>
  );
};

/** Flat wooden scraping sticks (chūgi). */
export const Chugi: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 5 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }).map((_, i) => (
      <rect key={i} x={-260} y={-14} width={520} height={28} rx={8} fill={i % 2 ? "#D8B87E" : "#C9A468"} {...out} strokeWidth={5} transform={`translate(${(i - (n - 1) / 2) * 12} ${(i - (n - 1) / 2) * 50}) rotate(${(i % 3) * 4 - 4})`} />
    ))}
  </g>
);

/** Clay water jug (lota). */
export const Jug: React.FC<{ x: number; y: number; s?: number; pour?: number; color?: string }> = ({ x, y, s = 1, pour = 0, color = "#C9A43A" }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform={`rotate(${-50 * pour} 0 -110)`}>
        <path d="M -40 -200 C -40 -170 -110 -160 -110 -90 C -110 -20 -60 0 0 0 C 60 0 110 -20 110 -90 C 110 -160 40 -170 40 -200 Z" fill={color} {...out} />
        <rect x={-52} y={-224} width={104} height={28} rx={12} fill={color} {...out} />
        <path d="M 96 -120 Q 170 -150 180 -200" fill="none" stroke={T.ink} strokeWidth={26} strokeLinecap="round" />
        <path d="M 96 -120 Q 170 -150 180 -200" fill="none" stroke={color} strokeWidth={14} strokeLinecap="round" />
        <path d="M -90 -100 Q 0 -70 90 -100" fill="none" stroke="#8A6A2A" strokeWidth={6} />
      </g>
      {pour > 0.4 ? <path d={`M 150 -250 q 30 80 ${10 + Math.sin(f / 3) * 6} 220`} stroke={P.water} strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.85} /> : null}
    </g>
  );
};

/** Moss mound. */
export const Moss: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = P.moss }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -150 0 C -150 -60 -110 -90 -60 -80 C -40 -120 40 -120 60 -84 C 120 -96 160 -50 150 0 Z" fill={c} {...out} />
    {[-100, -50, 0, 50, 100].map((k, i) => <circle key={k} cx={k} cy={-40 - (i % 2) * 20} r={9} fill={P.mossL} />)}
  </g>
);

export const Leaf: React.FC<{ x: number; y: number; s?: number; rot?: number; c?: string; bad?: boolean }> = ({ x, y, s = 1, rot = 0, c = "#7AA04A", bad }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M 0 0 C -80 -60 -60 -200 0 -260 C 60 -200 80 -60 0 0 Z" fill={bad ? "#7A8A3A" : c} {...out} />
    <path d="M 0 0 V -240" stroke={T.ink} strokeWidth={5} />
    {bad ? [-1, 1].map((k) => [80, 140, 200].map((h) => <path key={`${k}${h}`} d={`M ${k * 30} ${-h} l ${k * 18} -6`} stroke={T.ink} strokeWidth={4} />)) : null}
  </g>
);

/** Corncob; red or white. */
export const Cob: React.FC<{ x: number; y: number; s?: number; rot?: number; red?: boolean }> = ({ x, y, s = 1, rot = 0, red }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={50} ry={150} fill={red ? "#B0483A" : "#E8D8A8"} {...out} />
    {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M -44 ${-110 + i * 36} Q 0 ${-100 + i * 36} 44 ${-110 + i * 36}`} stroke={red ? "#7E2E26" : "#B8A470"} strokeWidth={5} fill="none" />)}
  </g>
);

/** Printed almanac booklet hanging from a nail. torn = pages ripped off; rip 0..1 a page coming away. */
export const Almanac: React.FC<{ x: number; y: number; s?: number; rip?: number; title?: string }> = ({ x, y, s = 1, rip = 0, title = "ALMANAC" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={-40} r={10} fill="#6A5A4E" {...out} strokeWidth={4} />
    <path d="M 0 -40 L -110 40" stroke="#C9A878" strokeWidth={5} />
    <path d="M 0 -40 L -110 40" stroke="#C9A878" strokeWidth={5} />
    <rect x={-150} y={20} width={300} height={400} rx={8} fill="#E6D6A8" {...out} />
    <circle cx={-110} cy={50} r={14} fill="#5E3E22" {...out} strokeWidth={4} />
    <Txt x={0} y={140} size={44}>{title}</Txt>
    <Txt x={0} y={190} size={26} fill={T.red}>for the year 1850</Txt>
    {[240, 280, 320, 360].map((k) => <path key={k} d={`M -110 ${k} H 110`} stroke="#8A6A44" strokeWidth={5} opacity={0.5} />)}
    {rip > 0 ? (
      <g transform={`rotate(${rip * 40} 150 420) translate(${rip * 160} ${rip * 80})`}>
        <rect x={-150} y={20} width={300} height={400} rx={8} fill="#F0E4BE" {...out} />
        {[100, 150, 200, 250, 300].map((k) => <path key={k} d={`M -110 ${k} H 110`} stroke="#8A6A44" strokeWidth={5} opacity={0.5} />)}
      </g>
    ) : null}
  </g>
);

/** Mail-order catalogue. glossy = slick paper. */
export const Catalog: React.FC<{ x: number; y: number; s?: number; glossy?: boolean; rot?: number }> = ({ x, y, s = 1, glossy, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-170} y={-230} width={340} height={460} rx={10} fill={glossy ? "#F4F2EE" : "#E0CFA0"} {...out} />
    <Txt x={0} y={-150} size={40}>CATALOGUE</Txt>
    {[[-90, -60], [80, -60], [-90, 90], [80, 90]].map(([a, b], i) => <rect key={i} x={a - 60} y={b - 50} width={120} height={100} rx={8} fill={["#B8553D", "#4E6A8A", "#6E8A4A", "#C9A43A"][i]} {...out} strokeWidth={4} />)}
    {glossy ? <path d="M -150 -200 L 60 210 M -80 -220 L 130 190" stroke="#FFFFFF" strokeWidth={22} opacity={0.7} /> : null}
  </g>
);

/** A flat sheet of paper, optionally with a name printed across it. */
export const Sheet: React.FC<{ x: number; y: number; w?: number; h?: number; rot?: number; name?: string; color?: string; lines?: boolean; perfume?: boolean }> = ({ x, y, w = 300, h = 380, rot = 0, name, color = P.paper, lines, perfume }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill={color} {...out} />
      {lines ? Array.from({ length: Math.floor(h / 60) }).map((_, i) => <path key={i} d={`M ${-w / 2 + 30} ${-h / 2 + 50 + i * 50} H ${w / 2 - 30}`} stroke="#3A2E26" strokeWidth={6} opacity={0.6} strokeDasharray="30 12" />) : null}
      {name ? <Txt x={0} y={14} size={Math.min(52, w / 11)} fill="#3A2E26" o={0.85}>{name}</Txt> : null}
      {perfume
        ? [0, 1, 2].map((i) => {
            const k = ((f + i * 20) % 60) / 60;
            return <path key={i} d={`M ${-60 + i * 60} ${-h / 2 - 20 - k * 120} q 20 -20 0 -40 q -20 -20 0 -40`} stroke="#C86A9A" strokeWidth={6} fill="none" opacity={Math.sin(k * Math.PI)} />;
          })
        : null}
    </g>
  );
};

/** Stack of sheets. */
export const Stack: React.FC<{ x: number; y: number; n?: number; w?: number; color?: string; s?: number }> = ({ x, y, n = 10, w = 260, color = P.paper, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }).map((_, i) => <rect key={i} x={-w / 2 + (i % 2) * 6} y={-i * 18 - 18} width={w} height={18} fill={color} stroke={T.ink} strokeWidth={4} />)}
  </g>
);

export const Coin: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 50 }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#E3B84A" {...out} />
    <circle cx={x} cy={y} r={r * 0.65} fill="none" stroke="#B88A2A" strokeWidth={6} />
  </g>
);

/** Flat pack of 500 sheets with a paper band. */
export const Packet: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-170} y={-120} width={340} height={240} rx={8} fill="#F0E6CC" {...out} />
    <rect x={-170} y={-40} width={340} height={80} fill="#4E6A5A" {...out} strokeWidth={5} />
    <Txt x={0} y={12} size={30} fill="#F6EEDA">MEDICATED PAPER</Txt>
    <Txt x={0} y={-66} size={28} fill="#3A2E26">500 sheets</Txt>
    <Txt x={0} y={96} size={28} fill={T.red}>50 cents</Txt>
  </g>
);

/* ------------------------- sets ------------------------- */

/** Modern bathroom wall with a roll holder. */
export const Bathroom: React.FC<View & { left?: number; bidet?: boolean; children?: React.ReactNode; spray?: boolean }> = ({ left = 0, bidet, spray, children, ...v }) => (
  <Stage mood={v.mood ?? "none"} from={v.from} to={v.to}>
    <rect width={1920} height={1080} fill={P.tile} />
    {Array.from({ length: 13 }).map((_, i) => <path key={`v${i}`} d={`M ${i * 160} 0 V 1080`} stroke={P.tileD} strokeWidth={5} />)}
    {Array.from({ length: 8 }).map((_, i) => <path key={`h${i}`} d={`M 0 ${i * 160} H 1920`} stroke={P.tileD} strokeWidth={5} />)}
    <rect x={1300} y={120} width={420} height={500} rx={30} fill="#CFE6EE" {...out} />
    <path d="M 1360 180 L 1460 300 M 1420 160 L 1560 330" stroke="#FFFFFF" strokeWidth={18} opacity={0.6} />
    <rect y={900} width={1920} height={180} fill="#9AA8B4" {...out} />
    <Roll x={700} y={520} s={1.3} left={left} />
    {bidet ? (
      <g>
        <path d="M 1120 900 V 760 Q 1120 700 1200 700 H 1560 Q 1640 700 1640 760 V 900 Z" fill="#F6F8FA" {...out} />
        <ellipse cx={1380} cy={710} rx={230} ry={40} fill="#E4ECF2" {...out} />
        <path d="M 1580 690 V 640 Q 1580 610 1610 610" stroke="#9AA4AE" strokeWidth={14} fill="none" strokeLinecap="round" />
      </g>
    ) : null}
    {spray ? (
      <g>
        <path d="M 1000 400 Q 1060 560 1040 700" stroke="#7A8490" strokeWidth={12} fill="none" />
        <rect x={980} y={320} width={50} height={110} rx={20} fill="#C9D2DA" {...out} transform="rotate(-20 1005 375)" />
      </g>
    ) : null}
    {children}
  </Stage>
);

/** Roman public latrine: long marble bench with keyhole seats, a running-water channel in front. */
export const Latrine: React.FC<View & { people?: Who[]; talk?: number[]; sponge?: boolean; bucket?: boolean; empty?: boolean; children?: React.ReactNode; glow?: Glow[] }> = ({ people = [], talk = [], sponge = true, bucket, children, glow, ...v }) => {
  const f = useCurrentFrame();
  const seats = 7;
  const sx = (i: number) => 250 + i * 236;
  return (
    <Stage mood={v.mood ?? "warm"} from={v.from} to={v.to} glow={glow ?? [[960, 220, 700, "#FFD89A", 0.35]]}>
      <rect width={1920} height={1080} fill={P.plaster} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <path d={`M ${160 + i * 440} 520 V 260 A 140 140 0 0 1 ${440 + i * 440} 260 V 520 Z`} fill={P.plasterD} {...out} />
          <path d={`M ${230 + i * 440} 300 V 220 A 70 70 0 0 1 ${370 + i * 440} 220 V 300 Z`} fill="#F7E2B0" {...out} strokeWidth={5} />
        </g>
      ))}
      <rect y={500} width={1920} height={40} fill="#B8553D" {...out} />
      <rect x={60} y={600} width={1800} height={50} rx={10} fill={P.marble} {...out} />
      <rect x={80} y={650} width={1760} height={170} fill={P.marbleD} {...out} />
      {Array.from({ length: seats }).map((_, i) => (
        <g key={i}>
          <ellipse cx={sx(i)} cy={622} rx={56} ry={14} fill="#3A2E26" />
          <rect x={sx(i) - 18} y={630} width={36} height={190} fill="#3A2E26" />
        </g>
      ))}
      {people.map((w, i) => (
        <Folk key={i} x={sx(i) - 60} y={800} s={0.78} who={w} pose="sit" talk={talk.includes(i)} seed={i + 2} flip={i % 3 === 2} />
      ))}
      <rect y={820} width={1920} height={260} fill="#B8A88A" {...out} />
      <rect x={0} y={860} width={1920} height={70} fill={P.water} {...out} />
      {Array.from({ length: 12 }).map((_, i) => {
        const x = ((i * 180 + f * 4) % 2100) - 90;
        return <path key={i} d={`M ${x} 892 q 30 -14 60 0 t 60 0`} stroke={P.waterL} strokeWidth={6} fill="none" />;
      })}
      {sponge ? [560, 1290].map((x, i) => <Tersorium key={x} x={x} y={930} s={0.34} rot={i ? 50 : -50} wet />) : null}
      {bucket ? <Bucket x={1760} y={1050} s={0.8} /> : null}
      {children}
    </Stage>
  );
};

/** Close-up of one seat: keyhole opening, vertical slot in the front, channel below. */
export const Seat: React.FC<View & { stick?: number; children?: React.ReactNode }> = ({ stick = 0, children, ...v }) => {
  const f = useCurrentFrame();
  return (
    <Stage mood={v.mood ?? "warm"} from={v.from} to={v.to}>
      <rect width={1920} height={1080} fill={P.plaster} />
      <rect x={0} y={300} width={1920} height={90} fill={P.marble} {...out} />
      <rect x={0} y={390} width={1920} height={470} fill={P.marbleD} {...out} />
      <ellipse cx={960} cy={345} rx={200} ry={40} fill="#2A2018" />
      <rect x={910} y={360} width={100} height={500} fill="#2A2018" />
      <rect y={860} width={1920} height={220} fill={P.water} {...out} />
      {Array.from({ length: 10 }).map((_, i) => {
        const x = ((i * 220 + f * 5) % 2200) - 120;
        return <path key={i} d={`M ${x} 930 q 40 -18 80 0 t 80 0`} stroke={P.waterL} strokeWidth={7} fill="none" />;
      })}
      {stick > 0 ? <Tersorium x={960} y={1100 - stick * 200} s={0.9} rot={6} /> : null}
      {children}
    </Stage>
  );
};

/** Busy Roman street outside the latrine. */
export const RomanStreet: React.FC<View & { children?: React.ReactNode }> = ({ children, ...v }) => (
  <Stage mood={v.mood ?? "warm"} from={v.from} to={v.to}>
    <rect width={1920} height={1080} fill={P.sky} />
    {[[0, 520, "#E8C9A0"], [560, 600, "#D9B088"], [1220, 700, "#E2BE94"]].map(([x, w, c], i) => (
      <g key={i}>
        <rect x={x as number} y={200 + i * 30} width={w as number} height={560} fill={c as string} {...out} />
        <path d={`M ${(x as number) - 20} ${200 + i * 30} L ${(x as number) + (w as number) / 2} ${130 + i * 30} L ${(x as number) + (w as number) + 20} ${200 + i * 30} Z`} fill="#B8553D" {...out} />
        {[0, 1, 2].map((j) => <rect key={j} x={(x as number) + 60 + j * 160} y={300 + i * 30} width={80} height={100} fill="#5A3A2A" {...out} strokeWidth={4} />)}
      </g>
    ))}
    <path d="M 760 760 V 560 A 100 100 0 0 1 960 560 V 760 Z" fill="#3A2A20" {...out} />
    <rect x={700} y={470} width={320} height={60} fill={P.marble} {...out} />
    <Txt x={860} y={515} size={36}>LATRINA</Txt>
    <rect y={760} width={1920} height={320} fill="#C9B08A" {...out} />
    {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M ${i * 220} 760 L ${i * 220 - 150} 1080`} stroke="#A8906A" strokeWidth={5} />)}
    {children}
  </Stage>
);

/** Sun-bleached Greek excavation: columns, trench, finds tray. */
export const Dig: React.FC<View & { finds?: number; children?: React.ReactNode }> = ({ finds = 0, children, ...v }) => (
  <Stage mood={v.mood ?? "day"} from={v.from} to={v.to}>
    <rect width={1920} height={1080} fill="#BFDDEE" />
    <path d="M 0 520 Q 500 430 1000 500 T 1920 470 V 600 H 0 Z" fill="#A8B88A" />
    {[1240, 1400, 1560, 1720].map((x, i) => <rect key={x} x={x - 36} y={260 + (i % 2) * 60} width={72} height={340 - (i % 2) * 60} fill={P.marble} {...out} />)}
    <rect x={1180} y={230} width={360} height={36} fill={P.marble} {...out} />
    <rect y={600} width={1920} height={480} fill={P.sand} {...out} />
    <path d="M 200 700 H 1100 L 1040 960 H 260 Z" fill="#B8945E" {...out} />
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M ${260 + i * 160} 700 V 960`} stroke="#9A7A4A" strokeWidth={4} strokeDasharray="12 10" />)}
    <rect x={1240} y={800} width={520} height={200} rx={10} fill={P.woodD} {...out} />
    {Array.from({ length: Math.round(finds) }).map((_, i) => <Shard key={i} x={1320 + (i % 3) * 170} y={860 + Math.floor(i / 3) * 80} s={0.42} rot={i * 30} seed={i + 3} />)}
    {children}
  </Stage>
);

/** Sepia Japanese latrine site: wooden fence, pit, water bucket. */
export const NaraSite: React.FC<View & { children?: React.ReactNode }> = ({ children, ...v }) => (
  <Stage mood={v.mood ?? "sepia"} from={v.from} to={v.to}>
    <rect width={1920} height={1080} fill="#E9D8B0" />
    <path d="M 300 380 L 960 200 L 1620 380 Z" fill="#5E4A3A" {...out} />
    <rect x={380} y={380} width={1160} height={60} fill="#7A5A3A" {...out} />
    {[420, 900, 1500].map((x) => <rect key={x} x={x - 24} y={440} width={48} height={360} fill="#7A5A3A" {...out} />)}
    {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={100 + i * 130} y={560} width={30} height={240} fill="#9A7A52" {...out} strokeWidth={4} />)}
    <rect y={800} width={1920} height={280} fill="#B8A07A" {...out} />
    <ellipse cx={960} cy={900} rx={220} ry={50} fill="#3A2E26" {...out} />
    <Bucket x={1400} y={980} s={0.9} />
    {children}
  </Stage>
);

/** Damp northern forest; night = in the dark. */
export const Forest: React.FC<View & { night?: boolean; children?: React.ReactNode; hay?: boolean }> = ({ night, hay, children, ...v }) => (
  <Stage mood={v.mood ?? (night ? "night" : "cold")} from={v.from} to={v.to} glow={night ? [[1500, 180, 160, "#F3EED8", 0.6]] : []}>
    <rect width={1920} height={1080} fill={night ? P.night : "#B8C8B8"} />
    {night ? <circle cx={1500} cy={180} r={52} fill="#F3EED8" {...out} /> : null}
    {[[120, 1.2], [420, 0.9], [760, 1.1], [1180, 1], [1520, 1.25], [1820, 0.95]].map(([x, s], i) => (
      <g key={i} transform={`translate(${x} 780) scale(${s})`}>
        <rect x={-30} y={-200} width={60} height={200} fill="#4E3A2A" {...out} />
        <path d="M 0 -700 L 170 -320 L 90 -320 L 210 -160 L -210 -160 L -90 -320 L -170 -320 Z" fill={i % 2 ? "#2E5A3A" : "#3A6A40"} {...out} />
      </g>
    ))}
    <rect y={760} width={1920} height={320} fill={night ? "#2A3A2A" : "#6A7E4A"} {...out} />
    <Moss x={340} y={900} s={1.2} />
    <Moss x={1000} y={980} s={0.9} />
    <Moss x={1620} y={920} s={1.1} c="#507A32" />
    {Array.from({ length: 9 }).map((_, i) => <Leaf key={i} x={150 + i * 210} y={1060} s={0.35} rot={-40 + (i % 4) * 25} c={i % 2 ? "#8AA84A" : "#A8963A"} />)}
    {hay ? <path d="M 1300 780 Q 1420 620 1560 780 Z" fill="#D8B860" {...out} /> : null}
    {children}
  </Stage>
);

/** Grey seashore with seaweed; winter = snow on the ground. */
export const Coast: React.FC<View & { winter?: boolean; children?: React.ReactNode }> = ({ winter, children, ...v }) => {
  const f = useCurrentFrame();
  return (
    <Stage mood={v.mood ?? "cold"} from={v.from} to={v.to}>
      <rect width={1920} height={1080} fill={winter ? "#C8D4DE" : P.skyGrey} />
      <rect y={420} width={1920} height={260} fill="#4E7A90" />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M ${((i * 260 + f * 3) % 2100) - 100} ${480 + (i % 3) * 60} q 40 -20 80 0 t 80 0`} stroke="#CFE8FA" strokeWidth={6} fill="none" />)}
      <path d={`M 0 700 Q 500 ${660 + Math.sin(f / 12) * 10} 960 690 T 1920 680 V 1080 H 0 Z`} fill={winter ? P.snow : "#C9B48A"} {...out} />
      {winter ? null : [300, 780, 1300, 1650].map((x, i) => <path key={x} d={`M ${x - 100} ${880 + i * 20} q 50 -60 100 0 q 50 -60 100 0 q 30 40 -100 30 q -130 10 -100 -30`} fill="#4E6A2E" {...out} strokeWidth={5} />)}
      {winter ? <Snow n={60} speed={2} /> : null}
      {children}
    </Stage>
  );
};

/** Warm courtyard with a water pot and a stream. */
export const Courtyard: React.FC<View & { children?: React.ReactNode }> = ({ children, ...v }) => {
  const f = useCurrentFrame();
  return (
    <Stage mood={v.mood ?? "warm"} from={v.from} to={v.to}>
      <rect width={1920} height={1080} fill="#F4D9A0" />
      <rect x={0} y={180} width={1920} height={560} fill="#E2B88A" {...out} />
      {[300, 960, 1620].map((x) => <path key={x} d={`M ${x - 140} 740 V 420 Q ${x} 260 ${x + 140} 420 V 740 Z`} fill="#B8704A" {...out} />)}
      <rect y={740} width={1920} height={340} fill="#D8B07A" {...out} />
      <path d="M 0 900 Q 600 860 1100 920 T 1920 900 V 980 Q 1400 1000 1000 960 T 0 980 Z" fill={P.water} {...out} />
      {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M ${((i * 300 + f * 4) % 2100) - 100} 940 q 30 -12 60 0 t 60 0`} stroke={P.waterL} strokeWidth={5} fill="none" />)}
      {children}
    </Stage>
  );
};

/** Chinese paper workshop: vat, mould, sheets drying on a wall. */
export const PaperShop: React.FC<View & { children?: React.ReactNode }> = ({ children, ...v }) => (
  <Stage mood={v.mood ?? "warm"} from={v.from} to={v.to} glow={[[960, 400, 700, "#FFD08A", 0.35]]}>
    <rect width={1920} height={1080} fill="#D8C4A0" />
    <rect x={0} y={120} width={1920} height={40} fill={P.red} {...out} />
    {Array.from({ length: 6 }).map((_, i) => <Sheet key={i} x={260 + i * 280} y={380} w={220} h={280} rot={(i % 2) * 2 - 1} />)}
    <rect y={760} width={1920} height={320} fill="#7A5232" {...out} />
    <rect x={560} y={640} width={800} height={200} rx={20} fill="#6A4A2E" {...out} />
    <ellipse cx={960} cy={650} rx={380} ry={36} fill="#BFD8E0" {...out} />
    {children}
  </Stage>
);

/** Ming imperial storehouse: red pillars, gold roof, stacked sheets. */
export const Palace: React.FC<View & { stacks?: number; yellow?: boolean; children?: React.ReactNode }> = ({ stacks = 6, yellow, children, ...v }) => (
  <Stage mood={v.mood ?? "warm"} from={v.from} to={v.to} glow={[[960, 300, 800, "#FFE0A0", 0.3]]}>
    <rect width={1920} height={1080} fill="#E8D4B0" />
    <path d="M 40 240 Q 960 120 1880 240 L 1800 300 H 120 Z" fill="#E3A830" {...out} />
    <rect x={120} y={300} width={1680} height={40} fill={P.red} {...out} />
    {[200, 700, 1220, 1720].map((x) => <rect key={x} x={x - 34} y={340} width={68} height={480} fill={P.red} {...out} />)}
    <rect y={820} width={1920} height={260} fill="#9A6A42" {...out} />
    {Array.from({ length: stacks }).map((_, i) => (
      <Stack key={i} x={360 + (i % 6) * 240} y={820 - Math.floor(i / 6) * 0} n={12 + (i % 3) * 4} w={200} color={yellow ? P.yellow : P.paper} />
    ))}
    {children}
  </Stage>
);

/** Sepia European print shop with a wooden press. */
export const PrintShop: React.FC<View & { children?: React.ReactNode }> = ({ children, ...v }) => (
  <Stage mood={v.mood ?? "sepia"} from={v.from} to={v.to} glow={[[600, 300, 500, "#FFE0A0", 0.3]]}>
    <rect width={1920} height={1080} fill="#CDB896" />
    <rect x={200} y={140} width={260} height={320} fill="#F0E2BE" {...out} />
    {Array.from({ length: 4 }).map((_, i) => <path key={i} d={`M 330 140 V 460 M 200 ${220 + i * 80} H 460`} stroke={P.woodD} strokeWidth={10} />)}
    <rect x={820} y={180} width={60} height={640} fill={P.woodD} {...out} />
    <rect x={1260} y={180} width={60} height={640} fill={P.woodD} {...out} />
    <rect x={780} y={160} width={580} height={70} fill={P.wood} {...out} />
    <rect x={880} y={420} width={380} height={50} fill={P.wood} {...out} />
    <path d="M 1070 230 V 420" stroke="#4A4A52" strokeWidth={30} />
    <path d="M 1070 300 H 1420" stroke={P.woodD} strokeWidth={24} strokeLinecap="round" />
    <rect x={760} y={600} width={620} height={60} fill={P.wood} {...out} />
    {[1500, 1600, 1700].map((x, i) => <Sheet key={x} x={x} y={300 + i * 10} w={160} h={210} lines />)}
    <rect y={820} width={1920} height={260} fill="#7A5A3A" {...out} />
    {children}
  </Stage>
);

/** Snowy 1800s farm with an outhouse at the back of the yard. */
export const Farm: React.FC<View & { snow?: boolean; children?: React.ReactNode; walk?: number }> = ({ snow = true, children, ...v }) => (
  <Stage mood={v.mood ?? "cold"} from={v.from} to={v.to} glow={[[420, 480, 200, "#FFC878", 0.4]]}>
    <rect width={1920} height={1080} fill="#C8D6E4" />
    <path d="M 0 560 Q 700 480 1300 540 T 1920 520 V 700 H 0 Z" fill="#E8EEF4" />
    <rect x={160} y={360} width={560} height={380} fill="#B8553D" {...out} />
    <path d="M 130 370 L 440 180 L 750 370 Z" fill="#F4F8FC" {...out} />
    <rect x={240} y={440} width={110} height={110} fill="#FFD890" {...out} />
    <rect x={500} y={560} width={110} height={180} fill="#5E3E22" {...out} />
    <Smoke x={620} y={200} h={300} color="#E8E8EC" o={0.5} />
    <rect x={600} y={170} width={50} height={110} fill="#7A4A3A" {...out} />
    <g transform="translate(1480 760)">
      <rect x={-110} y={-320} width={220} height={320} fill="#8A6A4A" {...out} />
      <path d="M -130 -310 L 0 -400 L 130 -310 Z" fill="#F4F8FC" {...out} />
      <rect x={-80} y={-280} width={160} height={270} fill="#7A5A3A" {...out} />
      <path d="M -14 -240 a 26 26 0 1 0 28 0 a 18 18 0 1 1 -28 0 Z" fill="#2A2018" />
      {Array.from({ length: 4 }).map((_, i) => <path key={i} d={`M ${-100 + i * 60} -310 V 0`} stroke="#6A4A2E" strokeWidth={4} />)}
    </g>
    <rect y={740} width={1920} height={340} fill="#F0F4F8" {...out} />
    {Array.from({ length: 6 }).map((_, i) => <ellipse key={i} cx={700 + i * 130} cy={820 + (i % 2) * 30} rx={26} ry={12} fill="#C8D4E0" />)}
    {snow ? <Snow n={70} speed={2.4} /> : null}
    {children}
  </Stage>
);

/** Inside the outhouse: board walls, seat, almanac on a nail, cob basket. */
export const Outhouse: React.FC<View & { rip?: number; cobs?: boolean; catalog?: boolean; glossy?: boolean; book?: boolean; children?: React.ReactNode }> = ({ rip = 0, cobs, catalog, glossy, book = true, children, ...v }) => (
  <Stage mood={v.mood ?? "cold"} from={v.from} to={v.to} glow={[[960, 160, 260, "#DDE8F4", 0.5]]}>
    <rect width={1920} height={1080} fill="#8A6A4A" />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M ${i * 170} 0 V 1080`} stroke="#6A4A2E" strokeWidth={8} />)}
    <path d="M 930 140 a 30 30 0 1 0 32 0 a 22 22 0 1 1 -32 0 Z" fill="#DDE8F4" />
    <rect x={300} y={720} width={1320} height={360} fill="#7A5A3A" {...out} />
    <rect x={260} y={690} width={1400} height={50} fill="#9A7A52" {...out} />
    <ellipse cx={960} cy={712} rx={150} ry={22} fill="#2A2018" />
    {book ? <Almanac x={1400} y={260} s={0.9} rip={rip} /> : null}
    {catalog ? <Catalog x={500} y={420} s={0.8} glossy={glossy} rot={-4} /> : null}
    {cobs ? (
      <g>
        <path d="M 1500 1080 L 1530 900 H 1800 L 1830 1080 Z" fill="#9A7A4A" {...out} />
        {[1580, 1660, 1740].map((x, i) => <Cob key={x} x={x} y={900} s={0.5} rot={-20 + i * 20} red={i === 1} />)}
      </g>
    ) : null}
    {children}
  </Stage>
);

/** Sepia 1857 New York shop counter. */
export const Shop1857: React.FC<View & { children?: React.ReactNode; packs?: number }> = ({ children, packs = 6, ...v }) => (
  <Stage mood={v.mood ?? "sepia"} from={v.from} to={v.to} glow={[[960, 260, 600, "#FFE0A0", 0.35]]}>
    <rect width={1920} height={1080} fill="#D8C4A0" />
    {[200, 420].map((y) => <rect key={y} x={160} y={y} width={1600} height={24} fill={P.woodD} {...out} />)}
    {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={200 + i * 155} y={120 + (i % 3) * 10} width={110} height={80 - (i % 3) * 10} fill={["#B8553D", "#4E6A8A", "#C9A43A"][i % 3]} {...out} strokeWidth={4} />)}
    {Array.from({ length: packs }).map((_, i) => <rect key={i} x={240 + i * 250} y={340} width={190} height={80} fill="#F0E6CC" {...out} strokeWidth={4} />)}
    <rect y={760} width={1920} height={320} fill="#7A5232" {...out} />
    <rect x={260} y={640} width={1400} height={140} fill={P.wood} {...out} />
    <rect x={240} y={620} width={1440} height={30} fill="#A87A4A" {...out} />
    {children}
  </Stage>
);

/** Sepia 1891 patent drawing of a perforated roll. over: loose end over the top. */
export const Patent: React.FC<View & { over?: boolean; perf?: number }> = ({ over = true, perf = 1, ...v }) => {
  const f = useCurrentFrame();
  const k = ease(f, 6, 40);
  return (
    <Stage mood={v.mood ?? "sepia"} from={v.from} to={v.to}>
      <rect width={1920} height={1080} fill="#D9C9A4" />
      <rect x={260} y={60} width={1400} height={960} fill="#F4EAD0" {...out} />
      <Txt x={960} y={150} size={44} fill="#5A4A3A">S. WHEELER — WRAPPING OR TOILET PAPER ROLL</Txt>
      <Txt x={960} y={200} size={34} fill="#7A6A54">Patented 1891</Txt>
      <g stroke="#3A3A4A" strokeWidth={5} fill="none" opacity={k}>
        <ellipse cx={760} cy={520} rx={90} ry={180} />
        <ellipse cx={1160} cy={520} rx={90} ry={180} />
        <path d="M 760 340 H 1160 M 760 700 H 1160" />
        <ellipse cx={760} cy={520} rx={30} ry={60} />
        {over ? <path d="M 760 340 C 640 340 620 420 640 520 V 900 M 1160 340 C 1040 340 1020 420 1040 520 V 900" /> : <path d="M 760 700 L 700 900 M 1160 700 L 1100 900" />}
        {over && perf ? [620, 720, 820].map((y) => <path key={y} d={`M 640 ${y} L 1040 ${y}`} strokeDasharray="14 12" />) : null}
      </g>
      <Txt x={1380} y={940} size={30} fill="#7A6A54">Fig. 1</Txt>
    </Stage>
  );
};

/** Sepia 1930s newspaper-style ad. */
export const Ad: React.FC<View & { children?: React.ReactNode }> = ({ children, ...v }) => (
  <Stage mood={v.mood ?? "sepia"} from={v.from} to={v.to}>
    <rect width={1920} height={1080} fill="#CDBB98" />
    <rect x={420} y={60} width={1080} height={960} fill="#F1E6C8" {...out} />
    {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M 480 ${120 + i * 26} H ${i % 3 ? 900 : 860}`} stroke="#8A7A64" strokeWidth={5} opacity={0.5} />)}
    <Txt x={960} y={560} size={110} fill={T.red}>SPLINTER-FREE!</Txt>
    <Roll x={960} y={700} s={0.75} left={0.8} side tail={0.4} />
    <Txt x={960} y={980} size={40} fill="#5A4A3A">Toilet tissue, 1935</Txt>
    {children}
  </Stage>
);

/** Supermarket aisle; empty = 2020 bare shelves. */
export const Aisle: React.FC<View & { empty?: boolean; children?: React.ReactNode }> = ({ empty, children, ...v }) => (
  <Stage mood={v.mood ?? (empty ? "cold" : "none")} from={v.from} to={v.to}>
    <rect width={1920} height={1080} fill="#E8EEF2" />
    {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={120 + i * 300} y={40} width={200} height={30} rx={10} fill="#FFFFFF" />)}
    <rect x={80} y={140} width={1760} height={680} fill="#C8D2DA" {...out} />
    {[0, 1, 2].map((r) => (
      <g key={r}>
        <rect x={80} y={340 + r * 220} width={1760} height={24} fill="#8A98A8" {...out} strokeWidth={4} />
        {empty
          ? r === 1
            ? <Roll x={1400} y={300 + r * 220} s={0.45} left={0.8} holder={false} tail={0} />
            : null
          : Array.from({ length: 14 }).map((_, i) => (
              <g key={i} transform={`translate(${160 + i * 122} ${270 + r * 220})`}>
                <rect x={-56} y={-60} width={112} height={130} rx={14} fill={["#F6F8FA", "#E8F0F8", "#F8EEF2"][(i + r) % 3]} {...out} strokeWidth={4} />
                <rect x={-56} y={-10} width={112} height={28} fill={["#4E8AC8", "#C86A8A", "#6AA86A"][(i + r) % 3]} />
              </g>
            ))}
      </g>
    ))}
    <rect y={820} width={1920} height={260} fill="#BCC6CE" {...out} />
    {children}
  </Stage>
);

/** Shopping trolley. */
export const Trolley: React.FC<{ x: number; y: number; s?: number; full?: boolean }> = ({ x, y, s = 1, full }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {full ? Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-150 + (i % 4) * 80} y={-310 - Math.floor(i / 4) * 80} width={72} height={84} rx={10} fill="#F6F8FA" {...out} strokeWidth={4} />) : null}
    <path d="M -180 -230 H 180 L 150 -60 H -140 Z" fill="rgba(200,210,220,0.5)" stroke="#5A6878" strokeWidth={10} strokeLinejoin="round" />
    <path d="M 180 -230 L 230 -280 H 270" stroke="#5A6878" strokeWidth={10} fill="none" strokeLinecap="round" />
    <path d="M -140 -60 L -130 -20 H 140" stroke="#5A6878" strokeWidth={10} fill="none" />
    {[-110, 120].map((k) => <circle key={k} cx={k} cy={-6} r={18} fill="#2E3442" {...out} strokeWidth={4} />)}
  </g>
);
