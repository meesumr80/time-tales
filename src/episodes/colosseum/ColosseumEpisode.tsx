import React from "react";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Sfx } from "../../components/sfx";
import { ease } from "../../lib/anim";
import { Big, Captions, Count, out, Stage, Stamp, T, Tag } from "../../timetales/kit";
import { Folk } from "../../timetales/Folk";
import { Board, Split, Txt } from "../castles/sets";
import { CUES } from "./captions";
import { Amphi, Aqueduct, Basin, Box, Clock, Facade, Gravity, Heads, Hypogeum, Jars, Lake, Map, Meter, Mortar, Pitch, R, Scroll, Ship, Sluice, Splash, Stands, Swimmer, Timeline, Venice, Waves, Workshop } from "./sets";

const FPS = 30;
export const COLOSSEUM_DURATION = Math.round(538.2 * FPS);

/* ---------- helpers ---------- */

const Cross: React.FC<{ x: number; y: number; r?: number; at: number }> = ({ x, y, r = 130, at }) => {
  const f = useCurrentFrame();
  const k = ease(f, at, 8);
  return <path d={`M ${x - r} ${y - r} l ${2 * r * k} ${2 * r * k} M ${x + r} ${y - r} l ${-2 * r * k} ${2 * r * k}`} stroke={T.red} strokeWidth={30} strokeLinecap="round" opacity={k} />;
};
const Check: React.FC<{ x: number; y: number; at: number }> = ({ x, y, at }) => {
  const f = useCurrentFrame();
  return <path d={`M ${x - 40} ${y} l 30 36 l 62 -80`} stroke={T.teal} strokeWidth={24} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={200} strokeDashoffset={200 * (1 - ease(f, at, 12))} opacity={ease(f, at, 2)} />;
};
const Q: React.FC<{ x: number; y: number; at?: number; size?: number }> = ({ x, y, at = 6, size = 90 }) => {
  const f = useCurrentFrame();
  return <g opacity={ease(f, at, 10)}><Txt x={x} y={y + Math.sin(f / 8) * 6} size={size} fill={T.red}>?</Txt></g>;
};

