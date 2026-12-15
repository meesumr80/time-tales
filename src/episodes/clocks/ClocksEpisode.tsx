import React from "react";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Sfx } from "../../components/sfx";
import { ease } from "../../lib/anim";
import { Big, Captions, out, Stamp, T, Tag } from "../../timetales/kit";
import { Folk } from "../../timetales/Folk";
import { Board, Split, Txt } from "../castles/sets";
import { Meter, Scroll, Timeline } from "../colosseum/sets";
import { Outro, OUTRO_FRAMES } from "../../timetales/Outro";
import { CUES } from "./captions";
import { Abbey, Bell, Clepsydra, Cloud, Court, Deck, Desert, Dial, Face, Fields, Garden, Glass, Hours, IncenseBoat, Lab, Line, Main, MarkCandle, Noon, Phone, Pocket, Square, Station, Study, Sun, Timetable, Today, Tower, Watch, Wessex, Words, Zones } from "./sets";

const FPS = 30;
const CONTENT_END = Math.round(481 * FPS);
export const CLOCKS_DURATION = CONTENT_END + OUTRO_FRAMES;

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
const useLerp = (a: number, b: number, d = 110, at = 0) => {
  const f = useCurrentFrame();
  return interpolate(f, [at, at + d], [a, b], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
};

type Cam = { from?: [number, number, number]; to?: [number, number, number] };

/** Sun crossing an Egyptian scene. */
const Day: React.FC<Cam & { a: number; b: number; kind?: "clock" | "stick" | "none"; children?: React.ReactNode }> = ({ a, b, kind, children, ...c }) => {
  const s = useLerp(a, b);
  return <Desert sun={s} kind={kind} {...c}>{children}</Desert>;
};
const Season: React.FC<{ a: number; b: number; d?: number; title?: string; wave?: boolean }> = ({ a, b, d = 90, title, wave }) => {
  const f = useCurrentFrame();
  const lerp = useLerp(a, b, d);
  const s = wave ? 0.5 + 0.5 * Math.sin(f / 22) : lerp;
  return <Board title={title}><Hours s={s} /></Board>;
};
const Drain: React.FC<{ a: number; b: number; title?: string; float?: boolean; frozen?: boolean; from?: [number, number, number]; to?: [number, number, number]; children?: React.ReactNode }> = ({ a, b, title, float, frozen, from, to, children }) => {
  const l = useLerp(a, b, 120);
  return (
    <Board title={title} from={from} to={to}>
      <Clepsydra x={960} y={float ? 980 : 900} s={float ? 0.85 : 1.05} level={l} float={float} frozen={frozen} />
      {children}
    </Board>
  );
};
const Burn: React.FC<{ a: number; b: number; from?: [number, number, number]; to?: [number, number, number]; children?: React.ReactNode }> = ({ a, b, from, to, children }) => {
  const k = useLerp(a, b, 120);
  return (
    <Study from={from} to={to}>
      <IncenseBoat x={960} y={700} s={1} burn={k} />
      {children}
    </Study>
  );
};
const Cloudy: React.FC<Cam & { children?: React.ReactNode }> = ({ children, ...c }) => {
  const k = useLerp(0, 1, 60, 10);
  return <Garden place="garden" sun={0.45} cloud={k} {...c}>{children}</Garden>;
};
const Pour: React.FC<Cam & { a: number; b: number; turn?: boolean; bell?: number; children?: React.ReactNode }> = ({ a, b, turn, bell, children, ...c }) => {
  const k = useLerp(a, b, 90);
  const tl = useLerp(0, 1, 18, 72);
  const t = turn ? tl : 0;
  return <Deck k={t > 0.5 ? 1 - k : k} turn={t} bell={bell} {...c}>{children}</Deck>;
};
const ZoneShot: React.FC<{ a: number; b: number; from?: [number, number, number]; to?: [number, number, number]; title?: string }> = ({ a, b, from, to, title }) => {
  const k = useLerp(a, b, 40, 20);
  return <Board title={title} from={from} to={to}><Zones k={k} /></Board>;
};
const Arrive: React.FC<Cam & { a: number; b: number; children?: React.ReactNode; h?: number; m?: number }> = ({ a, b, children, ...c }) => {
  const t = useLerp(a, b, 90);
  return <Station train={t} {...c}>{children}</Station>;
};

/** Three clocks that each say a different thing, all "correct". */
const Three: React.FC<{ ok?: boolean }> = ({ ok }) => (
  <Board title={ok ? "They're all correct" : undefined}>
    {[
      ["Station", <Face key="a" x={0} y={0} r={150} h={10} m={0} rim="#2E3442" />],
      ["Pocket watch", <Watch key="b" x={0} y={40} s={1.05} h={10} m={0} />],
      ["Church", <Face key="c" x={0} y={0} r={150} h={10} m={10} rim="#2E4A6A" face="#F7EBD0" />],
    ].map(([n, node], i) => (
      <g key={i} transform={`translate(${400 + i * 560} 560)`}>
        {node}
        <Txt x={0} y={260} size={52}>{n as string}</Txt>
        {ok ? <Check x={140} y={-170} at={10 + i * 8} /> : null}
      </g>
    ))}
  </Board>
);

/** The pre-clock toolkit. */
const Tools: React.FC<{ n?: number; labels?: string[]; checks?: boolean; title?: string }> = ({ n = 4, labels = ["Sun", "Water", "Fire", "Sand"], checks, title }) => {
  const f = useCurrentFrame();
  const icon = (i: number) =>
    i === 0 ? <Dial x={0} y={30} r={130} sun={0.35} /> : i === 1 ? <Clepsydra x={0} y={150} s={0.48} level={0.6} /> : i === 2 ? <MarkCandle x={0} y={140} s={0.48} burn={0.3} /> : <Glass x={0} y={20} s={0.62} k={0.5} />;
  return (
    <Board title={title}>
      {labels.slice(0, n).map((l, i) => {
        const k = ease(f, 4 + i * 8, 12);
        return (
          <g key={l} opacity={k} transform={`translate(${300 + i * 440} ${540 + (1 - k) * 40})`}>
            <rect x={-190} y={-220} width={380} height={460} rx={30} fill={T.paper} {...out} />
            {icon(i)}
            <Txt x={0} y={210} size={50}>{l}</Txt>
            {checks ? <Check x={140} y={-170} at={14 + i * 8} /> : null}
          </g>
        );
      })}
    </Board>
  );
};

const List: React.FC<{ title: string; items: string[]; n: number; fresh?: number }> = ({ title, items, n, fresh = 1 }) => {
  const f = useCurrentFrame();
  return (
    <Board title={title}>
      {items.slice(0, n).map((t, i) => {
        const k = i >= n - fresh ? ease(f, 6 + (i - (n - fresh)) * 10, 14) : 1;
        return (
          <g key={t} opacity={k} transform={`translate(${(1 - k) * 60} 0)`}>
            <rect x={460} y={250 + i * 160} width={1000} height={120} rx={60} fill={T.paper} {...out} />
            <Txt x={1000} y={330 + i * 160} size={54}>{t}</Txt>
            <Check x={560} y={316 + i * 160} at={i >= n - fresh ? 14 + (i - (n - fresh)) * 10 : 0} />
          </g>
        );
      })}
    </Board>
  );
};

const Problems: React.FC = () => (
  <Board title="The sun has two problems">
    {["1  Clouds & night", "2  Stretchy hours"].map((c, i) => (
      <g key={c} transform={`translate(${320 + i * 680} 560)`}>
        <rect x={-10} y={-160} width={600} height={320} rx={30} fill={i ? T.gold : T.paper} {...out} />
        <Txt x={290} y={20} size={56}>{c}</Txt>
      </g>
    ))}
  </Board>
);

const ThirdHour: React.FC = () => (
  <Board title={'Meet at "the third hour"'}>
    {[
      ["Midsummer", 7, 30],
      ["Midwinter", 9, 15],
    ].map(([n, h, m], i) => (
      <g key={n as string} transform={`translate(${620 + i * 680} 560)`}>
        <Face x={0} y={0} r={170} h={h as number} m={m as number} rim={i ? "#4E6A8A" : "#C9A23A"} />
        <Txt x={0} y={270} size={56}>{n as string}</Txt>
        <Txt x={0} y={330} size={40} fill="#6A5A44">{`about ${h}:${String(m).padStart(2, "0")} today`}</Txt>
      </g>
    ))}
  </Board>
);

const Asser: React.FC = () => (
  <Board title="Where the story comes from">
    <Scroll x={960} y={580} name="Life of King Alfred" line="by Asser, his friend" s={1.2} />
  </Board>
);

const Tasks: React.FC<{ n: number }> = ({ n }) => <List title="What you needed to know" items={["When to work", "When to eat", "When to go to church"]} n={n} fresh={n} />;

const Rule: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Board>
      <g opacity={ease(f, 4, 12)}>
        <rect x={260} y={300} width={620} height={360} rx={30} fill={T.paper} {...out} />
        <Txt x={570} y={470} size={58}>A better</Txt>
        <Txt x={570} y={540} size={58}>measurement</Txt>
        <Cross x={570} y={480} r={150} at={30} />
      </g>
      <g opacity={ease(f, 44, 12)}>
        <rect x={1040} y={300} width={620} height={360} rx={30} fill={T.gold} {...out} />
        <Txt x={1350} y={470} size={58}>A shared</Txt>
        <Txt x={1350} y={540} size={58}>rule</Txt>
        <Check x={1560} y={360} at={56} />
      </g>
    </Board>
  );
};

