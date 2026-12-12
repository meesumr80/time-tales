import React from "react";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Sfx } from "../../components/sfx";
import { ease, lin } from "../../lib/anim";
import { Big, Captions, Fire, out, Point, Smoke, Snow, Stage, Stamp, T, Tag, Wind } from "../../timetales/kit";
import { Folk } from "../../timetales/Folk";
import { BedSide, Board, Brazier, Castle, Room, Split, Txt } from "../castles/sets";
import { CUES } from "./captions";
import {
  BlockedWind,
  Breath,
  Colosseum,
  Cross,
  Farmhouse,
  Fibres,
  Futon,
  Hibachi,
  Interior,
  Irori,
  J,
  Kairo,
  Kotatsu,
  Kyoto,
  Minka,
  Modern,
  Print,
  PrintRoom,
  RisingHeat,
  Ring,
  Section,
  Shoji,
  Soup,
  StoneWall,
  Summer,
  Sunbeams,
  Valley,
  WoodFrame,
  Woodpile,
} from "./sets";

const FPS = 30;
export const PAPER_DURATION = Math.round(418.2 * FPS);

/* ---------- helpers ---------- */

const Slide: React.FC<{ from: number; to: number; dur?: number; children: React.ReactNode }> = ({ from, to, dur = 100, children }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${interpolate(f, [0, dur], [from, to], { extrapolateRight: "clamp" })} 0)`}>{children}</g>;
};
const Fade: React.FC<{ at: number; dur?: number; children: React.ReactNode }> = ({ at, dur = 10, children }) => {
  const f = useCurrentFrame();
  return <g opacity={ease(f, at, dur)}>{children}</g>;
};
const Check: React.FC<{ x: number; y: number; at: number }> = ({ x, y, at }) => {
  const f = useCurrentFrame();
  return <path d={`M ${x - 40} ${y} l 30 36 l 62 -80`} stroke={T.teal} strokeWidth={24} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={200} strokeDashoffset={200 * (1 - ease(f, at, 12))} opacity={ease(f, at, 2)} />;
};
const Fan = () => (
  <g transform="rotate(-20)">
    <path d="M 0 0 V 70" stroke={T.ink} strokeWidth={10} />
    <circle cx={0} cy={-40} r={60} fill="#F3ECDD" {...out} strokeWidth={5} />
    <circle cx={0} cy={-40} r={30} fill={T.red} opacity={0.8} />
  </g>
);
const Sweat: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {[0, 1, 2].map((i) => {
        const k = ((f + i * 15) % 45) / 45;
        return <path key={i} d={`M ${x + (i - 1) * 70} ${y + k * 90} q -14 22 0 30 q 14 -8 0 -30`} fill="#8FC4EA" stroke={T.ink} strokeWidth={3} opacity={1 - k} />;
      })}
    </g>
  );
};
const SunGlare = () => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(1640 220) rotate(${f / 3})`}>
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d="M 0 -150 V -200" stroke="#FFC23A" strokeWidth={14} strokeLinecap="round" transform={`rotate(${i * 30})`} />)}
      <circle r={110} fill="#FFD25A" {...out} />
    </g>
  );
};
/** Finger poking through a shoji panel, with cold air coming back in. */
const Poke = () => {
  const f = useCurrentFrame();
  const k = ease(f, 10, 18);
  return (
    <Stage mood="cold" from={[960, 540, 1]} to={[1100, 520, 1.2]}>
      <Shoji x={-20} y={-20} w={1960} h={1120} lit={0.15} cols={4} rows={3} hole={k * 5} />
      <g transform={`translate(${interpolate(k, [0, 1], [700, 1170])} ${545 + (1 - k) * 60}) rotate(-12)`}>
        <rect x={-700} y={-48} width={760} height={96} rx={48} fill="#E6B48A" {...out} />
        <ellipse cx={22} cy={-14} rx={22} ry={16} fill="#F6D9C2" stroke={T.ink} strokeWidth={4} />
        {[-180, -260].map((k) => <path key={k} d={`M ${k} -30 q 10 30 0 60`} stroke={T.ink} strokeWidth={4} fill="none" opacity={0.6} />)}
        <rect x={-760} y={-110} width={260} height={230} rx={90} fill="#E6B48A" {...out} />
      </g>
      <Fade at={34}>
        <Wind x={1360} y={420} dx={-520} n={3} gap={70} />
      </Fade>
    </Stage>
  );
};
const Calendar = () => {
  const f = useCurrentFrame();
  const months = ["December", "January", "February", "March"];
  const i = Math.min(3, Math.floor(f / 26));
  return (
    <div style={{ position: "absolute", right: 120, top: 120, width: 360, background: T.paper, border: `6px solid ${T.ink}`, borderRadius: 18, overflow: "hidden", boxShadow: "8px 8px 0 rgba(42,30,20,0.5)" }}>
      <div style={{ background: T.red, height: 50 }} />
      <div style={{ fontFamily: "Fredoka", fontWeight: 700, fontSize: 64, textAlign: "center", padding: "20px 0 28px", color: T.ink }}>{months[i]}</div>
    </div>
  );
};
const QuakeStone: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Board>
      <rect x={300} y={880} width={1320} height={30} fill="#8A6A44" {...out} />
      <StoneWall x={960} y={880} shake={f < 70 ? 1 : 0} fall={ease(f, 46, 34)} />
      <Txt x={960} y={170} size={72}>Earthquake country</Txt>
    </Board>
  );
};
const QuakeBoth: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Board>
      <rect x={120} y={880} width={1680} height={30} fill="#8A6A44" {...out} />
      <StoneWall x={560} y={880} fall={1} />
      <WoodFrame x={1360} y={880} shake={f < 80 ? 1 : 0.2} />
      <Txt x={560} y={260} size={60}>Stone</Txt>
      <Txt x={1360} y={190} size={60}>Wood + paper</Txt>
      <Cross x={560} y={600} r={110} at={20} />
      <Check x={1360} y={300} at={40} />
    </Board>
  );
};
/** Animated slide of the middle shoji. */
const Opening: React.FC<{ view: "summer" | "snow"; a: number; b: number; children?: React.ReactNode; mood?: "day" | "cold" }> = ({ view, a, b, children, mood }) => {
  const f = useCurrentFrame();
  return (
    <Interior view={view} open={a + (b - a) * ease(f, 10, 40)} lit={0.2} mood={mood ?? (view === "summer" ? "day" : "cold")} from={[960, 540, 1.02]} to={[960, 540, 1.08]}>
      {children}
    </Interior>
  );
};
const Shutting: React.FC<{ view: "snow" | "dusk" }> = ({ view }) => {
  const f = useCurrentFrame();
  return <Interior view={view} open={1} amado={ease(f, 12, 60)} lit={0.4} mood="dusk" from={[960, 480, 1.25]} to={[960, 480, 1.4]} />;
};
const Build: React.FC<{ a: number; b: number; label: string }> = ({ a, b, label }) => {
  const f = useCurrentFrame();
  return (
    <Board>
      <rect x={300} y={900} width={1320} height={24} fill="#CDBB7C" {...out} />
      <Kotatsu x={960} y={900} s={1.25} build={a + (b - a) * ease(f, 8, 40)} heat={0.5} />
      <Txt x={960} y={170} size={70}>{label}</Txt>
    </Board>
  );
};
const Recap: React.FC<{ n: number }> = ({ n }) => {
  const f = useCurrentFrame();
  const items = ["Not the walls", "Tatami floors", "Quilted robes", "Sunken hearths", "One quilted table"];
  return (
    <Board>
      <Txt x={960} y={170} size={74}>How they survived</Txt>
      {items.slice(0, n).map((t, i) => {
        const fresh = i >= n - (n === 2 ? 2 : n === 4 ? 2 : 1);
        const k = fresh ? ease(f, 6 + (i - (n - 2)) * 26, 14) : 1;
        return (
          <g key={t} opacity={k} transform={`translate(${(1 - k) * 60} 0)`}>
            <rect x={560} y={240 + i * 150} width={800} height={110} rx={55} fill={i === 0 ? "#E9D7B2" : i === 4 ? T.gold : T.paper} {...out} />
            <Txt x={960} y={312 + i * 150} size={56}>{t}</Txt>
            {i === 0 ? <path d="M 620 295 H 1300" stroke={T.red} strokeWidth={12} strokeLinecap="round" /> : null}
          </g>
        );
      })}
    </Board>
  );
};
const LeakArrows = () => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        const k = ((f + i * 9) % 54) / 54;
        const r = 120 + k * 520;
        return <path key={i} d={`M ${960 + Math.cos(a) * r} ${640 + Math.sin(a) * r * 0.55} l ${Math.cos(a) * 50} ${Math.sin(a) * 30}`} stroke="#F08A3C" strokeWidth={16} strokeLinecap="round" opacity={Math.sin(k * Math.PI)} />;
      })}
    </g>
  );
};
const Tent = () => {
  const f = useCurrentFrame();
  return (
    <Board>
      <Snow n={60} speed={2} r={4} />
      <path d="M 560 900 L 960 330 L 1360 900 Z" fill="#B9A06E" {...out} />
      <path d="M 960 330 L 880 900 H 1040 Z" fill="#2A1E14" opacity={0.85} />
      <g transform="translate(960 900)">
        <rect x={-14} y={-80} width={28} height={80} fill="#F3ECDD" {...out} strokeWidth={4} />
        <path d={`M 0 -84 C -12 -100 ${Math.sin(f / 3) * 4} -116 0 -130 C 10 -112 12 -100 0 -84 Z`} fill="#FFC23A" />
      </g>
      <Wind x={1700} y={420} dx={-500} n={3} color="#9FB8D8" />
      <Txt x={960} y={170} size={70}>Heating a tent with a candle</Txt>
    </Board>
  );
};
const AirVsPeople = () => (
  <Board>
    <Txt x={540} y={200} size={64}>Warm the air?</Txt>
    <Txt x={1380} y={200} size={64}>Warm the people</Txt>
    <rect x={240} y={280} width={600} height={560} rx={30} fill="#DDEBF5" stroke={T.ink} strokeWidth={6} strokeDasharray="30 20" />
    <RisingHeat x={540} y={760} top={300} />
    <Cross x={540} y={560} r={160} at={30} />
    <g transform="translate(1380 840)">
      <Folk x={0} y={0} s={1.1} who="edoMan" expr="smile" />
      <Ring x={0} y={-230} r={260} at={46} />
    </g>
  </Board>
);
const Three: React.FC = () => {
  const f = useCurrentFrame();
  const cards = ["1  Layers", "2  Fire", "3  ?"];
  return (
    <Board>
      <Txt x={960} y={170} size={74}>Three clever stages</Txt>
      {cards.map((c, i) => {
        const k = ease(f, 8 + i * 18, 14);
        return (
          <g key={c} opacity={k} transform={`translate(${300 + i * 460} ${560 - (1 - k) * 60})`}>
            <rect x={0} y={-180} width={400} height={360} rx={30} fill={i === 2 ? T.gold : T.paper} {...out} />
            <Txt x={200} y={20} size={66}>{c}</Txt>
          </g>
        );
      })}
    </Board>
  );
};
const Coat = () => {
  const f = useCurrentFrame();
  return (
    <><Board>
      <Txt x={960} y={170} size={70}>A wearable quilt</Txt>
      <path d="M 700 320 L 1220 320 L 1420 520 L 1300 600 L 1230 540 L 1230 900 L 690 900 L 690 540 L 620 600 L 500 520 Z" fill="#6E4A2E" {...out} />
      <path d="M 900 320 L 960 520 L 1020 320" fill="none" stroke="#E9E2D0" strokeWidth={22} />
      {Array.from({ length: 14 }).map((_, i) => {
        const x = 760 + (i % 5) * 100;
        const y = 580 + Math.floor(i / 5) * 110 + Math.sin(f / 10 + i) * 6;
        return <circle key={i} cx={x} cy={y} r={30} fill="#F3B76A" opacity={0.75} stroke={T.ink} strokeWidth={3} />;
      })}
    </Board><Point t="trapped warm air" x={1560} y={760} tx={1220} ty={700} delay={18} /></>
  );
};
const TatamiCut = () => (
  <><Board>
    <Txt x={960} y={170} size={70}>Inside a tatami mat</Txt>
    <rect x={360} y={420} width={1200} height={60} fill="#D9C98E" {...out} />
    {Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M ${380 + i * 40} 430 V 470`} stroke="#B8A468" strokeWidth={5} />)}
    <rect x={360} y={480} width={1200} height={220} fill="#C9A85E" {...out} />
    {Array.from({ length: 40 }).map((_, i) => <path key={i} d={`M 370 ${495 + (i % 10) * 20} H 1550`} stroke="#A98A48" strokeWidth={4} opacity={0.6} transform={`translate(${(i % 3) * 8} 0)`} />)}
    <rect x={360} y={700} width={1200} height={30} fill={J.edge} {...out} />
  </Board><Point t="woven rush surface" x={1500} y={330} tx={1300} ty={440} delay={10} /><Point t="packed rice straw" x={540} y={850} tx={720} ty={620} delay={24} /></>
);
const FloorBlock: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Board>
      <Txt x={960} y={170} size={70}>Blocking the cold from below</Txt>
      <rect x={300} y={560} width={1320} height={70} fill={J.tatami} {...out} />
      <rect x={300} y={630} width={1320} height={40} fill={J.wood} {...out} />
      {[-450, -150, 150, 450].map((k, i) => {
        const t = ((f + i * 12) % 48) / 48;
        return <path key={i} d={`M ${960 + k} ${960 - t * 260} l -24 40 M ${960 + k} ${960 - t * 260} l 24 40`} stroke="#6EB0E0" strokeWidth={14} strokeLinecap="round" fill="none" opacity={Math.sin(t * Math.PI)} />;
      })}
      <Futon x={900} y={560} s={0.8} who="edoGran" />
      <Check x={1500} y={420} at={30} />
    </Board>
  );
};
const PitCut = () => (
  <><Board>
    <Txt x={960} y={170} size={70}>A square pit in the floor</Txt>
    <rect x={200} y={700} width={1520} height={40} fill={J.wood} {...out} />
    <Irori x={960} y={740} s={1.7} level={0.6} pot={false} hook={false} cut />
  </Board><Point t="stone lining" x={420} y={950} tx={600} ty={950} delay={10} /><Point t="packed ash" x={1520} y={480} tx={1150} ty={680} delay={24} /></>
);
const Risks: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Board>
      <Txt x={960} y={170} size={72}>Two deadly risks</Txt>
      <g opacity={ease(f, 6, 12)}>
        <Fire x={560} y={760} s={1.5} />
        <Txt x={560} y={900} size={58}>House fire</Txt>
      </g>
      <g opacity={ease(f, 40, 12)}>
        <Smoke x={1360} y={760} h={360} n={8} size={46} o={0.55} color="#A8B08A" />
        <Txt x={1360} y={900} size={58}>Carbon monoxide</Txt>
      </g>
    </Board>
  );
};
const PaperVs = () => (
  <Board>
    <rect x={300} y={300} width={520} height={620} fill="#FFFFFF" {...out} />
    <Txt x={560} y={260} size={58}>Printer paper</Txt>
    <rect x={1100} y={300} width={520} height={620} fill="#EFE4CC" {...out} />
    {Array.from({ length: 26 }).map((_, i) => <path key={i} d={`M ${1110 + (i * 37) % 500} ${310 + ((i * 53) % 580)} q 60 30 140 ${i % 2 ? 40 : -30}`} stroke="#C2AE84" strokeWidth={5} fill="none" />)}
    <Txt x={1360} y={260} size={58}>Washi</Txt>
  </Board>
);
const HeatBoxes = () => (
  <Board>
    <Txt x={540} y={200} size={60}>Heat the room</Txt>
    <Txt x={1380} y={200} size={60}>Heat the legs</Txt>
    <rect x={240} y={280} width={600} height={560} rx={20} fill="#FFD9A8" opacity={0.6} {...out} />
    <Folk x={540} y={800} s={0.9} who="jMan" expr="ok" />
    <rect x={1080} y={280} width={600} height={560} rx={20} fill="#DDEBF5" {...out} />
    <Kotatsu x={1380} y={820} s={0.7} seats={[{ who: "jMan" }]} heat={1} />
    <Txt x={540} y={900} size={46} fill={T.red}>lots of fuel</Txt>
    <Txt x={1380} y={900} size={46} fill={T.teal}>a little fuel</Txt>
  </Board>
);
const ColosseumFill = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Colosseum water={lin(f, 10, 100)} from={[960, 660, 1.3]} to={[960, 680, 1.5]} />
      <Tag t="80 AD" sub="the Colosseum" />
    </>
  );
};

/* ---------- shots: [start second, node] ---------- */

const NIGHT: [number, number, number][] = [[960, 980, 1.05]];
const VILLAGE: [number, number, number][] = [[420, 960, 0.6], [1060, 1000, 0.8], [1620, 950, 0.55]];
const FAMILY = [
  { who: "edoMan" as const },
  { who: "edoWoman" as const },
  { who: "edoChild" as const, side: "left" as const },
  { who: "edoGran" as const, side: "right" as const },
];

export const CUTS: [number, React.ReactNode][] = [
  // HOOK
  [0, <><Valley houses={NIGHT} from={[960, 600, 1]} to={[960, 640, 1.15]} /><Tag t="Japan, January" sub="a mountain snowstorm" /></>],
  [4.6, <Valley houses={NIGHT} snow={200} from={[960, 330, 2.4]} to={[960, 300, 2.8]} />],
  [8.9, <><Interior view="night" lit={0.9} from={[960, 480, 1.05]} to={[700, 480, 1.25]} /><Point t="washi paper" x={520} y={320} tx={480} ty={500} delay={40} /></>],
  [13.9, <Poke />],
  [18.9, <Interior view="night" lit={0.9} from={[960, 660, 1.15]} to={[960, 640, 1.02]}><Kotatsu x={960} y={980} seats={FAMILY} /></Interior>],
  [21.9, <Interior view="night" lit={0.9} from={[960, 700, 1.9]} to={[960, 690, 2.1]}><Kotatsu x={960} y={980} seats={FAMILY} items={false} /><Soup x={850} y={722} s={0.9} /><Soup x={1080} y={722} s={0.9} /></Interior>],
  [26.1, <><Valley houses={NIGHT} from={[960, 640, 1.1]} to={[960, 620, 1]} /><Big t={"How did they survive winter\nin *paper houses?*"} size={110} /></>],
  // MYTH
  [31.1, <><Board><Snow n={80} r={4} /><WoodFrame x={960} y={900} shake={0} /><Folk x={500} y={920} s={1} who="edoMan" pose="shiver" /><Folk x={1420} y={920} s={1} who="edoWoman" pose="shiver" flip /></Board><Tag t="Badly designed for winter?" /></>],
  [35.7, <><Interior view="snow" open={0.5} mood="cold" from={[960, 600, 1.1]} to={[960, 620, 1.2]}><Wind x={1200} y={500} dx={-700} n={3} /><Folk x={560} y={1000} s={1.2} who="edoWoman" pose="shiver" /><Folk x={760} y={1000} s={1} who="edoChild" pose="shiver" /></Interior><Calendar /></>],
  [39.9, <><Interior view="snow" lit={0.3} mood="day" from={[960, 600, 1.15]} to={[1000, 600, 1.25]}><Folk x={900} y={1000} s={1.35} who="edoBuilder" pose="point" talk /></Interior><Stamp t="Missed the point" at={30} x={1340} y={300} size={110} /></>],
  [43.9, <><Board><Section y={860} s={0.95} /></Board><Point t="paper walls" x={1580} y={330} tx={1300} ty={500} delay={8} /><Point t="raised floor" x={360} y={640} tx={560} ty={760} delay={30} /></>],
  [47.4, <><Board><Section y={860} s={0.95} /></Board><Stamp t="On purpose" at={14} /></>],
  [50.6, <><Interior view="night" lit={0.2} mood="dark" glow={[[960, 800, 420, "#FFB25A", 0.6]]} from={[960, 700, 1.3]} to={[960, 700, 1.45]}><Kotatsu x={960} y={980} heat={0.9} /></Interior><Tag t="A low table + a blanket?" /></>],
  [55.5, <><Interior view="night" lit={0.6} glow={[[960, 820, 600, "#FFB25A", 0.7]]} from={[960, 700, 1.2]} to={[960, 700, 1.1]}><Kotatsu x={960} y={980} heat={1} seats={FAMILY} /></Interior><Big t={"One of the *smartest*\nheating inventions"} size={104} dim={0.35} /></>],
  // PART 1
  [58.9, <><Valley night={false} houses={NIGHT} from={[960, 560, 1]} to={[960, 600, 1.12]} /><Big t={"Part 1\n*Why paper?*"} size={120} /></>],
  [63.9, <Board><Txt x={960} y={170} size={72}>Japan's real enemy</Txt><g transform="translate(560 560)"><path d="M 0 -150 V 150 M -130 -75 L 130 75 M -130 75 L 130 -75" stroke="#8FB8E0" strokeWidth={26} strokeLinecap="round" /><Txt x={0} y={260} size={56}>Winter</Txt></g><g transform="translate(1360 560)"><circle r={130} fill="#FFD25A" {...out} /><Txt x={0} y={260} size={56}>Summer</Txt></g><Cross x={560} y={560} r={150} at={30} /><Ring x={1360} y={560} r={190} at={44} color={T.red} /></Board>],
  [68.2, <><Summer from={[960, 600, 1.1]} to={[960, 620, 1.2]}><SunGlare /><Folk x={820} y={1000} s={1.35} who="edoMan" pose="hold" expr="worry" item={<Fan />} /><Sweat x={830} y={520} /></Summer><Tag t="Hot and humid" /></>],
  [71.6, <><Castle day snow={0} from={[960, 600, 1.1]} to={[960, 580, 1.2]} /><Tag t="A sealed stone fortress?" /></>],
  [76.2, <><Room from={[960, 600, 1.1]} to={[960, 620, 1.2]} mood="warm"><Smoke x={700} y={900} h={700} n={9} size={60} o={0.35} color="#E8E8E8" drift={120} /><Smoke x={1300} y={900} h={700} n={9} size={60} o={0.35} color="#E8E8E8" drift={120} />{[300, 520, 1500, 1700].map((x, i) => <circle key={i} cx={x} cy={220 + i * 60} r={40 + i * 8} fill="#5E7A4A" opacity={0.55} />)}<Folk x={960} y={1000} s={1.3} who="edoMan" expr="worry" /><Sweat x={970} y={520} /></Room><Tag t="A mouldy sauna" /></>],
  [79.5, <QuakeStone />],
  [84.2, <QuakeBoth />],
  [87.6, <><Board><Section y={860} s={0.95} damp air /></Board><Point t="raised above damp ground" x={1460} y={980} tx={1260} ty={800} delay={10} /></>],
  [91.0, <><Shutting view="dusk" /><Tag t="Amado" sub="outer wooden storm shutters" /></>],
  [94.6, <><Interior view="snow" lit={0.3} mood="day" from={[960, 480, 1.2]} to={[700, 480, 1.4]} /><Point t="shoji: see-through washi" x={560} y={240} tx={480} ty={460} delay={10} /></>],
  [98.6, <><Interior wall="fusuma" view="snow" lit={0.3} mood="day" from={[400, 480, 1.4]} to={[480, 480, 1.5]} /><Point t="fusuma: thick, opaque" x={560} y={240} tx={300} ty={480} delay={10} /></>],
  [101.8, <Opening view="summer" a={0} b={1}><Wind x={-100} y={420} dx={900} n={3} color="#BFE8D8" /></Opening>],
  [105.0, <Split a={<Summer from={[960, 600, 1.15]} to={[960, 600, 1.2]}><Folk x={820} y={1000} s={1.35} who="edoWoman" pose="hold" expr="smile" item={<Fan />} /></Summer>} b={<Interior view="snow" open={1} mood="cold" from={[960, 600, 1.15]} to={[960, 600, 1.2]}><Wind x={1200} y={500} dx={-700} n={3} /><Folk x={900} y={1000} s={1.35} who="edoWoman" pose="shiver" /></Interior>} litB={44} />],
  [108.7, <><Interior view="snow" mood="cold" from={[960, 560, 1.2]} to={[1000, 560, 1.3]}><Folk x={700} y={1000} s={1.35} who="edoMan" pose="poke" expr="worry" /></Interior><Tag t="Seal up the cracks?" /></>],
  [112.0, <><Interior view="snow" mood="fire" from={[960, 640, 1.1]} to={[960, 640, 1.18]} glow={[[960, 760, 600, "#FF9A50", 0.6]]}><Fire x={960} y={940} s={1.5} /></Interior><Stamp t="It wasn't" at={38} /></>],
  [115.2, <Board><Txt x={960} y={170} size={72}>No insulation</Txt><Section y={980} s={0.85} heat={1} /></Board>],
  [118.4, <Tent />],
  [122.3, <Interior view="night" lit={0.6} mood="fire" from={[960, 600, 1.05]} to={[960, 600, 1.12]}><Fire x={960} y={940} s={0.9} level={0.7} /><LeakArrows /></Interior>],
  [126.2, <><Kyoto from={[960, 560, 1.05]} to={[1100, 560, 1.18]}><Folk x={700} y={980} s={1.1} who="edoTown" pose="walk" /></Kyoto><Tag t="Imagine: Kyoto, 1700s" sub="the Edo period" /></>],
  [131.1, <Interior view="snow" mood="cold" lit={0.2} from={[900, 520, 1.6]} to={[920, 520, 1.75]}><Folk x={820} y={1080} s={1.9} who="edoWoman" pose="shiver" /><Breath x={900} y={500} /></Interior>],
  [135.4, <><Farmhouse mood="cold" glow={[[960, 760, 300, "#FFB25A", 0.25]]} from={[960, 700, 1.15]} to={[960, 700, 1.25]}><Irori x={960} y={900} level={0.3} pot={false} /><Woodpile x={1500} y={1000} n={2} s={0.8} /><Folk x={560} y={1020} s={1.2} who="edoMan" pose="shrug" expr="worry" /></Farmhouse><Tag t="Not enough firewood" /></>],
  [139.0, <><Valley houses={NIGHT} from={[960, 640, 1.2]} to={[960, 640, 1.1]} /><Big t={"What would *you* do?"} size={130} /></>],
  [142.4, <AirVsPeople />],
  [146.0, <Three />],
  // DISCOVERY 1
  [149.0, <><Interior view="snow" lit={0.5} from={[960, 560, 1.05]} to={[960, 560, 1.12]} /><Big t={"Discovery 1\n*Layers*"} size={120} /></>],
  [152.0, <><Interior view="snow" lit={0.5} from={[960, 560, 1.25]} to={[960, 560, 1.35]}><Folk x={960} y={1000} s={1.4} who="edoMan" expr="smile" /></Interior><Tag t="Built in layers" /></>],
  [155.0, <><Interior view="snow" lit={0.5} from={[960, 520, 1.3]} to={[960, 500, 1.45]}><Folk x={960} y={1000} s={1.5} who="edoTanzen" expr="smile" /></Interior><Point t="tanzen / dotera" x={1460} y={360} tx={1080} ty={520} delay={12} /></>],
  [159.8, <Coat />],
  [164.8, <><Room from={[960, 600, 1.1]} to={[960, 600, 1.18]} mood="cold"><BedSide x={960} y={920} who="edoMan" expr="cold" /><Wind x={1700} y={520} dx={-700} n={3} /></Room><Tag t="A tall bed in the draughts" /></>],
  [169.0, <><Interior view="night" lit={0.6} from={[960, 760, 1.4]} to={[960, 760, 1.55]}><Futon x={900} y={990} who="edoGran" /></Interior><Tag t="Futon on tatami" /></>],
  [174.0, <TatamiCut />],
  [178.3, <FloorBlock />],
  [183.0, <><Interior view="snow" lit={0.5} mood="day" from={[960, 760, 1.4]} to={[960, 740, 1.3]}><Futon x={900} y={990} who="edoGran" expr="worry" /></Interior><Tag t="Eat. Work. Talk." /></>],
  // DISCOVERY 2
  [188.0, <><Farmhouse smoke={0.6} from={[960, 640, 1.05]} to={[960, 640, 1.12]}><Irori x={960} y={900} /></Farmhouse><Big t={"Discovery 2\n*The irori*"} size={120} /></>],
  [192.4, <><Farmhouse mood="day" glow={[]} from={[960, 760, 1.4]} to={[960, 760, 1.5]}><Irori x={960} y={900} level={0} pot={false} hook={false} /><Folk x={640} y={1000} s={1.15} who="edoBuilder" pose="kneel" /></Farmhouse><Tag t="A square pit in the floor" /></>],
  [196.8, <PitCut />],
  [201.6, <Farmhouse smoke={0.6} from={[960, 700, 1.6]} to={[960, 680, 1.8]}><Irori x={960} y={900} /></Farmhouse>],
  [205.9, <Farmhouse smoke={1} from={[960, 700, 1.25]} to={[960, 300, 1.45]}><Irori x={960} y={900} /></Farmhouse>],
  [209.0, <><Farmhouse smoke={1} bugs from={[960, 260, 1.8]} to={[960, 240, 2]}><Irori x={960} y={900} /></Farmhouse><Tag t="Dries the thatch" sub="and keeps insects out" /></>],
  [212.8, <Farmhouse smoke={0.5} from={[960, 700, 1.05]} to={[960, 720, 1.15]}><Irori x={960} y={900} /><Folk x={500} y={1020} s={1.1} who="edoMan" pose="kneel" talk /><Folk x={1420} y={1020} s={1.1} who="edoWoman" pose="kneel" flip /><Folk x={720} y={1060} s={0.9} who="edoChild" pose="kneel" /><Folk x={1220} y={1060} s={0.95} who="edoGran" pose="kneel" flip /></Farmhouse>],
  [217.4, <><Kyoto night from={[960, 560, 1.1]} to={[960, 560, 1.2]} /><Tag t="In towns, open fires" sub="were too dangerous" /></>],
  [222.2, <><Interior view="night" lit={0.6} from={[960, 820, 1.7]} to={[960, 800, 1.9]}><Hibachi x={960} y={1000} s={1.2} /></Interior><Tag t="Hibachi" sub="a pot of ash and charcoal" /></>],
  [226.7, <Interior view="night" lit={0.6} from={[960, 740, 1.4]} to={[960, 740, 1.5]}><Hibachi x={1100} y={1010} s={0.9} /><Folk x={820} y={1010} s={1.2} who="edoWoman" pose="kneel" expr="smile" /></Interior>],
  [230.1, <><Interior view="night" lit={0.6} from={[960, 600, 1.4]} to={[960, 600, 1.5]}><Folk x={820} y={1040} s={1.4} who="edoTanzen" expr="smile" /><Kairo x={1180} y={620} s={1.1} /></Interior><Point t="pocket charcoal warmer" x={1420} y={300} tx={1200} ty={460} delay={14} /></>],
  [234.6, <Farmhouse smoke={0.4} from={[960, 700, 1.1]} to={[960, 700, 1.15]}><Irori x={700} y={900} /><Slide from={0} to={600}><Folk x={900} y={1020} s={1.2} who="edoMan" pose="walk" expr="worry" /></Slide></Farmhouse>],
  [237.7, <Farmhouse smoke={0.4} mood="cold" glow={[[400, 760, 300, "#FFB25A", 0.3]]} from={[1300, 640, 1.4]} to={[1320, 640, 1.5]}><Irori x={400} y={900} /><Folk x={1300} y={1020} s={1.4} who="edoMan" pose="shiver" flip /><Wind x={1750} y={560} dx={-500} n={3} /></Farmhouse>],
  // DISCOVERY 3
  [240.7, <><Interior view="night" lit={0.3} mood="dark" from={[960, 560, 1.05]} to={[960, 560, 1.12]} /><Big t={"Discovery 3"} size={140} /></>],
  [243.7, <><Interior view="night" lit={0.6} glow={[[960, 820, 640, "#FFB25A", 0.7]]} from={[960, 700, 1.35]} to={[960, 700, 1.2]}><Kotatsu x={960} y={980} heat={1} seats={FAMILY} /></Interior><Tag t="Kotatsu" /></>],
  [246.9, <><Farmhouse from={[960, 700, 1.2]} to={[960, 700, 1.3]}><Irori x={1240} y={900} /><Folk x={700} y={1020} s={1.25} who="edoMan" pose="up" expr="shock" /></Farmhouse><Tag t="Around the 14th century" /></>],
  [250.4, <><Interior view="night" lit={0.5} from={[960, 560, 1.05]} to={[960, 480, 1.15]}><Hibachi x={960} y={1000} s={1} /><RisingHeat x={960} y={780} top={160} /></Interior><Tag t="Heat floats up... and away" /></>],
  [255.3, <><Interior view="night" lit={0.5} from={[960, 700, 1.3]} to={[960, 700, 1.4]}><Hibachi x={960} y={1000} s={1} /></Interior><Big t={"Why not trap it\nunder a *blanket?*"} size={110} /></>],
  [258.9, <Build a={0} b={1} label="1. A frame over the charcoal" />],
  [262.4, <Build a={1} b={2.5} label="2. A heavy padded quilt" />],
  [266.6, <Build a={2.5} b={3} label="3. A tabletop on top" />],
  [269.8, <Interior view="night" lit={0.6} from={[960, 760, 1.5]} to={[960, 760, 1.6]}><Kotatsu x={960} y={980} seats={[{ who: "edoChild", expr: "smile" }]} /></Interior>],
  [273.0, <><Interior view="night" lit={0.6} glow={[[960, 860, 500, "#FFB25A", 0.6]]} from={[960, 760, 1.6]} to={[960, 780, 1.75]}><Kotatsu x={960} y={980} heat={1} seats={[{ who: "edoChild", expr: "smile" }]} /></Interior><Tag t="Sealed around the waist" /></>],
  [277.0, <><Board><Txt x={960} y={170} size={72}>Inside the quilt</Txt><rect x={300} y={900} width={1320} height={24} fill={J.tatami} {...out} /><Kotatsu x={960} y={900} s={1.3} cut={1} heat={1} /></Board><Point t="glowing charcoal" x={1500} y={420} tx={1050} ty={790} delay={14} /></>],
  [281.0, <><Board from={[960, 760, 1.6]} to={[960, 780, 1.8]}><rect x={300} y={900} width={1320} height={24} fill={J.tatami} {...out} /><Kotatsu x={960} y={900} s={1.3} cut={1} heat={1} /></Board><Tag t="A tiny, warm cave" /></>],
  [284.0, <Interior view="snow" open={0.35} mood="cold" glow={[[960, 860, 420, "#FFB25A", 0.6]]} from={[960, 600, 1.02]} to={[960, 600, 1.08]}><Kotatsu x={960} y={990} heat={1} seats={FAMILY} /><Wind x={1100} y={420} dx={-400} n={2} /></Interior>],
  [287.6, <><Interior view="night" mood="dark" glow={[[960, 860, 420, "#FFB25A", 0.5]]} from={[960, 700, 1.3]} to={[960, 700, 1.45]}><Kotatsu x={960} y={980} heat={1} /></Interior><Stamp t="One real danger" at={10} /></>],
  [290.6, <><Room from={[960, 600, 1.1]} to={[960, 620, 1.2]}><Brazier x={960} y={950} fumes /></Room><Tag t="Like Europe's braziers" /></>],
  [294.0, <Risks />],
  [298.6, <><Interior view="night" mood="dark" amado={1} glow={[[960, 860, 420, "#FFB25A", 0.5]]} from={[960, 640, 1.15]} to={[960, 640, 1.25]}><Kotatsu x={960} y={980} heat={1} seats={[{ who: "edoMan", expr: "sleep" }, { who: "edoWoman", expr: "sleep" }]} /><Smoke x={960} y={760} h={500} n={9} size={60} o={0.4} color="#A8B08A" drift={200} /></Interior><Tag t="Invisible, no smell" /></>],
  [302.3, <><Interior view="night" mood="dark" glow={[[1200, 900, 360, "#FF7A3A", 0.7]]} from={[1100, 760, 1.5]} to={[1100, 760, 1.65]}><Kotatsu x={960} y={980} heat={1} seats={[{ who: "edoMan", expr: "sleep" }]} legs /><Smoke x={1260} y={900} h={400} n={7} size={40} o={0.5} color="#6E6660" /></Interior><Tag t="A kicked quilt + hot coals" /></>],
  [305.3, <><Valley houses={NIGHT} snow={60} from={[960, 640, 1.2]} to={[960, 640, 1.1]}><Minka x={960} y={980} s={1.05} fire={1} lit={1} /></Valley><Tag t="Gone in minutes" /></>],
  [308.6, <Interior view="night" mood="dark" amado={1} lit={0.2} glow={[[960, 860, 360, "#FFB25A", 0.4]]} from={[960, 560, 1.05]} to={[960, 560, 1.12]}><Kotatsu x={960} y={990} heat={0.7} /><Smoke x={960} y={760} h={600} n={10} size={70} o={0.35} color="#A8B08A" drift={300} /></Interior>],
  [312.0, <><Interior view="night" mood="dark" amado={1} lit={0.2} from={[960, 820, 1.4]} to={[960, 820, 1.5]}><Futon x={700} y={1000} s={0.85} who="edoMan" /><Futon x={1300} y={1000} s={0.85} who="edoWoman" quilt="#8A3A3A" /><Smoke x={960} y={900} h={500} n={10} size={60} o={0.35} color="#A8B08A" drift={300} /></Interior><Stamp t="Silent" at={20} y={300} /></>],
  // PROOF
  [316.0, <Print title="Winter evening" from={[960, 540, 1.15]} to={[960, 540, 1]}><PrintRoom><Kotatsu x={960} y={930} s={0.9} seats={FAMILY} /></PrintRoom></Print>],
  [320.5, <><Print title="Winter evening" from={[960, 700, 1.6]} to={[980, 700, 1.75]}><PrintRoom><Kotatsu x={960} y={930} s={0.9} seats={FAMILY} /></PrintRoom></Print><Tag t="Edo-period woodblock prints" sub="(our redrawing)" /></>],
  [325.2, <Print title="Snowy night" from={[960, 600, 1.1]} to={[960, 620, 1.2]}><PrintRoom><Kotatsu x={820} y={930} s={0.85} quilt="#33476E" seats={[{ who: "edoWoman" }, { who: "edoChild" }, { who: "edoGran", side: "left" }]} /></PrintRoom></Print>],
  [329.3, <Interior view="night" lit={0.6} from={[960, 700, 1.6]} to={[960, 700, 1.75]}><Kotatsu x={960} y={1000} seats={[{ who: "edoGran", expr: "sleep" }, { who: "edoChild", expr: "smile" }]} /></Interior>],
  [334.3, <><Valley night={false} houses={VILLAGE} from={[960, 640, 1.05]} to={[960, 640, 1.12]} /><Tag t="Shirakawa-go" sub="farmhouses still standing" /></>],
  [338.9, <><Farmhouse smoke={0.4} from={[960, 400, 1.3]} to={[960, 700, 1.15]}><Irori x={960} y={900} /></Farmhouse><Point t="smoke-blackened beams" x={1400} y={160} tx={1180} ty={250} delay={10} /></>],
  [343.6, <><Interior view="snow" lit={0.3} mood="day" from={[960, 480, 1.1]} to={[960, 480, 1.2]} /><Big t={"One more\n*hidden trick*"} size={120} /></>],
  [346.8, <PaperVs />],
  [350.2, <><Fibres /><Tag t="Long mulberry bark fibres" /></>],
  [353.6, <><Interior view="snow" lit={0.5} mood="day" from={[960, 560, 1.05]} to={[960, 560, 1.12]}><Sunbeams /><BlockedWind x={640} y={360} /></Interior><Tag t="Light in, wind out" /></>],
  [358.5, <><Interior view="snow" lit={0.6} mood="day" from={[960, 700, 1.3]} to={[960, 700, 1.4]}><Sunbeams /><Folk x={900} y={1010} s={1.1} who="edoGran" pose="kneel" expr="smile" /></Interior><Tag t="A mild greenhouse" sub="on sunny afternoons" /></>],
  [362.2, <Shutting view="dusk" />],
  // PAYOFF
  [365.8, <><Modern from={[960, 560, 1.05]} to={[960, 560, 1.12]}><Folk x={900} y={1000} s={1.3} who="jMan" /></Modern><Tag t="Japan today" /></>],
  [369.8, <><Modern ac={false} from={[960, 700, 1.25]} to={[960, 700, 1.35]}><Kotatsu x={960} y={990} quilt="#5B6E8E" seats={[{ who: "jMan" }, { who: "jWoman" }]} /></Modern><Tag t="Electric kotatsu" /></>],
  [374.8, <HeatBoxes />],
  [378.2, <><Modern ac={false} from={[960, 780, 1.6]} to={[960, 790, 1.75]}><Kotatsu x={960} y={990} quilt="#5B6E8E" seats={[{ who: "jMan", expr: "sleep" }]} /></Modern><Tag t="Hard to go back" /></>],
  [381.4, <><Valley houses={NIGHT} from={[960, 640, 1.1]} to={[960, 620, 1.18]} /><Big t={"So how did they survive?"} size={120} /></>],
  [385.3, <Recap n={2} />],
  [389.8, <Recap n={4} />],
  [394.0, <Recap n={5} />],
  [397.4, <><Interior view="night" lit={0.6} glow={[[960, 820, 620, "#FFB25A", 0.6]]} from={[960, 680, 1.1]} to={[960, 680, 1.2]}><Kotatsu x={960} y={980} heat={1} seats={FAMILY} /></Interior><Big t={"They heated the *person*,\nnot the room."} size={110} dim={0.4} /></>],
  // BRIDGE
  [400.4, <Valley houses={NIGHT} from={[960, 640, 1.3]} to={[960, 560, 1]} />],
  [403.6, <><Colosseum from={[960, 600, 1]} to={[960, 640, 1.1]} /><Tag t="Rome" sub="the largest stone arena" /></>],
  [406.6, <ColosseumFill />],
  [411.0, <Colosseum water={1} ships={1} from={[960, 740, 1.6]} to={[960, 740, 1.75]} />],
  [414.6, <><Colosseum water={1} ships={1} from={[960, 680, 1.2]} to={[960, 660, 1.1]} /><Big t={"How did they flood\nthe *Colosseum?*"} size={120} /></>],
];

/** Ambience beds: [from s, to s, sound, volume]. */
const AMB: [number, number, "wind" | "fire", number][] = [
  [0, 18.9, "wind", 0.2],
  [18.9, 31.1, "fire", 0.1],
  [35.7, 39.9, "wind", 0.15],
  [106, 115, "wind", 0.13],
  [131.1, 142.4, "wind", 0.15],
  [188, 217.4, "fire", 0.14],
  [237.7, 240.7, "wind", 0.15],
  [243.7, 290, "fire", 0.08],
  [302, 309, "fire", 0.16],
  [334.3, 339, "wind", 0.12],
  [397.4, 403.6, "wind", 0.12],
];

export const PaperEpisode: React.FC = () => (
  <AbsoluteFill style={{ background: T.ink }}>
    {CUTS.map(([s, node], i) => {
      const from = Math.round(s * FPS);
      const end = i + 1 < CUTS.length ? Math.round(CUTS[i + 1][0] * FPS) : PAPER_DURATION;
      return (
        <Sequence key={i} name={`Shot ${i + 1}`} from={from} durationInFrames={end - from}>
          {node}
          {i > 0 && i % 2 === 0 ? <Sfx name="whoosh" volume={0.1} /> : null}
        </Sequence>
      );
    })}
    {AMB.map(([a, b, n, v]) => (
      <Sequence key={`${n}${a}`} from={Math.round(a * FPS)} durationInFrames={Math.round((b - a) * FPS)} layout="none">
        <Sfx name={n} volume={v} loop />
      </Sequence>
    ))}
    <Audio src={staticFile("tt04/voiceover.mp3")} />
    <Captions cues={CUES} />
  </AbsoluteFill>
);

export const PAPER_CUT_STARTS = CUTS.map(([s]) => s);