/** Arena water level animating from a to b. */
const Flood: React.FC<{ a: number; b: number; ships?: number; dusk?: boolean; from?: [number, number, number]; to?: [number, number, number]; children?: React.ReactNode }> = ({ a, b, ships = 0, dusk, from, to, children }) => {
  const f = useCurrentFrame();
  const lv = interpolate(f, [0, 110], [a, b], { extrapolateRight: "clamp" });
  return (
    <Amphi floor="basin" level={lv} ships={ships} dusk={dusk} from={from} to={to}>
      {children}
    </Amphi>
  );
};
const Fill: React.FC<{ a: number; b: number; inflow?: number; outflow?: number; seal?: number; q?: boolean; maze?: number; boats?: number }> = ({ a, b, ...p }) => {
  const f = useCurrentFrame();
  return <Basin level={interpolate(f, [0, 110], [a, b], { extrapolateRight: "clamp" })} {...p} />;
};
const SluiceOpen: React.FC<{ a: number; b: number; from?: [number, number, number]; to?: [number, number, number] }> = ({ a, b, from, to }) => {
  const f = useCurrentFrame();
  return <Sluice open={a + (b - a) * ease(f, 8, 50)} from={from} to={to} />;
};
const LiftUp: React.FC<{ water?: number; from?: [number, number, number]; to?: [number, number, number]; children?: React.ReactNode }> = ({ water, from, to, children }) => {
  const f = useCurrentFrame();
  return <Hypogeum up={ease(f, 10, 70)} water={water} from={from} to={to}>{children}</Hypogeum>;
};
const Sinking: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Stage mood="day" from={[960, 600, 1]} to={[960, 620, 1.1]}>
      <rect width={1920} height={1080} fill={R.water} />
      <Waves x={0} y={0} w={1920} h={1080} n={40} />
      <Ship x={700} y={600} s={1.3} sink={ease(f, 20, 80)} />
      <Ship x={1320} y={680} s={1.2} flip sail="#C8553D" />
      <Splash x={900} y={640} at={18} s={2} />
    </Stage>
  );
};
const FlatBoats: React.FC = () => (
  <Stage mood="day" from={[960, 560, 1.1]} to={[960, 560, 1.2]}>
    <rect width={1920} height={1080} fill={R.waterL} />
    <rect y={760} width={1920} height={320} fill={R.sand} opacity={0.6} />
    <Waves x={0} y={0} w={1920} h={760} n={30} />
    <Ship x={640} y={600} s={1.2} flat row={false} />
    <Ship x={1300} y={640} s={1.2} flat row={false} flip />
  </Stage>
);
const Bath: React.FC = () => (
  <Stage mood="warm" from={[960, 560, 1.05]} to={[960, 560, 1.15]} glow={[[960, 200, 700, "#FFE2A8", 0.5]]}>
    <rect width={1920} height={1080} fill="#E9D7B6" />
    {[240, 640, 1280, 1680].map((x) => <rect key={x} x={x - 40} y={140} width={80} height={600} fill="#F1E8D4" {...out} />)}
    <path d="M 120 140 H 1800" stroke={T.ink} strokeWidth={10} />
    <rect x={160} y={740} width={1600} height={340} fill="#C98A6E" {...out} />
    <rect x={220} y={780} width={1480} height={260} fill={R.waterL} {...out} />
    <Waves x={240} y={790} w={1440} h={240} n={14} />
    <Folk x={700} y={1040} s={0.9} who="roman" pose="wave" expr="smile" />
    <Folk x={1200} y={1040} s={0.9} who="poet" pose="stand" expr="smile" flip />
  </Stage>
);
const Cistern: React.FC = () => (
  <Stage mood="dark" from={[960, 560, 1.05]} to={[960, 540, 1.15]} glow={[[960, 120, 500, "#FFE2A8", 0.5]]}>
    <rect width={1920} height={1080} fill="#6A5A4A" />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${100 + i * 450} 900 V 400 A 225 225 0 0 1 ${550 + i * 450} 400 V 900`} fill="none" stroke="#8E7A62" strokeWidth={50} />)}
    <rect y={760} width={1920} height={320} fill={R.water} opacity={0.85} />
    <Waves x={0} y={770} w={1920} h={300} n={16} />
  </Stage>
);
const Three: React.FC<{ n: number; stamp?: boolean }> = ({ n, stamp }) => {
  const f = useCurrentFrame();
  const cards = ["1  Bring water in", "2  Keep it in", "3  Drain it"];
  const at = n === 2 ? [80, 114] : [0, 0, 4];
  return (
    <>
      <Board title="One plausible reconstruction">
        {cards.slice(0, n).map((c, i) => {
          const k = ease(f, at[i] ?? 0, 14);
          return (
            <g key={c} opacity={k} transform={`translate(${200 + i * 520} ${560 - (1 - k) * 60})`}>
              <rect x={0} y={-160} width={480} height={320} rx={30} fill={i === 2 ? T.gold : T.paper} {...out} />
              <Txt x={240} y={20} size={52}>{c}</Txt>
            </g>
          );
        })}
      </Board>
      {stamp ? <Stamp t="Plausible" at={42} y={860} size={120} color={T.teal} /> : null}
    </>
  );
};
const List: React.FC<{ title: string; items: string[]; n: number; mark?: "check" | "q"; fresh?: number }> = ({ title, items, n, mark = "check", fresh = 1 }) => {
  const f = useCurrentFrame();
  return (
    <Board title={title}>
      {items.slice(0, n).map((t, i) => {
        const k = i >= n - fresh ? ease(f, 6 + (i - (n - fresh)) * 10, 14) : 1;
        return (
          <g key={t} opacity={k} transform={`translate(${(1 - k) * 60} 0)`}>
            <rect x={460} y={250 + i * 160} width={1000} height={120} rx={60} fill={T.paper} {...out} />
            <Txt x={1000} y={330 + i * 160} size={54}>{t}</Txt>
            {mark === "check" ? <Check x={560} y={316 + i * 160} at={i >= n - fresh ? 14 + (i - (n - fresh)) * 10 : 0} /> : <Txt x={560} y={336 + i * 160} size={72} fill={T.red}>?</Txt>}
          </g>
        );
      })}
    </Board>
  );
};
const Sources: React.FC<{ names?: string[]; line?: string; title?: string }> = ({ names = ["Martial", "Cassius Dio", "Suetonius"], line, title }) => (
  <Board title={title}>
    {names.map((n, i) => (
      <Scroll key={n} x={360 + i * 600} y={600} name={n} s={0.82} line={i === 0 ? line : undefined} />
    ))}
  </Board>
);
const Enemy: React.FC<{ three?: boolean }> = ({ three }) => {
  const f = useCurrentFrame();
  return (
    <Board title="The real enemy">
      {three ? (
        ["Pressure", "Leakage", "Time"].map((t, i) => (
          <g key={t} opacity={ease(f, 4 + i * 22, 10)}>
            <rect x={210 + i * 540} y={440} width={420} height={220} rx={40} fill={i === 2 ? T.gold : T.paper} {...out} />
            <Txt x={420 + i * 540} y={575} size={70}>{t}</Txt>
          </g>
        ))
      ) : (
        <g>
          <Txt x={960} y={560} size={90}>Water supply</Txt>
          <Cross x={960} y={530} r={260} at={30} />
        </g>
      )}
    </Board>
  );
};
const Dims = () => (
  <Board title="The arena">
    <ellipse cx={960} cy={600} rx={640} ry={330} fill={R.sand} {...out} />
    <path d="M 320 980 H 1600 M 320 960 V 1000 M 1600 960 V 1000" stroke={T.ink} strokeWidth={8} />
    <Txt x={960} y={1010} size={52}>~83 m</Txt>
    <path d="M 1680 270 V 930 M 1660 270 H 1700 M 1660 930 H 1700" stroke={T.ink} strokeWidth={8} />
    <Txt x={1790} y={620} size={52}>~48 m</Txt>
  </Board>
);
const Sceptic = () => (
  <Board>
    <ellipse cx={1180} cy={640} rx={520} ry={260} fill="#5A3426" {...out} />
    {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={700 + i * 120} y={400} width={20} height={480} fill={R.brick} />)}
    {[0, 1, 2].map((i) => <rect key={`h${i}`} x={680} y={500 + i * 120} width={1000} height={18} fill={R.brick} />)}
    <Folk x={360} y={980} s={1.3} who="historian" pose="point" expr="flat" talk />
    <g transform="translate(560 220)">
      <rect x={-20} y={-90} width={720} height={150} rx={40} fill={T.cream} {...out} />
      <Txt x={340} y={10} size={50}>"They never flooded it!"</Txt>
    </g>
  </Board>
);
const NoWreck = () => (
  <Board title="No sunken ship remains">
    <Basin level={0} />
    <Q x={960} y={740} size={110} />
  </Board>
);
const Battle = () => (
  <Board title="What did the writers mean?">
    <Heads list={["historian", "scholar", "scholarW"]} x={960} y={430} gap={330} s={1.1} expr="worry" />
    <Scroll x={500} y={800} name="Sea battle?" s={0.6} />
    <Scroll x={1420} y={800} name="Water show?" s={0.6} />
  </Board>
);
const Recipe = () => (
  <Board title="Opus signinum">
    <Mortar />
  </Board>
);
const Manual = () => (
  <Board>
    <Scroll x={560} y={560} name="Spectacles" s={0.9} />
    <Check x={560} y={820} at={10} />
    <g transform="translate(1360 560)">
      <rect x={-230} y={-200} width={460} height={400} rx={20} fill="#D6E2EE" {...out} />
      <path d="M -150 -80 H 150 M -150 0 H 120 M -150 80 H 150" stroke="#6E8AA6" strokeWidth={10} />
      <Txt x={0} y={-130} size={44}>Engineering manual</Txt>
    </g>
    <Cross x={1360} y={560} r={190} at={84} />
  </Board>
);

/* ---------- shots ---------- */

const WATER = { floor: "water" as const };

export const CUTS: [number, React.ReactNode][] = [
  // HOOK
  [0, <><Facade from={[960, 600, 1.05]} to={[960, 560, 1.15]} /><Tag t="Rome, 80 AD" sub="the brand-new Colosseum" /></>],
  [4.0, <Stands from={[400, 700, 1.3]} to={[1300, 700, 1.3]} />],
  [8.1, <><Stands from={[980, 820, 1.6]} to={[980, 820, 1.75]} /><Tag t="Dust, sweat and lunch" /></>],
  [12.1, <><Amphi from={[960, 700, 1.4]} to={[960, 700, 1.6]} cheer={1}><Folk x={820} y={780} s={0.32} who="fighter" pose="point" /><Folk x={1100} y={790} s={0.32} who="fighter" pose="up" flip /></Amphi><Tag t="Gladiators, lions, sand..." /></>],
  [15.8, <Stands expr="shock" from={[980, 820, 1.5]} to={[980, 760, 1.3]} />],
  [19.0, <><Amphi {...WATER} from={[960, 720, 2.3]} to={[960, 720, 2.6]} /><Stamp t="The floor is gone" at={24} /></>],
  [22.3, <Amphi {...WATER} ships={1} cheer={1} from={[960, 740, 2.2]} to={[1000, 740, 2.4]} />],
  [25.5, <Stands floor="water" expr="shock" from={[960, 640, 1.1]} to={[960, 640, 1.2]} />],
  [28.6, <Stands floor="water" splash expr="shock" from={[1060, 760, 1.6]} to={[1060, 760, 1.8]} />],
  [31.9, <><Amphi {...WATER} ships={1} from={[960, 640, 1.1]} to={[960, 640, 1.2]} /><Big t={"How do you turn a stadium\ninto a *pool for warships?*"} size={104} /></>],
  [36.0, <><Flood a={1} b={0.1} from={[960, 700, 1.3]} to={[960, 700, 1.4]} /><Tag t="...and drain it again?" /></>],
  [40.9, <Battle />],
  [44.6, <><Lake from={[960, 700, 1.2]} to={[960, 700, 1.3]} /><Tag t="A real naval battle?" /></>],
  [47.6, <Split a={<Lake from={[960, 700, 1.4]} to={[960, 700, 1.5]} />} b={<Amphi floor="basin" level={0.45} from={[960, 720, 2]} to={[960, 720, 2.1]}><Ship x={960} y={760} s={0.4} flat row={false} /></Amphi>} litB={60} />],
  [52.2, <Board><Fill a={0.2} b={0.7} inflow={1} /></Board>],
  [55.4, <><Hypogeum water={0.35} from={[960, 600, 1.05]} to={[960, 600, 1.12]} /><Tag t="...without flooding the building?" /></>],
  [59.1, <Sources title="Ancient writers describe water shows" />],
  [63.4, <><Amphi floor="maze" ruin empty from={[960, 720, 1.4]} to={[960, 720, 1.9]} /><Tag t="The twist is underneath" /></>],
  [66.6, <Board title="The building changed"><Timeline stops={[["80 AD", "Colosseum opens"], ["Soon after", "Big change below"]]} /></Board>],
  [69.8, <><Amphi floor="basin" level={0.7} ships={1} from={[960, 680, 1.2]} to={[960, 680, 1.3]} /><Tag t="It may explain the water show" /></>],
  [73.0, <Board><Meter x={960} y={560} v={0.55} label="Evidence... and its limits" /></Board>],
  // WHY
  [76.0, <><Lake from={[960, 640, 1.05]} to={[960, 640, 1.12]} /><Big t={"Part 1\n*Why a sea battle?*"} size={120} /></>],
  [79.2, <><Lake from={[960, 700, 1.15]} to={[960, 700, 1.25]} /><Tag t="Naumachia" sub="a staged sea battle" /></>],
  [83.0, <Lake from={[760, 740, 2]} to={[820, 740, 2.2]} />],
  [86.9, <><Lake from={[960, 600, 1]} to={[960, 620, 1.1]} /><Tag t="Built in purpose-made basins" /></>],
  [90.8, <><Box from={[960, 620, 1.2]} to={[960, 600, 1.3]} /><Tag t="Emperor Titus" /></>],
  [93.9, <><Facade from={[960, 560, 1]} to={[960, 560, 1.1]} /><Tag t="The Flavian Amphitheatre" sub="the Colosseum, 80 AD" /></>],
  [97.0, <><Amphi cheer={1} from={[960, 640, 1.1]} to={[960, 640, 1.2]} /><Count to={100} label="days of games" y={420} /></>],
  [101.8, <><Stands who="poet" from={[980, 820, 1.9]} to={[980, 820, 2.05]} /><Tag t="The poet Martial" sub="an eyewitness" /></>],
  [105.5, <><Amphi cheer={1} from={[960, 720, 1.6]} to={[960, 720, 1.8]}><Folk x={900} y={780} s={0.3} who="fighter" pose="walk" /></Amphi><Tag t="One moment: dry ground" /></>],
  [109.9, <><Amphi {...WATER} ships={1} cheer={1} from={[960, 720, 1.6]} to={[960, 720, 1.8]} /><Tag t="The next: warships on water" /></>],
  [113.0, <><Amphi {...WATER} from={[960, 740, 2.2]} to={[960, 740, 2.4]}><Swimmer x={840} y={760} kind="horse" s={0.4} /><Swimmer x={1080} y={790} kind="bull" s={0.4} /></Amphi><Tag t="Horses and bulls swimming" /></>],
  // THE PROBLEM
  [116.4, <><Aqueduct from={[960, 540, 1.05]} to={[960, 520, 1.12]} /><Tag t="Finding enough water?" /></>],
  [119.5, <><Aqueduct city from={[1200, 540, 1.2]} to={[1300, 540, 1.3]} /><Stamp t="Rome had plenty" at={14} x={760} y={760} /></>],
  [123.0, <Board title="Where does the water go?"><Basin level={0.6} q /></Board>],
  [126.5, <Board><Meter x={960} y={560} v={0.35} label="Supported by evidence?" /></Board>],
  [129.5, <><Aqueduct city from={[960, 540, 1]} to={[960, 540, 1.08]} /><Tag t="Aqueducts: fresh water daily" /></>],
  [132.9, <><Aqueduct from={[760, 320, 2.1]} to={[880, 320, 2.2]}><Folk x={800} y={300} s={0.4} who="engineer" pose="point" /></Aqueduct><Tag t="Moving water was routine" /></>],
  [137.2, <Enemy />],
  [140.5, <Enemy three />],
  [143.6, <Dims />],
  [147.0, <><Board title="Almost a football pitch"><Pitch /></Board></>],
  [151.3, <><Board title="Just 1.5 m deep..."><Fill a={0} b={0.55} inflow={1} /></Board></>],
  [155.0, <Board title="Millions of litres"><Jars /></Board>],
  [158.5, <><Board title="Water seeps into stone"><Basin level={0.6} leak={1} /></Board></>],
  [161.5, <><Board title="Days to fill and drain?"><Clock x={960} y={600} r={220} spin={6} /></Board><Stamp t="100-day festival stalls" at={46} y={950} size={80} /></>],
  [165.3, <><Workshop from={[960, 640, 1.1]} to={[960, 620, 1.2]}><Folk x={1000} y={1000} s={1.2} who="engineer" pose="hold" expr="worry" /></Workshop><Tag t="You're the engineer" /></>],
  [168.8, <Split a={<Amphi {...WATER} ships={1} from={[960, 700, 1.5]} to={[960, 700, 1.6]} />} b={<Amphi from={[960, 700, 1.5]} to={[960, 700, 1.6]}><Folk x={960} y={790} s={0.3} who="fighter" pose="up" /></Amphi>} litB={66} />],
  [173.3, <><Workshop from={[960, 640, 1.2]} to={[960, 640, 1.3]}><Folk x={1000} y={1000} s={1.2} who="engineer" pose="shrug" expr="worry" /></Workshop><Stamp t="Not just a pool" at={20} x={1300} y={320} size={110} /></>],
  [176.5, <List title="You need..." items={["A temporary floor", "Water control", "A way to clear it"]} n={2} fresh={2} />],
  [179.8, <List title="You need..." items={["A temporary floor", "Water control", "A way to clear it"]} n={3} />],
  [183.6, <><Workshop from={[960, 640, 1.3]} to={[960, 640, 1.45]}><Folk x={1000} y={1000} s={1.2} who="engineer" pose="shiver" expr="worry" /></Workshop><Tag t="...and the emperor's deadline" /></>],
  [188.0, <><Workshop from={[960, 600, 1.05]} to={[960, 600, 1.12]}><Folk x={1000} y={1000} s={1.2} who="engineer" /></Workshop><Big t={"What would *you* do?"} size={130} /></>],
  [191.2, <Three n={2} />],
  [196.1, <Three n={3} stamp />],
  [199.6, <Manual />],
  // DISCOVERY 1
  [204.0, <><Aqueduct from={[960, 540, 1.05]} to={[960, 540, 1.12]} /><Big t={"Discovery 1\n*Getting the water there*"} size={110} /></>],
  [207.8, <><Aqueduct from={[600, 340, 1.9]} to={[1000, 340, 1.9]} /><Tag t="Powered by gravity" /></>],
  [211.8, <><Board><Map route={1} /></Board><Tag t="A proposed route" /></>],
  [215.7, <Board title="Downhill: no pump needed"><Gravity /></Board>],
  [220.2, <><Board title="Downhill: no pump needed"><Gravity /><Check x={1560} y={380} at={10} /></Board><Tag t="Physically possible" color={T.teal} right y={200} /></>],
  [223.9, <><Board><Map route={1} q /></Board><Stamp t="Not proven" at={20} x={700} y={320} size={110} /></>],
  [227.0, <><Facade ruin from={[960, 640, 1.2]} to={[960, 640, 1.3]}><Folk x={960} y={1040} s={0.9} who="historian" pose="shrug" /></Facade><Tag t="No surviving remains show it" /></>],
  [230.4, <><SluiceOpen a={0} b={0.6} from={[900, 640, 1.2]} to={[900, 640, 1.3]} /><Tag t="Channels and gates" /></>],
  [234.0, <SluiceOpen a={0.6} b={1} from={[1100, 640, 1.05]} to={[1200, 640, 1.15]} />],
  [238.0, <><Workshop from={[960, 640, 1.15]} to={[960, 640, 1.25]}><Folk x={1000} y={1000} s={1.2} who="engineer" pose="point" talk /></Workshop><Stamp t="A proposal" at={24} x={1340} y={320} size={110} /></>],
  [242.8, <><Facade ruin tourists from={[960, 760, 1.4]} to={[960, 760, 1.5]} /><Tag t="Not found intact" /></>],
  [246.1, <><Board><Fill a={0} b={0.85} inflow={1} /></Board><Tag t="Modern calculations" /></>],
  [249.8, <Board><Clock x={600} y={560} r={220} spin={3} /><Txt x={1260} y={560} size={150} fill={T.red}>2–7</Txt><Txt x={1260} y={680} size={70}>hours to fill</Txt></Board>],
  [253.3, <><Flood a={0} b={1} dusk from={[960, 680, 1.1]} to={[960, 680, 1.2]} /><Tag t="Overnight?" /></>],
  // DISCOVERY 2: THE SEAL
  [257.0, <><Workshop from={[960, 660, 1.4]} to={[960, 660, 1.5]}><Folk x={1000} y={1000} s={1.2} who="engineer" expr="smile" /></Workshop><Tag t="Neat on paper..." /></>],
  [261.4, <Board title="Sealed well enough?"><Basin level={0.7} q /></Board>],
  [266.0, <><Bath /><Tag t="Waterproof mortar in baths" /></>],
  [269.3, <><Cistern /><Tag t="...and cisterns" /></>],
  [272.9, <><Board><Basin level={0.6} seal={1} /></Board><Stamp t="Debated" at={18} y={300} size={120} /></>],
  [276.8, <Board><Meter x={960} y={560} v={0.3} label="Proof it was used here?" /></Board>],
  [281.3, <Board title="Soaking into the stone?"><Basin level={0.8} leak={1} /></Board>],
  [285.0, <Recipe />],
  [289.1, <Board title="Opus signinum" from={[1560, 560, 1.6]} to={[1560, 560, 1.75]}><Mortar /></Board>],
  [293.9, <><Board><Basin level={0.6} seal={1} /></Board><Tag t="It could help seal a surface" color={T.teal} /></>],
  [297.0, <><Board><Basin level={0.6} seal={1} /></Board><Stamp t="Not proven" at={14} y={300} size={120} /></>],
  [301.4, <Split a={<FlatBoats />} b={<Lake from={[960, 700, 1.2]} to={[960, 700, 1.3]} />} litA={0} />],
  [305.7, <><Board><Basin level={0.4} boats={1} /></Board><Tag t="Shallow-draft boats" /></>],
  [309.0, <><FlatBoats /><Tag t="Size and depth: not settled" /></>],
  [312.5, <Board title="Not full-size warships"><Ship x={960} y={700} s={1.6} /><Cross x={960} y={560} r={260} at={30} /></Board>],
  // DISCOVERY 3: THE EXIT
  [317.5, <><Amphi {...WATER} from={[960, 700, 1.2]} to={[960, 700, 1.3]} /><Big t={"Problem 3\n*The exit*"} size={120} /></>],
  [321.0, <Board title="Thousands of cubic metres"><Basin level={1} q /></Board>],
  [325.0, <><Board><Fill a={0.9} b={0.5} outflow={1} q /></Board><Tag t="Drain route: open question" /></>],
  [328.7, <><Flood a={1} b={0.9} dusk from={[960, 680, 1.1]} to={[960, 680, 1.2]} /><Tag t="When the show ended..." /></>],
  [332.6, <><Board><Map sewer={1} /></Board><Tag t="Rome's sewers" /></>],
  [336.5, <><Board from={[900, 760, 1.4]} to={[900, 760, 1.5]}><Map sewer={1} /></Board><Stamp t="Not proven" at={20} y={340} size={120} /></>],
  [341.0, <><Board><Fill a={0.8} b={0.4} outflow={1} q /></Board><Tag t="No plugs or pipes survive" /></>],
  [345.7, <><Flood a={0.9} b={0.05} from={[960, 700, 1.3]} to={[960, 700, 1.4]} /><Tag t="Clear the arena..." /></>],
  [350.4, <Board><Meter x={960} y={560} v={0.2} label="Speed and method" /><Q x={960} y={800} /></Board>],
  [353.6, <Board><Clock x={960} y={560} r={240} spin={2} /><Q x={1300} y={400} at={8} size={140} /></Board>],
  // THE HYPOGEUM
  [356.6, <><Amphi floor="maze" ruin empty from={[960, 640, 1.05]} to={[960, 640, 1.12]} /><Big t={"But one huge problem\n*remained*"} size={110} /></>],
  [360.0, <><Facade ruin tourists from={[960, 600, 1.05]} to={[960, 600, 1.12]} /><Tag t="The Colosseum today" /></>],
  [364.6, <Amphi floor="maze" ruin empty from={[960, 700, 1.3]} to={[960, 720, 1.6]} />],
  [368.0, <><Amphi floor="maze" ruin empty from={[960, 740, 2.2]} to={[960, 740, 2.5]} /><Tag t="Two storeys deep" /></>],
  [371.6, <><Hypogeum from={[960, 560, 1.05]} to={[960, 560, 1.12]} /><Tag t="The hypogeum" sub="the underground maze" /></>],
  [374.6, <LiftUp from={[960, 600, 1.3]} to={[960, 560, 1.4]} />],
  [378.0, <><LiftUp water={0.45} from={[960, 600, 1.1]} to={[960, 600, 1.15]} /><Stamp t="Can't flood this" at={20} /></>],
  [381.5, <Sceptic />],
  [385.6, <><Amphi floor="maze" ruin empty from={[960, 720, 1.6]} to={[960, 720, 1.75]} /><Stamp t="Impossible?" at={10} /></>],
  [388.8, <><Board title="The clue"><Folk x={700} y={960} s={1.2} who="historian" pose="hold" item={<rect x={-50} y={-30} width={100} height={60} fill="#EAD9AE" stroke={T.ink} strokeWidth={4} />} /><Txt x={1260} y={460} size={64}>Archaeology</Txt><Txt x={1260} y={560} size={64}>+ the timeline</Txt></Board></>],
  [392.9, <Board title="The timeline is firmer"><Timeline stops={[["80 AD", "Titus opens it"], ["81 AD", "Domitian rules"], ["mid-80s", "Hypogeum built"]]} n={2} /></Board>],
  [397.0, <Board title="The timeline is firmer"><Timeline stops={[["80 AD", "Titus opens it"], ["81 AD", "Domitian rules"], ["mid-80s", "Hypogeum built"]]} hi={2} /></Board>],
  [400.4, <Split a={<Amphi from={[960, 720, 1.5]} to={[960, 720, 1.6]} empty />} b={<Amphi floor="maze" from={[960, 720, 1.5]} to={[960, 720, 1.6]} empty />} />],
  [403.8, <><Board><Basin level={0.5} maze={0} /></Board><Tag t="No maze yet: a different space" /></>],
  [408.6, <><Board><Basin level={0} maze={1} /></Board><Tag t="Answers the objection" sub="but doesn't prove every detail" /></>],
  [413.6, <><Box who="emperor2" pose="point" from={[960, 620, 1.2]} to={[960, 600, 1.3]} /><Tag t="Emperor Domitian" sub="Titus's younger brother" /></>],
  [417.9, <><Hypogeum from={[960, 600, 1.1]} to={[960, 600, 1.2]} /><Tag t="Built mid-to-late 80s AD" /></>],
  [422.1, <><Amphi from={[960, 700, 1.3]} to={[960, 700, 1.4]} /><Tag t="Before: a simpler arena" /></>],
  [426.6, <><Amphi floor="basin" level={0.55} from={[960, 720, 1.5]} to={[960, 720, 1.6]}><Ship x={960} y={760} s={0.4} flat row={false} /></Amphi><Tag t="Adapted for water shows?" /></>],
  [429.9, <Board title="Basin and drains?"><Basin level={0.5} seal={0.6} q /></Board>],
  [433.6, <Board><Meter x={960} y={560} v={0.35} label="Reconstruction, not discovery" /></Board>],
  [437.8, <><LiftUp from={[960, 600, 1.15]} to={[960, 600, 1.25]} /><Tag t="Once the hypogeum was built..." /></>],
  [441.5, <><Amphi floor="maze" from={[960, 720, 1.5]} to={[960, 720, 1.6]} /><Stamp t="Much harder" at={12} /></>],
  [445.0, <><Sources title="No later naval battles described" /><Stamp t="Silence isn't proof" at={50} y={900} size={90} /></>],
  // THE DEBATE
  [450.0, <><Lake from={[960, 700, 1.1]} to={[960, 700, 1.2]} /><Big t={"Still *debated*"} size={130} /></>],
  [453.2, <><Sinking /><Tag t="Real crashes and sinkings?" /></>],
  [457.2, <><Amphi floor="basin" level={0.45} from={[960, 720, 1.6]} to={[960, 720, 1.75]}><Ship x={860} y={760} s={0.4} flat row={false} /><Ship x={1060} y={780} s={0.4} flat row={false} flip /></Amphi><Tag t="Or a choreographed show?" /></>],
  [462.1, <NoWreck />],
  [465.5, <Sources />],
  [468.6, <><Stands who="poet" expr="smile" from={[980, 820, 1.9]} to={[980, 820, 2.1]} /><Stamp t="Poetic licence?" at={20} x={1300} y={300} size={100} /></>],
  [472.4, <List title="What is solid" items={["Writers describe water shows", "The hypogeum came later", "Romans could move water"]} n={1} />],
  [475.6, <List title="What is solid" items={["Writers describe water shows", "The hypogeum came later", "Romans could move water"]} n={2} />],
  [478.9, <List title="What is solid" items={["Writers describe water shows", "The hypogeum came later", "Romans could move water"]} n={3} />],
  [482.1, <List title="Less certain" items={["The inlet", "The seal", "The depth", "The drains"]} n={4} mark="q" fresh={4} />],
  // ANSWER
  [486.8, <><Amphi {...WATER} ships={1} from={[960, 640, 1.1]} to={[960, 640, 1.2]} /><Big t={"So how did they flood\nthe *Colosseum?*"} size={110} /></>],
  [490.5, <Sources title="Described in the ancient record" />],
  [494.5, <Board title="Most plausible: before the maze"><Timeline stops={[["80 AD", "Water shows?"], ["81 AD", "Domitian"], ["mid-80s", "Hypogeum"]]} hi={0} /></Board>],
  [498.2, <Board title="Gravity in, gravity out?"><Fill a={0.3} b={0.7} inflow={1} outflow={0.5} /></Board>],
  [501.4, <><Board><Basin level={0.6} inflow={1} outflow={1} q /></Board><Stamp t="Still debated" at={14} y={300} size={110} /></>],
  [504.6, <Split a={<Amphi floor="basin" level={0.8} from={[960, 720, 1.5]} to={[960, 720, 1.6]} />} b={<Amphi floor="maze" from={[960, 720, 1.5]} to={[960, 720, 1.6]} />} litB={30} />],
  [508.0, <><Board><Basin level={0.5} q /></Board><Tag t="No surviving pipes and switches" /></>],
  [511.4, <Amphi {...WATER} ships={1} dusk cheer={1} from={[960, 680, 1.2]} to={[960, 660, 1.1]} />],
  [515.0, <Flood a={1} b={0} dusk from={[960, 700, 1.4]} to={[960, 700, 1.5]} />],
  [518.5, <><Hypogeum workers={false} from={[960, 600, 1.1]} to={[960, 600, 1.2]} /><Big t={"Plausible engineering.\nThe machinery: *still hidden.*"} size={96} dim={0.5} /></>],
  // BRIDGE
  [523.4, <Amphi {...WATER} ships={1} dusk from={[960, 640, 1]} to={[960, 640, 1.08]} />],
  [526.5, <><Venice from={[960, 560, 1.05]} to={[960, 560, 1.15]} /><Tag t="Venice" sub="a city on a lagoon" /></>],
  [531.1, <><Venice cut from={[960, 800, 1.5]} to={[960, 820, 1.65]} /><Tag t="Standing for 1,000+ years" /></>],
  [534.6, <><Venice from={[960, 560, 1.15]} to={[960, 560, 1]} /><Big t={"How did they build\n*Venice on water?*"} size={120} /></>],
];

/** Ambience beds: [from s, to s, sound, volume]. */
const AMB: [number, number, "river" | "water" | "wind", number][] = [
  [18, 40.9, "water", 0.12],
  [79.2, 90.8, "water", 0.12],
  [109.9, 116.4, "water", 0.12],
  [116.4, 137.2, "river", 0.1],
  [207.8, 238, "river", 0.12],
  [246.1, 257, "river", 0.08],
  [325, 349, "river", 0.1],
  [450, 462, "water", 0.12],
  [511.4, 523.4, "water", 0.1],
  [523.4, 538.2, "water", 0.08],
];

export const ColosseumEpisode: React.FC = () => (
  <AbsoluteFill style={{ background: T.ink }}>
    {CUTS.map(([s, node], i) => {
      const from = Math.round(s * FPS);
      const end = i + 1 < CUTS.length ? Math.round(CUTS[i + 1][0] * FPS) : COLOSSEUM_DURATION;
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
    <Audio src={staticFile("tt05/voiceover.mp3")} />
    <Captions cues={CUES} />
  </AbsoluteFill>
);