const Adopt: React.FC<{ n: number }> = ({ n }) => <List title="Who adopted the rule" items={["Railways", "Workplaces", "Governments"]} n={n} fresh={n} />;

const Ask: React.FC<{ picks?: boolean }> = ({ picks }) => (
  <>
    <Tools labels={["Sun", "Water", "Fire", "Sand"]} checks={picks} />
    <Big t={"A week with no clock:\n*what would you use?*"} size={90} y={880} />
  </>
);

const NextUp: React.FC = () => (
  <Board>
    <Txt x={960} y={420} size={70} fill="#6A5A44">Next time</Txt>
    <Txt x={960} y={560} size={110}>Before toilet paper,</Txt>
    <Txt x={960} y={690} size={110} fill={T.red}>what did people use?</Txt>
  </Board>
);

const Stick = { kind: "stick" as const };
const BRISTOL: [string, number][] = [
  ["Bristol", 760],
  ["London", 1180],
];

/* ---------- the shots: [start second, shot], every shot 3–5 s ---------- */

export const CUTS: [number, React.ReactNode][] = [
  // HOOK — matching clocks today, disagreeing clocks in 1840
  [0, <Today from={[960, 640, 1.15]} to={[960, 640, 1.25]}><Phone x={960} y={720} s={1.05} note="London train 10:02" /></Today>],
  [3.3, <><Today from={[960, 400, 1.05]} to={[960, 420, 1.12]}><Folk x={700} y={1000} s={1.1} who="modernW" pose="hold" /><Folk x={1300} y={1000} s={1.1} who="modern" pose="point" flip /></Today><Tag t="Everything matches" /></>],
  [7.8, <><Split a={<Today from={[960, 560, 1]}><Phone x={960} y={700} s={0.9} hand={false} /></Today>} b={<Today t="10:09" from={[960, 300, 1.6]} to={[960, 300, 1.7]} />} /><Tag t="...but what if they didn't?" /></>],
  [12.6, <><Station h={9} m={58} from={[960, 560, 1.05]} to={[960, 560, 1.12]}><Folk x={600} y={830} s={0.85} who="gent" pose="walk" /><Folk x={1300} y={830} s={0.85} who="lady1840" /></Station><Tag t="England, 1840" sub="a market town" /></>],
  [16.0, <><Station h={10} m={0} from={[960, 430, 2.4]} to={[960, 430, 2.7]} /><Tag t="Station clock: 10:00" /></>],
  [19.6, <><Station h={10} m={0} from={[960, 560, 1.2]} front={<Watch x={960} y={600} s={1.5} h={10} m={0} />} /><Tag t="Pocket watch: 10:00" /></>],
  [22.8, <><Square h={10} m={10} from={[960, 340, 2.4]} to={[960, 480, 1.2]} /><Tag t="Church clock: 10:10" /></>],
  [26.4, <Three ok />],
  [30.0, <><Fields from={[960, 600, 1.1]} to={[960, 600, 1.2]}><Folk x={700} y={900} s={0.9} who="peasant" pose="shrug" /><Folk x={1150} y={920} s={0.9} who="servant" pose="point" flip /></Fields><Tag t="Before clocks: just guessing?" /></>],
  [33.2, <><Fields from={[960, 700, 1.2]} to={[1100, 700, 1.3]}><Folk x={1000} y={940} s={0.9} who="traveller" pose="walk" expr="smile" /></Fields><Tag t="...turn up whenever?" /></>],
  [37.0, <Board title="Before clocks, everyone guessed"><Txt x={960} y={600} size={140} fill={T.red}>True?</Txt><Cross x={960} y={560} r={220} at={14} /></Board>],
  [40.2, <Tools title="Measured carefully for thousands of years" />],
  [43.4, <><Noon towns={[["Town A", 500], ["Town B", 960], ["Town C", 1420]]} a={700} b={1200} /><Tag t="...they just didn't agree" /></>],
  [47.6, <><Garden place="temple" sun={0.5} from={[960, 560, 1]} to={[960, 560, 1.06]} /><Big t={"How did people tell time\n*before clocks?*"} size={110} /></>],
  [51.4, <><Main h={11} m={55} from={[960, 540, 1.05]} to={[960, 540, 1.12]} /><Tag t="Keep this in mind: 1883" /></>],
  [54.6, <><Main h={12} m={0} from={[960, 420, 1.8]} to={[960, 420, 2]} /><Big t={"One day,\n*two noons*"} size={130} y={700} /></>],
  [57.8, <><Day a={0.05} b={0.2} kind="none" from={[960, 540, 1]} to={[960, 520, 1.05]} /><Big t={"The oldest clock:\n*the sun*"} size={130} delay={60} /></>],
  // THE SUN
  [62.6, <><Day a={0.2} b={0.3} kind="none" from={[1300, 560, 1.3]} to={[1200, 560, 1.4]} /><Tag t="Ancient Egypt" sub="more than 3,000 years ago" /></>],
  [65.9, <><Day a={0.15} b={0.4} {...Stick} from={[960, 700, 1.2]} to={[960, 720, 1.3]}><Folk x={760} y={930} s={0.75} who="egyptian" pose="point" /></Day><Tag t="Shadow clocks" /></>],
  [69.6, <><Day a={0.2} b={0.42} {...Stick} from={[1200, 880, 2.2]} to={[1300, 880, 2.2]} /><Tag t="Marks divide the daylight" /></>],
  [73.4, <><Day a={0.12} b={0.35} from={[960, 780, 1.4]} to={[960, 780, 1.5]}><Folk x={480} y={930} s={0.7} who="egyptian" pose="point" /></Day><Tag t="A crossbar sharpens the shadow" /></>],
  [77.2, <><Day a={0.3} b={0.45} from={[900, 840, 2.3]} to={[1000, 840, 2.5]} /><Tag t="Solar time: your sun only" /></>],
  [80.6, <><Noon towns={[["West", 500], ["You", 960], ["East", 1420]]} a={420} b={1500} /><Tag t="Travel east or west..." /></>],
  [84.8, <><Day a={0.3} b={0.35} {...Stick} from={[960, 720, 1.2]}><Folk x={1400} y={940} s={0.75} who="egyptian" pose="walk" flip /><Q x={1400} y={500} at={30} size={130} /></Day><Tag t="What time is it in the next town?" /></>],
  [89.8, <><Garden place="temple" sun={0.35} from={[960, 560, 1.05]} to={[960, 600, 1.15]} /><Tag t="Greece and Rome" sub="thousands of sundials" /></>],
  [93.0, <><Garden place="square" sun={0.55} from={[960, 640, 1.2]} to={[960, 640, 1.3]}><Folk x={640} y={900} s={0.65} who="roman" pose="point" /><Folk x={1300} y={900} s={0.65} who="romanW" flip /></Garden><Tag t="Squares, gardens, temples" /></>],
  [96.0, <><Pocket from={[920, 760, 1.2]} to={[920, 760, 1.35]} /><Tag t="Some fit in a pocket" /></>],
  [99.4, <Problems />],
  [102.6, <><Cloudy from={[960, 520, 1.05]} to={[960, 540, 1.12]} /><Tag t="Problem 1: clouds" /></>],
  [105.6, <><Garden place="garden" night from={[960, 700, 1.4]} to={[960, 720, 1.6]} /><Tag t="At night: a fancy rock" /></>],
  [108.6, <><Season a={0.5} b={0.5} title="Roman hours: 12 parts of daylight" /></>],
  [112.6, <><Season a={0.5} b={1} title="Midsummer" /></>],
  [116.8, <><Season a={1} b={0} d={60} title="Midwinter" /></>],
  [119.8, <><Season a={0} b={0} wave title="Hours that stretch and shrink" /></>],
  [124.8, <><Garden place="square" sun={0.3} from={[960, 660, 1.3]} to={[960, 660, 1.4]}><Folk x={700} y={900} s={0.7} who="roman" pose="hold" talk /><Folk x={1220} y={900} s={0.7} who="worker" pose="shrug" flip /></Garden><Tag t={'"See you at the third hour"'} /></>],
  [128.0, <ThirdHour />],
  [131.4, <><Drain a={0.9} b={0.85} /><Big t={"Not the sun...\n*water*"} size={130} delay={40} /></>],
  // WATER
  [135.6, <><Drain a={0.9} b={0.6} title="A water clock" /><Tag t="A pot with a tiny hole" y={200} /></>],
  [139.2, <Drain a={0.6} b={0.45} from={[960, 820, 2.2]} to={[960, 820, 2.4]} />],
  [142.4, <><Drain a={0.7} b={0.55} from={[860, 560, 1.9]} to={[860, 560, 2]} /><Tag t="Marks show time passing" /></>],
  [145.6, <Board title="The Greeks called it"><Txt x={960} y={520} size={140} fill={T.red}>clepsydra</Txt><Txt x={960} y={680} size={80}>{'"water thief"'}</Txt></Board>],
  [148.8, <><Court level={0.8} from={[960, 560, 1.02]} to={[960, 560, 1.08]} /><Tag t="Law courts of Athens" /></>],
  [152.4, <><Court level={0.25} from={[1000, 700, 1.7]} to={[1000, 720, 1.8]} /><Tag t="When the water ran out..." /></>],
  [155.4, <><Court level={0.1} speaker from={[1300, 640, 1.9]} to={[1300, 640, 2]} /><Stamp t="Stop talking" at={20} x={600} y={300} size={110} /></>],
  [158.8, <><Court level={0.5} plug from={[900, 780, 2.3]} to={[900, 780, 2.5]} /><Tag t="Stop the water while documents are read" /></>],
  [161.8, <><Board title="Works at night and in cloud"><Clepsydra x={960} y={920} s={1} level={0.6} /><circle cx={360} cy={420} r={90} fill="#F3EED8" {...out} /><Cloud x={620} y={430} s={0.8} color="#C9CED4" /><Check x={1500} y={420} at={16} /></Board></>],
  [164.8, <><Drain a={0.6} b={0.6} frozen /><Tag t="But water freezes" /></>],
  [167.8, <Board title="Pressure changes the drip"><Clepsydra x={600} y={920} s={0.85} level={0.95} /><Clepsydra x={1320} y={920} s={0.85} level={0.12} /><Txt x={600} y={1000} size={56}>Full: faster</Txt><Txt x={1320} y={1000} size={56}>Low: slower</Txt></Board>],
  [172.6, <><Drain a={0.9} b={0.3} float title="Floats and gears" /></>],
  [176.8, <><Drain a={0.5} b={0.45} float><Folk x={1400} y={980} s={1} who="greek" pose="poke" expr="worry" flip /></Drain><Tag t="...and constant upkeep" /></>],
  [179.8, <><Noon towns={[["Athens", 760], ["Next town", 1180]]} a={900} b={1000} /><Tag t="Keeps time, can't share it" /></>],
  // FIRE AND SAND
  [184.6, <><Study from={[960, 540, 1.02]} to={[960, 560, 1.1]}><Folk x={700} y={860} s={0.9} who="hanMan" pose="hold" /></Study><Tag t="Other cultures tried fire" /></>],
  [187.8, <><Burn a={0.1} b={0.18} from={[960, 640, 1.2]} to={[960, 640, 1.3]} /><Tag t="China: incense clocks" /></>],
  [191.4, <><Burn a={0.2} b={0.26} from={[860, 700, 2]} to={[900, 700, 2.1]} /><Tag t="Threads and metal balls" /></>],
  [195.0, <><Burn a={0.28} b={0.4} from={[760, 700, 1.8]} to={[760, 700, 1.9]} /><Sfx name="strike" at={60} volume={0.4} /></>],
  [198.8, <><Burn a={0.42} b={0.5} from={[960, 640, 1.1]} /><Big t={"An alarm clock\n*made of smoke*"} size={120} /></>],
  [202.2, <><Wessex burn={0.15} from={[960, 560, 1.02]} to={[1000, 560, 1.1]}><Folk x={940} y={900} s={0.9} who="king" pose="hold" /></Wessex><Tag t="King Alfred the Great" sub="England, 800s" /></>],
  [205.8, <><Wessex burn={0.35} lantern from={[1120, 520, 2]} to={[1120, 520, 2.15]} /><Tag t="Candles marked with lines" /></>],
  [208.8, <Asser />],
  [211.8, <><Board><Meter x={960} y={560} v={0.4} label="Can we check it?" /></Board><Stamp t="A lovely detail" at={40} y={860} size={90} color={T.teal} /></>],
  [214.8, <><Pour a={0.6} b={0.5} from={[960, 560, 1.02]} to={[960, 560, 1.08]}><Folk x={1000} y={1000} s={0.9} who="sailor" pose="hold" /></Pour><Tag t="At sea: the sandglass" /></>],
  [217.8, <><Pour a={0.25} b={0} turn from={[670, 520, 2.2]} to={[670, 520, 2.3]} /><Tag t="Half an hour... turn!" /></>],
  [220.8, <><Pour a={1} b={0.9} bell={1} from={[1000, 560, 1.2]} to={[1000, 560, 1.3]}><Folk x={1100} y={1000} s={0.9} who="sailor" pose="up" /></Pour><Sfx name="ding" at={10} volume={0.35} /><Tag t="...and ring the bell" /></>],
  [224.6, <><Pour a={0.3} b={0} from={[800, 700, 1.4]} to={[800, 700, 1.5]}><Folk x={980} y={1010} s={0.9} who="sailor" pose="sit" expr="sleep" /></Pour><Tag t="Miss a turn..." /></>],
  [227.8, <><Board title="...and the count drifts"><Face x={960} y={580} r={240} h={4} m={0} spin={0.25} /></Board></>],
  [231.0, <Tools labels={["Watched", "Refilled", "Tended", "Flipped"]} title="Local and human" />],
  [235.0, <><Tools labels={["Watched", "Refilled", "Tended", "Flipped"]} n={4} /><Big t={"Someone always\n*had to tend it*"} size={110} /></>],
  [238.4, <Tools checks title="Good enough for daily life" />],
  [241.6, <><Noon towns={[["Your town", 960]]} a={600} b={1300} /><Tag t="...but only local time" /></>],
  [245.0, <><Garden place="square" sun={0.5} from={[960, 700, 1.6]} to={[960, 720, 1.8]} /><Tag t="Your sundial, your sun" /></>],
  // THE FLIP
  [248.8, <><Noon towns={[["A", 500], ["B", 960], ["C", 1420]]} a={300} b={1600} /><Big t={"*The flip*"} size={150} /></>],
  [251.8, <Board title="Disagreeing clocks..."><Txt x={960} y={600} size={100} fill={T.red}>weren't the problem</Txt></Board>],
  [254.8, <><Noon towns={[["Town A", 600], ["Town B", 1320]]} a={500} b={1420} /><Tag t="Different noon: perfectly useful" /></>],
  [258.2, <><Line what="train" mood="sepia" /><Tag t="Then machines shrank distance" /></>],
  // MEDIEVAL BELLS
  [262.2, <><Fields from={[960, 600, 1.05]} to={[960, 600, 1.12]}><Folk x={600} y={920} s={0.9} who="peasant" pose="hold" /><Folk x={1200} y={940} s={0.9} who="servant" pose="walk" flip /></Fields><Tag t="A medieval village" /></>],
  [265.2, <><Fields from={[960, 700, 1.3]}><Folk x={960} y={940} s={0.9} who="peasant" pose="shrug" /></Fields><Big t={"No trains.\n*No video calls.*"} size={120} /></>],
  [268.4, <Tasks n={3} />],
  [271.6, <><Fields ring from={[1450, 420, 2]} to={[1450, 420, 2.2]} /><Sfx name="ding" at={8} volume={0.35} /><Tag t="The church took care of that" /></>],
  [274.6, <><Abbey from={[960, 540, 1.02]} to={[960, 540, 1.1]} /><Tag t="Medieval monasteries" /></>],
  [278.4, <><Abbey from={[960, 800, 1.5]} to={[1000, 800, 1.6]}><Folk x={800} y={1040} s={0.8} who="monk" pose="hold" /><Folk x={1150} y={1040} s={0.8} who="monk" pose="walk" expr="sleep" seed={3} flip /></Abbey><Tag t="Prayers through day and night" /></>],
  [282.6, <><Abbey bell={1} from={[960, 260, 2.2]} to={[960, 260, 2.4]} /><Sfx name="ding" at={6} volume={0.35} /><Tag t="Bells rang to call them" /></>],
  [286.0, <><Fields ring from={[960, 700, 1.15]} to={[960, 680, 1.2]}><Folk x={700} y={920} s={0.9} who="peasant" pose="point" /><Folk x={1100} y={930} s={0.9} who="servant" pose="up" flip /></Fields><Tag t="The fields heard them too" /></>],
  [289.4, <><Abbey day from={[960, 540, 1.05]} to={[960, 540, 1.1]} /><Tag t="Many historians think..." /></>],
  [292.4, <Board title="A link many historians suggest"><Timeline stops={[["Prayer times", "monks need bells"], ["Late 1200s", "mechanical clocks"]]} /></Board>],
  [295.4, <><Tower from={[960, 540, 1.02]} to={[960, 560, 1.1]} /><Tag t="Late 1200s" sub="the first mechanical clocks" /></>],
  [299.2, <><Tower strike from={[960, 260, 1.7]} to={[960, 260, 1.9]} /><Sfx name="ding" at={6} volume={0.3} /><Tag t="No face. Just a bell." /></>],
  [302.6, <Board title="Old words for bell"><Words /></Board>],
  [305.6, <><Board title="clock = bell?"><Bell x={960} y={300} s={1.6} swing={0.4} /></Board><Stamp t="Probably" at={20} y={820} size={110} color={T.teal} /></>],
  // RAILWAYS
  [308.6, <><Season a={0.5} b={0.5} title="Mechanical clocks: equal hours" /></>],
  [311.8, <><Square h={12} m={0} market={false} from={[960, 400, 1.3]} to={[960, 420, 1.4]} /><Tag t="Each town set its clock by its own sun" /></>],
  [315.0, <Noon towns={BRISTOL} a={1100} b={800} perPx={0.024} />],
  [319.0, <><Noon towns={BRISTOL} a={760} b={760} perPx={0.024} from={[970, 440, 1.6]} to={[970, 440, 1.7]} /><Tag t="London's noon: about 10 minutes earlier" /></>],
  [322.6, <><Line what="horse" mood="day" /><Tag t="Two days by horse" sub="who'd notice 10 minutes?" /></>],
  [326.4, <><Line what="train" /><Big t={"Then came\n*the railways*"} size={130} /></>],
  [329.8, <Split a={<Line what="train" from={[800, 700, 1.2]} />} b={<Line what="horse" mood="day" from={[900, 700, 1.2]} />} />],
  [333.0, <><Board title="One timetable, many clocks"><Timetable rows={[["London", "9:00"], ["Reading", "9:55"], ["Swindon", "11:20"], ["Bristol", "12:40"]]} hi={3} x={700} /><Face x={1440} y={560} r={150} h={12} m={30} /><Txt x={1440} y={780} size={44}>Bristol's own clock</Txt></Board></>],
  [337.4, <><Arrive a={1} b={0.6} h={10} m={4} from={[960, 640, 1.2]} to={[960, 640, 1.3]}><Folk x={700} y={830} s={0.85} who="gent" pose="shrug" expr="worry" /></Arrive><Tag t="Missed connections" /></>],
  [341.4, <><Station h={10} m={0} from={[960, 560, 1.15]} to={[960, 520, 1.25]}><Folk x={700} y={830} s={0.85} who="railman" pose="point" /></Station><Tag t="Railways needed one shared clock" /></>],
  [345.2, <Split a={<Station h={10} m={0} from={[960, 420, 2.4]} />} b={<Square h={9} m={50} from={[960, 340, 2.4]} />} litA={0} litB={0} />],
  [349.0, <><Station h={10} m={0} from={[960, 560, 1.05]} to={[960, 560, 1.12]}><Folk x={700} y={830} s={0.85} who="railman" /></Station><Tag t="1840: Great Western Railway" sub="London time at its stations" /></>],
  [352.6, <><Noon towns={[["London", 1400], ["Reading", 1160], ["Swindon", 880], ["Bristol", 620]]} a={1400} b={1400} perPx={0} /><Tag t="Other companies followed" /></>],
  [356.0, <><Arrive a={0} b={1} h={10} m={0} from={[960, 640, 1.1]} to={[960, 640, 1.15]}><Folk x={600} y={830} s={0.85} who="lady1840" pose="wave" /></Arrive><Tag t="A minute now meant a train" /></>],
  [359.6, <><Arrive a={1} b={0.3} h={10} m={1} from={[960, 640, 1.2]} to={[1100, 640, 1.3]}><Folk x={500} y={830} s={0.85} who="gent" pose="walk" expr="shock" /></Arrive><Tag t="Platform. Ticket. Departure." /></>],
  [363.2, <><Station h={10} m={0} from={[960, 420, 1.8]} to={[960, 420, 2]} /><Big t={'"Railway time"'} size={140} y={760} /></>],
  [366.6, <><Square h={10} m={0} two={10} from={[960, 500, 1.1]} to={[960, 460, 1.2]} /><Tag t="Some towns refused" /></>],
  [370.0, <><Square h={10} m={0} two={10} from={[960, 340, 3]} to={[960, 340, 3.2]} /><Tag t="Two minute hands" sub="local time and railway time" /></>],
  // AMERICA, 1883
  [373.2, <ZoneShot a={0} b={0} title="America: even messier" />],
  [376.6, <><ZoneShot a={0} b={0} from={[900, 520, 1.6]} to={[1000, 520, 1.7]} /><Tag t="Dozens of local times" /></>],
  [380.4, <><ZoneShot a={0} b={1} title="18 November 1883" /><Tag t="A handful of standard zones" y={950} /></>],
  [384.4, <><Main h={12} m={0} from={[960, 600, 1.3]} to={[960, 560, 1.4]}><Folk x={880} y={900} s={0.85} who="yank" pose="up" /><Folk x={1180} y={910} s={0.8} who="lady1840" flip /></Main><Tag t="Clocks stopped or reset at midday" /></>],
  [388.0, <><Main h={11} m={50} spin={0.12} from={[960, 400, 1.8]} to={[960, 380, 1.9]}><Sun x={1500} y={120} r={60} /></Main><Tag t="Noon by the sun..." /></>],
  [391.2, <><Main h={12} m={0} from={[960, 540, 1.1]} to={[960, 540, 1.2]} /><Big t={'"The day of\n*two noons*"'} size={130} delay={40} /></>],
  [395.6, <><Garden place="temple" sun={0.5} from={[960, 400, 1.3]}><Cross x={960} y={300} r={140} at={20} /></Garden><Tag t="Not decided by the sun..." /></>],
  [398.6, <><Board title="...but by train timetables"><Timetable rows={[["London", "9:00"], ["Reading", "9:55"], ["Swindon", "11:00"]]} hi={-1} /></Board></>],
  [401.6, <Board><Meter x={960} y={560} v={0.5} label="Did everyone agree at once?" /></Board>],
  [404.6, <Board title="It took decades"><Timeline stops={[["1840", "railway time"], ["1880", "one time by law in Britain"]]} hi={1} /></Board>],
  [407.6, <><ZoneShot a={1} b={1} /><Tag t="Some US cities held out for years" /></>],
  [410.8, <><Main h={12} m={0} from={[960, 640, 1.3]} to={[960, 640, 1.4]}><Folk x={760} y={900} s={0.85} who="yank" pose="point" talk /><Folk x={1160} y={910} s={0.85} who="lady1840" pose="shrug" flip /></Main><Tag t="People had to be talked into it" /></>],
  // WHAT "ACCURATE" MEANS
  [414.6, <Board><Txt x={960} y={520} size={160} fill={T.red}>{'"Accurate"?'}</Txt><Txt x={960} y={680} size={60}>accurate to what?</Txt></Board>],
  [417.6, <Split a={<Garden place="garden" sun={0.5} from={[960, 700, 1.6]} />} b={<Station h={11} m={50} from={[960, 420, 2.4]} />} />],
  [421.6, <Split a={<Square h={10} m={10} from={[960, 340, 2.2]} />} b={<Line what="train" from={[900, 700, 1.3]} />} />],
  [426.4, <Rule />],
  [430.8, <Adopt n={3} />],
  [435.0, <><Today from={[960, 560, 1.02]} to={[960, 560, 1.08]}><Folk x={500} y={1000} s={1} who="modern" pose="walk" /><Folk x={960} y={1000} s={1} who="modernW" pose="hold" /><Folk x={1420} y={1000} s={1} who="jMan" pose="walk" flip /></Today><Tag t="Daily life runs on it" /></>],
  // TODAY
  [438.2, <><Lab from={[960, 540, 1.02]} to={[960, 540, 1.08]} /><Tag t="Today: atomic clocks" /></>],
  [441.6, <><Lab from={[960, 300, 1.8]} to={[960, 300, 1.9]} /><Tag t="Less than 1 second" sub="in millions of years" /></>],
  [444.8, <><Today t="10:02" from={[960, 640, 1.2]} to={[960, 640, 1.3]}><Folk x={960} y={1000} s={1.1} who="modern" pose="walk" expr="worry" /></Today><Tag t="30 seconds late? Noticed." right /></>],
  [448.2, <><Garden place="garden" sun={0.3} from={[960, 640, 1.2]} to={[960, 640, 1.3]}><Folk x={1300} y={980} s={0.85} who="worker" pose="shrug" flip /></Garden><Tag t="A Roman farmer" /></>],
  [451.8, <Season a={0} b={0} wave title="Stretchy hours" />],
  [454.8, <><Abbey bell={1} from={[960, 700, 1.3]} to={[960, 700, 1.4]}><Folk x={960} y={1040} s={0.8} who="monk" pose="hold" /></Abbey><Tag t="A monk listening for a bell" /></>],
  [458.0, <><Station h={10} m={0} from={[960, 600, 1.1]} to={[960, 600, 1.2]}><Folk x={700} y={830} s={0.85} who="gent" pose="hold" item={<Watch x={0} y={0} s={0.4} />} /></Station><Tag t="A passenger in 1840" sub="trusting the railway clock" /></>],
  [461.6, <Today from={[960, 640, 1.2]} to={[960, 640, 1.3]}><Phone x={960} y={720} s={1.05} /></Today>],
  [464.8, <><Today from={[960, 540, 1]} to={[960, 540, 1.06]} /><Big t={"Not the sun's time:\n*an agreement*"} size={120} /></>],
  [467.8, <><Line what="train" /><Big t={"...made for\n*trains*"} size={140} /></>],
  [470.8, <Ask />],
  [474.6, <Ask picks />],
  [477.6, <NextUp />],
];

const OUTRO_SCENES = [0, 25, 61, 101, 132].map((i) => CUTS[i][1]);

const AMB: [number, number, "river" | "water" | "wind" | "fire" | "clock", number][] = [
  [12.6, 30, "clock", 0.08],
  [62.6, 89.8, "wind", 0.08],
  [131.4, 184.6, "water", 0.1],
  [184.6, 214.8, "fire", 0.06],
  [214.8, 231, "wind", 0.1],
  [295.4, 305.6, "clock", 0.1],
  [326.4, 366.6, "clock", 0.06],
  [438.2, 448.2, "clock", 0.08],
];

export const ClocksEpisode: React.FC = () => (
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
      <Outro next={["Before toilet paper,", "what did people use?"]} scenes={OUTRO_SCENES} />
    </Sequence>
    <Audio src={staticFile("tt06/voiceover.mp3")} />
    <Captions cues={CUES} />
  </AbsoluteFill>
);

