import React from "react";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Sfx } from "../../components/sfx";
import { ease } from "../../lib/anim";
import { Big, Captions, out, Point, Stamp, T, Tag } from "../../timetales/kit";
import { Folk } from "../../timetales/Folk";
import { Board, Split, Txt } from "../castles/sets";
import { Timeline } from "../colosseum/sets";
import { Coin, Latrine, RomanStreet, Seat } from "../toilet/sets";
import { Outro, OUTRO_FRAMES } from "../../timetales/Outro";
import { CUES } from "./captions";
import { Barrel, Bedroom, Bend, Book, Castle, Chain, Cloaca, Close, Commons, Fortuna, Garderobe, Globe, GridPlan, Harington, HouseCut, IndusStreet, Insula, Lantern, NightStreet, Pot, Sewer, Shovel, SnowMap, Thames, Washroom, Yard } from "./sets";

const FPS = 30;
const CONTENT_END = Math.round(488.6 * FPS);
export const TOILETS_DURATION = CONTENT_END + OUTRO_FRAMES;

/* ---------- helpers ---------- */

const useLerp = (a: number, b: number, d = 60, at = 0) => {
  const f = useCurrentFrame();
  return interpolate(f, [at, at + d], [a, b], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
};
/** Animate one number from a to b and hand it to r. */
const Lerp: React.FC<{ a?: number; b?: number; d?: number; at?: number; r: (k: number) => React.ReactNode }> = ({ a = 0, b = 1, d = 60, at = 0, r }) => <>{r(useLerp(a, b, d, at))}</>;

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

const List: React.FC<{ title: string; items: string[]; n: number; fresh?: number; mark?: "check" | "none" }> = ({ title, items, n, fresh = 1, mark = "check" }) => {
  const f = useCurrentFrame();
  return (
    <Board title={title}>
      {items.slice(0, n).map((t, i) => {
        const at = i >= n - fresh ? 6 + (i - (n - fresh)) * 10 : 0;
        const k = i >= n - fresh ? ease(f, at, 14) : 1;
        return (
          <g key={t} opacity={k} transform={`translate(${(1 - k) * 60} 0)`}>
            <rect x={410} y={250 + i * 160} width={1100} height={120} rx={60} fill={T.paper} {...out} />
            <Txt x={1000} y={330 + i * 160} size={54}>{t}</Txt>
            {mark === "check" ? <Check x={510} y={316 + i * 160} at={at + 8} /> : null}
          </g>
        );
      })}
    </Board>
  );
};

const Cards: React.FC<{ a: string; b: string; title?: string; qa?: boolean; qb?: boolean; ca?: number; cb?: number; gold?: 0 | 1 }> = ({ a, b, title, qa, qb, ca, cb, gold }) => {
  const f = useCurrentFrame();
  return (
    <Board title={title}>
      {[a, b].map((t, i) => (
        <g key={i} opacity={ease(f, 4 + i * 16, 12)}>
          <rect x={260 + i * 780} y={320} width={620} height={380} rx={30} fill={gold === i ? T.gold : T.paper} {...out} />
          {t.split("\n").map((l, j) => <Txt key={j} x={570 + i * 780} y={500 + j * 70 - (t.split("\n").length - 1) * 35} size={58}>{l}</Txt>)}
          {(i ? qb : qa) ? <Q x={570 + i * 780} y={300} at={20 + i * 16} size={110} /> : null}
          {(i ? cb : ca) !== undefined ? <Cross x={570 + i * 780} y={510} r={150} at={(i ? cb : ca) as number} /> : null}
        </g>
      ))}
    </Board>
  );
};

/** Three labelled tiles. */
const Three: React.FC<{ title?: string; items: string[] }> = ({ title, items }) => {
  const f = useCurrentFrame();
  return (
    <Board title={title}>
      {items.map((t, i) => {
        const a = ease(f, 4 + i * 9, 12);
        return (
          <g key={t} opacity={a} transform={`translate(${460 + i * 500} ${560 + (1 - a) * 40})`}>
            <rect x={-210} y={-160} width={420} height={320} rx={30} fill={T.paper} {...out} />
            <Txt x={0} y={20} size={64}>{t}</Txt>
          </g>
        );
      })}
    </Board>
  );
};

const Watch: React.FC = () => (
  <g>
    <circle r={46} fill="#E3C060" {...out} strokeWidth={6} />
    <circle r={34} fill="#F6EEDA" />
    <path d="M 0 0 V -24 M 0 0 H 18" stroke={T.ink} strokeWidth={5} />
    <path d="M 0 -46 V -62" stroke={T.ink} strokeWidth={8} />
  </g>
);

const NextUp: React.FC = () => (
  <Board>
    <Txt x={960} y={420} size={70} fill="#6A5A44">Next time</Txt>
    <Txt x={960} y={560} size={104}>How did people wash their hair</Txt>
    <Txt x={960} y={690} size={104} fill={T.red}>before shampoo?</Txt>
  </Board>
);

const R7 = ["roman", "worker", "poet", "engineer", "romanW", "worker", "sailor"] as const;
const ROM = [...R7];
const walker = <Folk x={960} y={1060} s={0.62} who="traveller" pose="walk" />;

/* ---------- the shots: [start second, shot], every shot 3–5 s ---------- */

export const CUTS: [number, React.ReactNode][] = [
  // HOOK — a flush, then Edinburgh at 10 pm
  [0, <><Lerp at={20} d={14} r={(k) => <Lerp at={34} d={30} r={(w) => <Washroom press={k} flush={w} from={[1250, 400, 2]} to={[1150, 500, 1.7]} />} />} /><Sfx name="water" at={34} volume={0.4} /></>],
  [3.4, <><Washroom flush={1} from={[1100, 560, 1.5]} to={[1100, 560, 1.35]} /><Big t={"Where does\nit *go?*"} size={130} delay={24} /></>],
  [6.6, <><Close from={[960, 540, 1]} to={[960, 560, 1.06]}>{walker}</Close><Tag t="Edinburgh" sub="around 1700" /></>],
  [9.6, <><Close from={[960, 820, 1.7]} to={[960, 800, 1.8]}>{walker}</Close><Tag t="10 o'clock at night" /></>],
  [12.8, <><Close from={[960, 700, 1.4]} to={[960, 300, 1.15]} /><Tag t="Stone houses, 8 or 10 floors high" /></>],
  [17.4, <><Lerp at={20} d={24} r={(k) => <Close open={k} from={[1260, 420, 2.4]} to={[1260, 420, 2.6]} />} /><Tag t="A window creaks open" /></>],
  [20.4, <><Close open={1} from={[1200, 520, 1.6]} to={[1200, 520, 1.7]}>{walker}</Close><Big t={"*“Gardy loo!”*"} size={150} delay={66} /></>],
  [23.4, <><Lerp at={6} d={50} r={(k) => <Close open={1} pour={k} from={[1080, 720, 1.25]} to={[1080, 720, 1.3]}><Folk x={1040} y={1060} s={0.62} who="traveller" pose="shrug" expr="shock" /></Close>} /><Tag t="About one second to move" /></>],
  // THE MYTH
  [27.1, <><Close open={1} pour={0.7} from={[960, 540, 1]} to={[960, 540, 1.05]} /><Big t={"One long,\n*smelly mess?*"} size={120} /></>],
  [30.7, <Board title="The usual story"><Txt x={960} y={520} size={90}>Before the flush, everything</Txt><Txt x={960} y={650} size={90} fill={T.red}>went into the street</Txt></Board>],
  [35.0, <><Board title="The usual story"><Txt x={960} y={520} size={90}>Before the flush, everything</Txt><Txt x={960} y={650} size={90} fill={T.red}>went into the street</Txt></Board><Stamp t="Partly true" at={10} y={860} size={110} color={T.teal} /></>],
  [38.4, <Three title="But for thousands of years..." items={["Toilets", "Sewers", "Drains"]} />],
  [42.5, <><Latrine people={ROM} talk={[2]} from={[960, 560, 1.05]} to={[960, 560, 1.12]} /><Big t={"People *did* try"} size={130} delay={6} /></>],
  [46.2, <><Thames stink={1} from={[960, 540, 1]} to={[960, 540, 1.06]} /><Big t={"Keeping a city clean:\n*one of the hardest problems*"} size={96} delay={20} /></>],
  [50.7, <><Washroom from={[960, 540, 1]} to={[960, 540, 1.06]} /><Big t={"How did people go\n*before plumbing?*"} size={110} /></>],
  [54.2, <><Thames sun stink={0.6} from={[960, 540, 1.05]} to={[960, 540, 1.12]} /><Tag t="Something to wait for" /></>],
  [57.7, <><Commons from={[960, 540, 1]} to={[960, 540, 1.06]}><Folk x={600} y={1060} s={0.85} who="lord" pose="shrug" expr="worry" /><Folk x={1320} y={1060} s={0.85} who="clerk" pose="stand" flip /></Commons><Tag t="1858" sub="the Houses of Parliament" /></>],
  [61.0, <><Lerp at={14} d={30} r={(k) => <Commons soak={k} from={[460, 400, 1.9]} to={[460, 420, 2]} />} /><Tag t="Curtains soaked in chemicals" /></>],
  [64.0, <Board title="We'll get there. First..."><Timeline stops={[["2500 BC", "Indus Valley"], ["100 AD", "Rome"], ["1858", "London"]]} hi={0} /></Board>],
  // INDUS VALLEY
  [67.5, <><IndusStreet from={[960, 540, 1]} to={[960, 560, 1.06]}><Folk x={1300} y={1000} s={0.7} who="indusW" pose="walk" flip /></IndusStreet><Tag t="The Indus Valley" sub="about 4,500 years ago" /></>],
  [71.4, <><IndusStreet from={[800, 620, 1.4]} to={[860, 620, 1.5]}><Folk x={600} y={1000} s={0.8} who="indus" pose="walk" /><Folk x={1100} y={1000} s={0.8} who="indusW" pose="stand" flip /></IndusStreet><Tag t="Now Pakistan and India" sub="many homes had a toilet" /></>],
  [75.6, <><IndusStreet cut from={[700, 720, 1.3]} to={[700, 720, 1.36]} /><Point t="Clay pipe" x={1000} y={300} tx={612} ty={560} /><Tag t="Covered drains under the street" y={940} /></>],
  [79.9, <><Lerp at={30} d={70} r={(k) => <GridPlan drains={k} from={[960, 540, 1]} to={[960, 540, 1.06]} />} /><Tag t="Planned on a grid" sub="drainage from the start" /></>],
  [84.4, <Cards title="Not the same thing" a={"A household\ndrain"} b={"A treatment\nplant"} cb={40} />],
  [88.8, <><IndusStreet cut from={[960, 820, 1.6]} to={[1100, 820, 1.7]} /><Tag t="A route out of living spaces" /></>],
  [92.4, <><IndusStreet from={[960, 700, 1.25]} to={[960, 700, 1.32]}><Folk x={800} y={1000} s={0.8} who="indus" pose="walk" /></IndusStreet><Tag t="...and away from the street" /></>],
  [95.8, <List title="The clever part: planning" items={["Covered", "Maintained", "Connected to the city"]} n={3} fresh={3} />],
  [99.4, <><IndusStreet cut flow={false} from={[800, 760, 1.5]} to={[800, 760, 1.6]}><Folk x={700} y={760} s={0.7} who="indus" pose="kneel" item={<Shovel x={0} y={0} s={0.5} rot={40} />} /></IndusStreet><Tag t="Clogged? Someone cleared it" /></>],
  [102.6, <><IndusStreet cut from={[960, 700, 1.1]} to={[960, 700, 1.04]} /><Big t={"They could *move* waste\n...not make it *disappear*"} size={96} delay={4} /></>],
  // ROME
  [106.8, <><RomanStreet from={[960, 540, 1]} to={[960, 560, 1.06]}><Folk x={400} y={960} s={0.85} who="romanW" pose="walk" /><Folk x={1300} y={960} s={0.85} who="worker" pose="walk" flip /></RomanStreet><Tag t="Then: the Romans" sub="toilets as a social event" /></>],
  [110.4, <><Latrine sponge={false} from={[960, 560, 1.02]} to={[1000, 560, 1.1]} /><Tag t="A public latrine" sub="a stone bench around the walls" /></>],
  [114.4, <><Latrine sponge={false} from={[700, 640, 1.8]} to={[820, 640, 1.9]} /><Tag t="A row of holes" /></>],
  [117.4, <><Seat from={[960, 760, 1.15]} to={[960, 800, 1.25]} /><Tag t="Running water underneath" sub="out to the sewers" /></>],
  [121.4, <><Latrine people={ROM} talk={[1, 2, 4]} from={[960, 560, 1.15]} to={[960, 560, 1.04]} /><Tag t="No cubicles. Just neighbours." /></>],
  [125.8, <><Cloaca from={[960, 540, 1]} to={[960, 560, 1.08]} /><Tag t="The Cloaca Maxima" sub="Rome's biggest sewer" /><Stamp t="Still there today" at={80} y={860} size={100} color={T.teal} /></>],
  [130.4, <Board title="A goddess of the sewer"><Txt x={960} y={560} size={150} fill={T.red}>Cloacina</Txt></Board>],
  [133.9, <><Insula from={[960, 540, 1]} to={[960, 540, 1.06]} /><Tag t="But not every home had a toilet" /></>],
  [137.6, <><Insula from={[600, 420, 1.6]} to={[640, 420, 1.7]} /><Tag t="Crowded apartment blocks" /></>],
  [141.0, <><Insula from={[1400, 680, 1.4]} to={[1380, 680, 1.48]}><Folk x={1380} y={1000} s={0.8} who="romanW" pose="hold" item={<Pot x={0} y={60} s={0.35} />} /></Insula><Tag t="Access to water varied" /></>],
  [144.1, <><Split a={<Latrine people={ROM} from={[960, 560, 1.1]} />} b={<Cloaca mood="warm" from={[960, 640, 1.1]} />} /><Tag t="What Rome could build..." /></>],
  [148.4, <><Insula from={[960, 540, 1.05]} to={[960, 540, 1.12]} /><Big t={"...not how\n*everyone* lived"} size={120} /></>],
  [152.5, <><Latrine people={ROM} mood="dusk" from={[960, 560, 1.1]} to={[960, 560, 1.2]} /><Big t={"Not as nice as\nthey *sound*"} size={120} /></>],
  [155.6, <><Lerp at={10} d={60} r={(k) => <Cloaca backup={k} rats={k} from={[960, 700, 1.3]} to={[960, 640, 1.4]} />} /><Tag t="Sewers backed up. Rats got in." /></>],
  [159.0, <><Lerp at={6} d={30} r={(k) => <Cloaca gas={k} from={[960, 640, 1.3]} to={[960, 640, 1.4]} />} /><Tag t="Gas fires?" /><Stamp t="Theory" at={40} x={1500} y={300} size={110} color={T.teal} /></>],
  [162.0, <><Latrine people={ROM} from={[520, 320, 2.3]} to={[520, 320, 2.5]}><Fortuna x={520} y={320} s={0.6} /></Latrine><Tag t="Fortuna, goddess of luck" sub="painted on the wall, just in case" /></>],
  [165.9, <><Latrine people={ROM} from={[960, 560, 1.05]} to={[960, 560, 1.1]}><Fortuna x={520} y={320} s={0.6} /></Latrine><Tag t="Impressive..." /><Big t={"...but not a\n*magic clean city*"} size={110} delay={66} /></>],
  [169.9, <><Cloaca from={[960, 760, 1.3]} to={[1100, 760, 1.35]} /><Tag t="A drain moved waste away..." /></>],
  [173.4, <Cards title="...but did it make sure" a={"Water downstream\nwas safe?"} b={"Blockages\nfixed themselves?"} qa qb />],
  [176.5, <Cards title="...but did it make sure" a={"Water downstream\nwas safe?"} b={"Blockages\nfixed themselves?"} ca={4} cb={14} />],
  [179.5, <><RomanStreet mood="dusk" from={[960, 540, 1.1]} to={[960, 540, 1]} /><Tag t="The Western Empire falls" /><Big t={"...and much of the\n*plumbing* with it"} size={110} delay={56} /></>],
  // THE CASTLE
  [183.9, <><Castle from={[960, 540, 1]} to={[1100, 540, 1.08]} /><Tag t="The medieval castle" /></>],
  [187.4, <><Garderobe from={[960, 540, 1]} to={[960, 560, 1.08]} /><Tag t="The garderobe" sub="a little room inside the thick wall" /></>],
  [191.0, <><Garderobe from={[960, 660, 1.7]} to={[960, 660, 1.85]} /><Tag t="A stone seat and a hole" /></>],
  [194.1, <><Lerp at={20} d={50} r={(k) => <Castle drop={k} from={[1500, 520, 1.8]} to={[1500, 600, 1.7]} />} /><Tag t="A chute down the outside wall" /></>],
  [197.6, <><Lerp at={4} d={40} r={(k) => <Castle drop={0.5 + k * 0.5} from={[1400, 760, 1.6]} to={[1400, 760, 1.7]} />} /><Tag t="...into the moat" /></>],
  [200.8, <Board title="A strange detail"><Txt x={960} y={500} size={140} fill={T.red}>garderobe</Txt><Txt x={960} y={650} size={64}>also meant: a place to keep clothes</Txt></Board>],
  [204.4, <><Garderobe cloaks from={[960, 540, 1.02]} to={[960, 540, 1.1]} /><Tag t="Clothes hung here on purpose?" /></>],
  [207.6, <><Garderobe cloaks moths={1} from={[400, 420, 1.6]} to={[420, 440, 1.7]} /><Tag t="The smell kept moths away?" /><Stamp t="Theory" at={40} x={1300} y={300} size={110} color={T.teal} /></>],
  [211.0, <><Garderobe cloaks from={[300, 420, 2]} to={[300, 440, 2.15]} /><Big t={"Smelly cloak.\n*No holes.*"} size={130} delay={6} /></>],
  // TOWNS: THE CHAMBER POT
  [214.5, <><Bedroom from={[960, 600, 1.05]} to={[960, 640, 1.12]} /><Tag t="In towns: a chamber pot" /></>],
  [218.0, <><Lerp at={10} d={40} r={(k) => <Bedroom pot={k} mood="dusk" from={[1000, 820, 1.7]} to={[1040, 820, 1.8]} />} /><Tag t="Kept under the bed" sub="emptied in the morning" /></>],
  [221.5, <><Yard from={[960, 600, 1.05]} to={[960, 640, 1.12]}><Folk x={1400} y={1000} s={0.85} who="servant" pose="hold" flip item={<Pot x={0} y={60} s={0.35} />} /></Yard><Tag t="Ideally: the cesspit in the yard" /></>],
  [224.6, <><Lerp at={10} d={50} r={(k) => <Close open={1} pour={k} from={[1100, 600, 1.4]} to={[1100, 600, 1.5]} />} /><Tag t="Not so ideally: the window" /></>],
  [228.5, <><Board title="The warning"><Txt x={960} y={440} size={120} fill={T.red}>{"“Gardy loo!”"}</Txt><Txt x={960} y={590} size={70}>from the French for</Txt><Txt x={960} y={690} size={80}>{"“watch out for the water”"}</Txt></Board><Stamp t="Probably" at={60} x={1500} y={880} size={90} color={T.teal} /></>],
  // GONG FARMERS
  [233.0, <><Yard night from={[960, 600, 1.05]} to={[960, 640, 1.12]}><Folk x={1400} y={1000} s={0.85} who="gong" pose="walk" flip item={<Lantern x={0} y={0} s={0.6} />} /></Yard><Tag t="Someone had to empty them" /></>],
  [236.4, <><Yard night open from={[960, 760, 1.3]} to={[960, 760, 1.4]}><Folk x={700} y={1000} s={0.85} who="gong" pose="kneel" item={<Shovel x={0} y={0} s={0.6} rot={40} />} /><Folk x={1280} y={1000} s={0.85} who="gong" pose="hold" flip item={<Lantern x={0} y={0} s={0.6} />} /></Yard><Tag t="Gong farmers" sub="Tudor England" /></>],
  [240.4, <Board title="Gong"><Txt x={960} y={520} size={130} fill={T.red}>{"“gong”"}</Txt><Txt x={960} y={660} size={66}>an old word for toilet</Txt></Board>],
  [243.4, <><Lerp d={100} r={(k) => <NightStreet roll={k} from={[960, 700, 1.2]} to={[1100, 700, 1.25]} />} /><Tag t="Dug by hand, carted out of town" /></>],
  [246.6, <><Yard night open from={[700, 800, 1.9]} to={[700, 800, 2]}><Folk x={700} y={1000} s={0.85} who="gong" pose="kneel" expr="worry" item={<Shovel x={0} y={0} s={0.6} rot={40} />} /></Yard><Big t={"One of the\n*worst jobs*"} size={120} y={340} /></>],
  [249.6, <Board title="But it paid well"><Coin x={760} y={520} r={110} /><Coin x={1000} y={470} r={110} /><Coin x={880} y={680} r={110} /><Txt x={1360} y={560} size={56}>almost nobody</Txt><Txt x={1360} y={640} size={56}>wanted to do it</Txt></Board>],
  [253.4, <><Lerp a={0.3} b={1} d={110} r={(k) => <NightStreet roll={k} from={[960, 540, 1]} to={[960, 540, 1.05]} />} /><Tag t="Messy, physical, after dark" /></>],
  [257.0, <><NightStreet roll={0.6} from={[1400, 820, 1.7]} to={[1460, 820, 1.8]} /><Tag t="...so fewer people saw it" /></>],
  [260.0, <><Yard night open from={[960, 700, 1.15]} to={[960, 700, 1.08]}><Folk x={700} y={1000} s={0.85} who="gong" pose="kneel" item={<Shovel x={0} y={0} s={0.6} rot={40} />} /><Barrel x={1300} y={1000} s={0.8} /></Yard><Tag t="Cities relied on them" sub="and tried not to think about them" /></>],
  [263.0, <><Bedroom pot={0} from={[960, 820, 1.6]} to={[920, 820, 1.7]} /><Tag t="At night: a private problem" /></>],
  [266.2, <><Yard night open from={[960, 760, 1.3]} to={[960, 760, 1.4]}><Folk x={700} y={1000} s={0.85} who="gong" pose="kneel" item={<Shovel x={0} y={0} s={0.6} rot={40} />} /></Yard><Big t={"By morning:\n*someone else's job*"} size={110} y={340} /></>],
  // HARINGTON, 1596
  [269.6, <><Washroom flush={1} from={[1100, 560, 1.3]} to={[1100, 560, 1.4]} /><Big t={"When did the\n*flush* arrive?"} size={120} /></>],
  [273.0, <><Board title="1596"><Folk x={620} y={940} s={1.1} who="lord" pose="point" expr="smile" /><Txt x={1240} y={480} size={80}>Sir John Harington</Txt><Txt x={1240} y={580} size={56} fill="#6A5A44">an English courtier</Txt></Board></>],
  [277.0, <><Board title="Installed for his godmother"><Folk x={760} y={940} s={1.05} who="queen" pose="stand" /><Folk x={1200} y={940} s={1} who="lord" pose="wave" expr="smile" flip /></Board><Tag t="Queen Elizabeth I" y={940} /></>],
  [280.8, <><Lerp at={20} d={50} r={(k) => <Harington flush={k} from={[960, 540, 1]} to={[960, 520, 1.05]} />} /><Tag t="A cistern and a valve" /><Sfx name="water" at={20} volume={0.3} /></>],
  [283.8, <><Board title="He wrote a book about it"><Book x={960} y={560} s={1.1} title="AJAX" sub="1596" /></Board><Tag t="Full of terrible toilet puns" y={940} /></>],
  [287.4, <><Harington from={[960, 540, 1.05]} to={[960, 540, 1]} /><Stamp t="Didn't catch on" at={20} y={500} size={120} /></>],
  [290.6, <><Yard from={[960, 600, 1.1]} to={[960, 600, 1.16]}><Folk x={1300} y={1000} s={0.85} who="servant" pose="shrug" flip /><Barrel x={1500} y={1000} s={0.6} /></Yard><Tag t="No running water to flush it" /></>],
  // CUMMING, 1775
  [294.3, <Board title="1775"><Folk x={620} y={940} s={1.1} who="scholar" pose="hold" item={<Watch />} /><Txt x={1240} y={480} size={80}>Alexander Cumming</Txt><Txt x={1240} y={580} size={56} fill="#6A5A44">a Scottish watchmaker</Txt></Board>],
  [298.0, <><Bend water={0} from={[960, 540, 1]} to={[960, 540, 1.05]} /><Tag t="A patent for a bent pipe" /></>],
  [301.0, <><Lerp d={20} r={(k) => <Bend water={k} smell={1} from={[1000, 600, 1.15]} to={[1000, 600, 1.22]} />} /><Tag t="Water in the bend blocks the smell" /></>],
  [304.6, <><Washroom from={[1100, 700, 1.5]} to={[1100, 700, 1.6]} /><Big t={"Still under\n*every toilet*"} size={120} /></>],
  // THE TWIST
  [307.6, <Board title="The twist"><Txt x={960} y={520} size={100}>The flush made things</Txt><Txt x={960} y={660} size={130} fill={T.red}>worse</Txt></Board>],
  [311.4, <><HouseCut fill={0.3} from={[700, 540, 1.2]} to={[700, 540, 1.25]} /><Tag t="London, 1800s" sub="more homes flushing" right /></>],
  [315.0, <><Lerp a={0.3} b={1} d={70} r={(k) => <HouseCut fill={k} from={[500, 800, 1.6]} to={[500, 800, 1.7]} />} /><Tag t="All that water went somewhere" /></>],
  [318.0, <><Lerp at={10} d={60} r={(k) => <HouseCut fill={1} overflow={k} from={[960, 820, 1.3]} to={[1100, 820, 1.35]} />} /><Tag t="Old cesspits overflowed" /></>],
  [321.0, <><Thames pipes from={[400, 760, 1.8]} to={[500, 760, 1.9]} /><Tag t="...into the River Thames" /></>],
  [324.0, <><Thames pipes from={[960, 600, 1.1]} to={[960, 600, 1.15]}><Folk x={1300} y={752} s={0.7} who="servant" pose="hold" item={<Barrel x={0} y={110} s={0.35} />} /></Thames><Big t={"Also their\n*drinking water*"} size={120} /></>],
  // THE GREAT STINK, 1858
  [327.1, <><Thames sun low from={[960, 540, 1]} to={[960, 540, 1.06]} /><Tag t="Summer 1858" sub="hot, and the river low" /></>],
  [331.4, <><Thames sun low stink={0.5} from={[960, 900, 1.7]} to={[1060, 900, 1.8]} /><Tag t="Full of sewage" /></>],
  [334.6, <><Thames sun low stink={1} from={[960, 540, 1.05]} to={[960, 540, 1.12]} /><Big t={"The *Great Stink*"} size={150} /></>],
  [338.5, <><Thames low stink={1} from={[1200, 480, 1.6]} to={[1200, 480, 1.7]} /><Tag t="Parliament, right on the river" /></>],
  [341.6, <><Lerp at={10} d={30} r={(k) => <Commons soak={k} from={[960, 400, 1.15]} to={[960, 400, 1.22]} />} /><Tag t="Curtains soaked in chemicals" /></>],
  [345.0, <><Commons soak={1} from={[960, 700, 1.2]} to={[960, 700, 1.3]}><Folk x={700} y={1060} s={0.85} who="lord" pose="point" talk /><Folk x={1200} y={1060} s={0.85} who="clerk" pose="shrug" expr="worry" flip /></Commons><Tag t="Leave London altogether?" /></>],
  // JOHN SNOW
  [348.2, <><Thames stink={1} from={[960, 700, 1.3]} to={[960, 700, 1.4]} /><Tag t="The old belief" sub="disease spread by bad smells" /></>],
  [351.8, <Board title="Dr John Snow"><Folk x={760} y={940} s={1.1} who="scholar" pose="point" /><Txt x={1280} y={560} size={60}>had already argued...</Txt></Board>],
  [354.8, <Cards title="How cholera spread" a={"Bad\nair"} b={"Dirty\nwater"} ca={30} gold={1} />],
  [357.8, <><Lerp d={80} r={(k) => <SnowMap n={k} from={[960, 540, 1]} to={[960, 540, 1.05]} />} /><Tag t="Soho, 1854" sub="cholera deaths, mapped" /></>],
  [361.0, <><SnowMap ring from={[960, 560, 1.4]} to={[960, 560, 1.5]} /><Tag t="The Broad Street pump" /></>],
  [364.5, <><SnowMap ring from={[960, 540, 1.05]} to={[960, 540, 1]} /><Stamp t="Strong evidence" at={10} y={300} size={100} color={T.teal} /><Tag t="...but not everyone was convinced" y={940} /></>],
  [368.3, <><Thames low stink={1} from={[1100, 500, 1.3]} to={[1100, 500, 1.4]} /><Big t={"Impossible\nto *ignore*"} size={130} /></>],
  [372.3, <Cards a={"The smell:\ngot attention"} b={"The water:\nthe real danger"} gold={1} />],
  [376.0, <><Commons soak={1} from={[960, 540, 1]} to={[960, 540, 1.06]} /><Big t={"More than perfume\nand *closed windows*"} size={110} /></>],
  // BAZALGETTE
  [380.7, <><Commons soak={1} from={[960, 700, 1.15]} to={[960, 700, 1.22]}><Folk x={700} y={1060} s={0.85} who="lord" pose="wave" expr="smile" /><Folk x={1250} y={1060} s={0.85} who="clerk" pose="up" flip /></Commons><Tag t="Within weeks: a new sewer system" /></>],
  [384.0, <><Sewer from={[960, 540, 1]} to={[960, 560, 1.06]}><Folk x={760} y={880} s={0.8} who="yank" pose="point" /></Sewer><Tag t="Joseph Bazalgette" sub="engineer" /></>],
  [387.9, <><Sewer from={[960, 600, 1.2]} to={[960, 600, 1.12]} /><Big t={"*1,000+ miles*\nof sewers"} size={130} /></>],
  [391.0, <><Sewer from={[960, 560, 1.05]} to={[960, 560, 1.12]}><Folk x={760} y={880} s={0.6} who="yank" pose="up" /></Sewer><Tag t="Built bigger than needed" sub="just in case London grew" /></>],
  [394.2, <><Sewer from={[960, 760, 1.4]} to={[960, 760, 1.5]} /><Big t={"It *did*"} size={150} delay={2} /><Tag t="Many still in use today" y={940} delay={30} /></>],
  [397.7, <><Washroom flush={1} from={[960, 540, 1.05]} to={[960, 540, 1.1]} /><Big t={"The answer to the\n*whole story*"} size={110} /></>],
  [400.8, <Board title="A toilet is only one part"><Chain n={2} /></Board>],
  [404.0, <Board title="Sanitation is a chain"><Chain n={3} /></Board>],
  [407.3, <Board title="Sanitation is a chain"><Chain n={4} /></Board>],
  [410.5, <><Board title="Break the chain..."><Chain n={4} broken={3} /></Board><Tag t="...and the problem moves downstream" y={940} /></>],
  // PROVEN OR FOLKLORE
  [414.6, <Board title="Proven or folklore?"><Q x={760} y={600} size={220} /><Q x={1160} y={600} size={220} at={14} /></Board>],
  [418.4, <List title="Proven" items={["Indus cities: covered drains", "Roman latrines and sewers", "London's sewers after 1858"]} n={1} />],
  [421.4, <List title="Proven" items={["Indus cities: covered drains", "Roman latrines and sewers", "London's sewers after 1858"]} n={2} />],
  [424.6, <List title="Proven" items={["Indus cities: covered drains", "Roman latrines and sewers", "London's sewers after 1858"]} n={3} />],
  [427.9, <><Cards title="Theories, not settled facts" a={"Garderobes that\nkept moths away"} b={"Roman sewer\nfires"} qa qb /><Stamp t="Theories" at={50} y={880} size={110} color={T.teal} /></>],
  [432.8, <Board title="And one famous name..."><Q x={960} y={600} size={260} /></Board>],
  [435.9, <><Board title="Thomas Crapper"><Txt x={960} y={520} size={90}>invented the flushing toilet?</Txt></Board><Stamp t="Myth" at={20} y={760} size={130} /></>],
  [439.4, <Board title="Thomas Crapper"><Folk x={700} y={940} s={1.1} who="plumber" pose="shrug" expr="smile" /><Txt x={1280} y={460} size={60}>a real Victorian plumber</Txt><Txt x={1280} y={560} size={60}>who improved toilet parts</Txt><Txt x={1280} y={700} size={56} fill={T.red}>the toilet came long before</Txt></Board>],
  // TODAY
  [444.3, <Board title="Think how much has changed"><Timeline stops={[["2500 BC", "Indus drains"], ["1596", "Harington"], ["1858", "Great Stink"], ["Today", "your toilet"]]} hi={3} /></Board>],
  [447.6, <><Washroom from={[960, 540, 1]} to={[960, 540, 1.05]}><Folk x={600} y={1060} s={1.1} who="modern" pose="walk" /></Washroom><Tag t="A few steps from your bed" /></>],
  [450.7, <><Lerp at={6} d={14} r={(k) => <Lerp at={20} d={30} r={(w) => <Washroom press={k} flush={w} from={[1150, 540, 1.6]} to={[1150, 540, 1.7]} />} />} /><Tag t="Clean water in, dirty water out" /><Sfx name="water" at={20} volume={0.35} /></>],
  [454.0, <><Sewer from={[960, 600, 1.1]} to={[960, 600, 1.16]} /><Tag t="Someone else deals with the rest" /></>],
  [457.2, <><Sewer flow from={[960, 540, 1]} to={[960, 540, 1.05]} /><Big t={"One of the biggest\n*public-health* changes\nin history"} size={96} /></>],
  [462.1, <Board title="And yet, today"><Globe /><Txt x={960} y={980} size={56} fill={T.red}>billions still lack a safe toilet</Txt></Board>],
  [465.8, <><Lerp at={20} d={14} r={(k) => <Washroom press={k} flush={k} from={[1250, 400, 2]} to={[1250, 400, 2.2]} />} /><Tag t="Next time you press that handle..." /></>],
  [468.8, <><Latrine people={ROM} talk={[2, 3]} from={[960, 560, 1.1]} to={[960, 560, 1.18]} /><Tag t="...remember the Roman bench" /></>],
  [471.8, <><NightStreet roll={0.5} from={[1300, 800, 1.5]} to={[1300, 800, 1.6]} /><Tag t="...the gong farmers by lantern light" /></>],
  [474.8, <><Thames sun low stink={1} from={[960, 540, 1.05]} to={[960, 540, 1.12]} /><Tag t="...and the river that changed cities" /></>],
  [478.0, <><Split a={<Latrine people={ROM} from={[960, 560, 1.2]} />} b={<Close open={1} pour={0.7} from={[1080, 700, 1.2]} />} litA={0} litB={20} /><Big t={"Which would\n*you* pick?"} size={110} y={860} dim={0.2} /></>],
  [481.8, <><Lerp at={10} d={50} r={(k) => <Close open={1} pour={k} from={[1080, 640, 1.2]} to={[1080, 640, 1.28]}>{walker}</Close>} /><Tag t="20 strangers on a bench..." sub="or an Edinburgh window at 10 pm?" /></>],
  [485.0, <NextUp />],
];

const OUTRO_SCENES = [0, 30, 60, 93, 136].map((i) => CUTS[i][1]);

const AMB: [number, number, "river" | "water" | "wind" | "fire" | "clock", number][] = [
  [6.6, 30.7, "wind", 0.06],
  [106.8, 125.8, "water", 0.06],
  [125.8, 133.9, "river", 0.06],
  [155.6, 165.9, "water", 0.06],
  [183.9, 214.5, "wind", 0.08],
  [321.0, 348.2, "river", 0.07],
  [384.0, 397.7, "water", 0.07],
];

export const ToiletsEpisode: React.FC = () => (
  <AbsoluteFill style={{ background: T.ink }}>
    {CUTS.map(([s, node], i) => {
      const from = Math.round(s * FPS);
      const end = i + 1 < CUTS.length ? Math.round(CUTS[i + 1][0] * FPS) : CONTENT_END;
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
    <Sequence name="End screen" from={CONTENT_END} durationInFrames={OUTRO_FRAMES}>
      <Outro next={["How did people wash their hair", "before shampoo?"]} scenes={OUTRO_SCENES} />
    </Sequence>
    <Audio src={staticFile("tt08/voiceover.mp3")} />
    <Captions cues={CUES} />
  </AbsoluteFill>
);

