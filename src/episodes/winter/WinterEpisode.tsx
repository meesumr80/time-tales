import React from "react";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Sfx } from "../../components/sfx";
import { ease } from "../../lib/anim";
import { Big, Captions, out, Stamp, T, Tag } from "../../timetales/kit";
import { Expr, Folk, Who } from "../../timetales/Folk";
import { BedFront, Board, ModernBedroom, Split, Thermostat, Txt } from "../castles/sets";
import { Heads, Timeline } from "../colosseum/sets";
import { Certificate, RomanBath } from "../hair/sets";
import { Woodpile } from "../paper/sets";
import { Outro, OUTRO_FRAMES } from "../../timetales/Outro";
import { CUES } from "./captions";
import { Brush, Chamber, Dung, HearthRow, HeatHouse, HotBrick, HouseCut, Inglenook, Longhouse, Moor, Peat, PeatBank, Roundhouse, Ruins, Settle, SettleBench, Seventies, StoneBottle, Village, Villa, WarmingPan } from "./sets";

const FPS = 30;
const CONTENT_END = Math.round(519.4 * FPS);
export const WINTER_DURATION = CONTENT_END + OUTRO_FRAMES;

/* ---------- helpers ---------- */

const useLerp = (a: number, b: number, d = 60, at = 0) => {
  const f = useCurrentFrame();
  return interpolate(f, [at, at + d], [a, b], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
};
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

const List: React.FC<{ title: string; items: string[]; n: number; fresh?: number }> = ({ title, items, n, fresh = 1 }) => {
  const f = useCurrentFrame();
  return (
    <Board title={title}>
      {items.slice(0, n).map((t, i) => {
        const at = i >= n - fresh ? 6 + (i - (n - fresh)) * 10 : 0;
        const k = i >= n - fresh ? ease(f, at, 14) : 1;
        return (
          <g key={t} opacity={k} transform={`translate(${(1 - k) * 60} 0)`}>
            <rect x={410} y={220 + i * 150} width={1100} height={116} rx={58} fill={T.paper} {...out} />
            <Txt x={1000} y={296 + i * 150} size={54}>{t}</Txt>
            <Check x={510} y={284 + i * 150} at={at + 8} />
          </g>
        );
      })}
    </Board>
  );
};

const Cards: React.FC<{ a: string; b: string; title?: string; ca?: number; cb?: number; gold?: 0 | 1 }> = ({ a, b, title, ca, cb, gold }) => {
  const f = useCurrentFrame();
  return (
    <Board title={title}>
      {[a, b].map((t, i) => (
        <g key={i} opacity={ease(f, 4 + i * 16, 12)}>
          <rect x={260 + i * 780} y={320} width={620} height={380} rx={30} fill={gold === i ? T.gold : T.paper} {...out} />
          {t.split("\n").map((l, j) => <Txt key={j} x={570 + i * 780} y={530 + j * 70 - (t.split("\n").length - 1) * 35} size={58}>{l}</Txt>)}
          {(i ? cb : ca) !== undefined ? <Cross x={570 + i * 780} y={510} r={150} at={(i ? cb : ca) as number} /> : null}
        </g>
      ))}
    </Board>
  );
};

const Tiles: React.FC<{ title?: string; items: string[]; w?: number }> = ({ title, items, w = 340 }) => {
  const f = useCurrentFrame();
  const gap = Math.min(w + 40, 1700 / items.length);
  return (
    <Board title={title}>
      {items.map((t, i) => {
        const a = ease(f, 4 + i * 7, 12);
        return (
          <g key={i} opacity={a} transform={`translate(${960 + (i - (items.length - 1) / 2) * gap} ${560 + (1 - a) * 40})`}>
            <rect x={-(gap - 40) / 2} y={-150} width={gap - 40} height={300} rx={30} fill={T.paper} {...out} />
            {t.split("\n").map((l, j) => <Txt key={j} x={0} y={20 + j * 64 - (t.split("\n").length - 1) * 32} size={Math.min(58, gap / 5.4)}>{l}</Txt>)}
          </g>
        );
      })}
    </Board>
  );
};

const Two: React.FC<{ title?: string; a: string; b: string; ya?: number }> = ({ title, a, b, ya = 520 }) => (
  <Board title={title}>
    <Txt x={960} y={ya} size={96}>{a}</Txt>
    <Txt x={960} y={ya + 140} size={110} fill={T.red}>{b}</Txt>
  </Board>
);

/** A family bed in the cold chamber. */
const FAM: Who[] = ["farmer", "farmW", "child", "peasant", "servant"];
const Bed: React.FC<{ n?: number; expr?: Expr | Expr[]; frost?: number; from?: [number, number, number]; to?: [number, number, number]; blanket?: string; children?: React.ReactNode; mood?: "night" | "dark" | "cold" }> = ({ n = 4, expr = "sleep", frost = 0.6, from = [960, 560, 1], to, blanket = "#7A5A44", children, mood }) => (
  <Chamber frost={frost} from={from} to={to} mood={mood}>
    <BedFront x={520} y={560} w={880} heads={FAM.slice(0, n).map((who, i) => ({ who, expr: Array.isArray(expr) ? expr[i % expr.length] : expr }))} blanket={blanket} hs={1} frame="#6A4A2A" />
    {children}
  </Chamber>
);

const NextUp: React.FC = () => (
  <Board>
    <Txt x={960} y={420} size={70} fill="#6A5A44">Next time</Txt>
    <Txt x={960} y={560} size={110}>How did people see</Txt>
    <Txt x={960} y={690} size={110} fill={T.red}>before glasses?</Txt>
  </Board>
);

const pan = <WarmingPan x={960} y={560} s={1.5} glow={1} />;

/* ---------- the shots: [start second, shot], every shot 3–5 s ---------- */

export const CUTS: [number, React.ReactNode][] = [
  // HOOK — the cows, Dartmoor, the thermostat
  [0, <><Longhouse family={false} from={[1420, 560, 1.7]} to={[1380, 560, 1.6]} /><Tag t="Tonight's bedroom..." delay={8} /></>],
  [3.0, <><Longhouse from={[960, 560, 1.02]} to={[960, 560, 1.08]} /><Stamp t="On purpose" at={40} y={300} size={110} /></>],
  [6.2, <><Moor from={[960, 540, 1]} to={[960, 560, 1.06]} /><Tag t="January, around 1400" /></>],
  [9.4, <><Moor from={[960, 640, 1.3]} to={[960, 640, 1.4]} /><Tag t="Dartmoor" sub="south-west England" /></>],
  [12.8, <><Moor from={[1200, 420, 1.5]} to={[1320, 400, 1.6]} sleet={1.5} /><Tag t="Wind on the moor, sleet on the roof" /></>],
  [17.2, <><Longhouse cows={0} family={false} level={0.7} smoke={1} mood="dark" from={[760, 380, 1.4]} to={[760, 520, 1.3]} /><Tag t="Inside: dark and smoky" /></>],
  [20.6, <><Longhouse cows={0} from={[760, 800, 1.8]} to={[760, 780, 1.6]} /><Tag t="A fire in the middle of the floor" /></>],
  [23.6, <><Longhouse from={[1100, 600, 1.4]} to={[1450, 580, 1.6]} /><Tag t="...past a low wall..." /></>],
  [27.4, <><Longhouse family={false} from={[1420, 540, 2]} to={[1400, 520, 2.15]} /><Big t={"They live\n*here too*"} size={130} /></>],
  [30.4, <Tiles title="Five tricks for winter" items={["?", "?", "?", "?", "Cows"]} w={300} />],
  [33.5, <><Thermostat from={[960, 500, 1.05]} to={[960, 500, 1.15]} /><Tag t="Today: tap the thermostat" /></>],
  [36.6, <><ModernBedroom expr="smile" from={[1200, 600, 1.2]} to={[1100, 580, 1.1]} /><Tag t="Every room warm" /></>],
  [39.6, <><Thermostat off from={[960, 500, 1.1]} to={[960, 500, 1.05]} mood="cold" /><Big t={"They had\n*none* of that"} size={130} /></>],
  // THE MYTH
  [42.8, <Two title="The usual story" a="Before central heating," b="everyone just froze" />],
  [46.1, <><Bed n={3} expr="cold" frost={1} from={[960, 540, 1.05]} to={[960, 560, 1.12]} /><Tag t="Cold houses, cold beds..." sub="misery until spring?" /></>],
  [50.4, <><Moor sleet={2} from={[960, 540, 1.1]} to={[960, 540, 1.05]} /><Big t={"Winter was *hard*"} size={140} /></>],
  [53.4, <><Inglenook from={[960, 640, 1.05]} to={[960, 660, 1.12]} /><Tag t="But: a whole toolkit of tricks" /></>],
  [56.6, <><Settle from={[960, 600, 1.1]} to={[1000, 600, 1.16]} /><Tag t="...some surprisingly smart" /></>],
  [59.7, <><Villa from={[960, 600, 1.05]} to={[960, 620, 1.1]} /><Big t={"An even\n*bigger* surprise"} size={120} /></>],
  [62.9, <><Villa from={[960, 760, 1.4]} to={[960, 760, 1.5]} /><Tag t="Britain had central heating..." sub="...then lost it for over 1,000 years" /></>],
  [66.8, <><Moor from={[960, 560, 1.15]} to={[960, 560, 1.22]} /><Big t={"How did people\nsurvive *winter*?"} size={120} /></>],
  [71.2, <Board title="Something to wait for"><Txt x={960} y={560} size={96}>Who had central heating</Txt><Txt x={960} y={690} size={110} fill={T.red}>in Britain first?</Txt><Q x={1560} y={420} at={20} size={140} /></Board>],
  [75.4, <Board title="Something to wait for"><Txt x={960} y={600} size={110} fill={T.red}>...and why did it vanish?</Txt><Q x={1560} y={420} at={6} size={140} /></Board>],
  // THE FIRE
  [79.0, <><Longhouse cows={0} from={[760, 760, 1.3]} to={[760, 760, 1.4]} /><Big t={"First,\nthe *fire*"} size={140} /></>],
  [82.3, <><Longhouse cows={0} from={[760, 560, 1]} to={[760, 560, 1.06]} /><Tag t="Middle Ages: one fire" sub="right in the middle of the room" /></>],
  [86.5, <><Longhouse cows={0} smoke={0.7} from={[760, 300, 1.6]} to={[760, 200, 1.7]} /><Tag t="Smoke out through the thatch..." /></>],
  [89.5, <><Longhouse cows={0} smoke={0.55} from={[760, 140, 2.2]} to={[760, 110, 2.4]} /><Tag t="...or a hole in the roof" /></>],
  [92.5, <Board title="One warm spot, a lot of smoke"><HouseCut rooms={1} /></Board>],
  [96.0, <><Longhouse cows={0} smoke={1} from={[760, 600, 1.2]} to={[760, 600, 1.28]} /><Tag t="Everything smelled of smoke" /></>],
  [99.0, <><Longhouse cows={0} smoke={0.6} black from={[960, 200, 1.6]} to={[960, 260, 1.5]} /><Tag t="Black beams, stinging eyes" /></>],
  [102.2, <><Longhouse cows={0} pot from={[760, 720, 1.5]} to={[760, 720, 1.6]} /><Tag t="Warmth, light, and dinner" /></>],
  // FUEL
  [105.2, <><Longhouse cows={0} level={0.45} from={[760, 860, 2]} to={[760, 860, 2.15]} /><Tag t="Someone had to feed it" /></>],
  [108.4, <Board title="Wood was for building, so..."><Peat x={460} y={720} s={1.5} n={4} /><Brush x={960} y={640} s={1.6} /><Dung x={1460} y={640} s={2.4} /><Txt x={460} y={840} size={60}>peat</Txt><Txt x={960} y={840} size={60}>brushwood</Txt><Txt x={1460} y={840} size={60}>dried dung</Txt></Board>],
  [112.0, <><PeatBank from={[960, 600, 1.05]} to={[1000, 620, 1.12]} /><Tag t="Gathered before the first frost" /></>],
  [115.0, <Cards a={"Warmth:\na daily task"} b={"Set a dial\nand forget"} gold={0} cb={36} />],
  [119.2, <Board title="Wood belonged to the lord"><Folk x={640} y={940} s={1.1} who="lord" pose="point" /><Woodpile x={1300} y={860} n={5} s={1.2} /></Board>],
  [123.4, <><Board title="Strict rules on who took it"><Folk x={640} y={940} s={1.1} who="lord" pose="point" expr="worry" /><Folk x={1300} y={940} s={1.05} who="peasant" pose="shrug" expr="worry" flip seed={3} /></Board></>],
  [126.8, <><PeatBank from={[1300, 700, 1.5]} to={[1260, 700, 1.6]}><Folk x={800} y={930} s={0.9} who="servant" pose="poke" seed={2} /></PeatBank><Tag t="Peat: cut from the moors, dried in stacks" /></>],
  [130.8, <><PeatBank dung from={[1500, 940, 1.9]} to={[1500, 940, 2]} /><Tag t="...or dried dung" /></>],
  // CHIMNEYS
  [133.8, <><Village chim={0} from={[960, 600, 1.05]} to={[960, 600, 1.1]} /><Tag t="Over time: chimneys" /></>],
  [137.0, <Board title="William Harrison, 1570s"><Folk x={640} y={940} s={1.15} who="scholar" pose="hold" /><Txt x={1280} y={520} size={64}>an English writer</Txt><Txt x={1280} y={620} size={64} fill={T.red}>noticed a change</Txt></Board>],
  [140.2, <><Village chim={0} from={[960, 560, 1.2]} to={[960, 560, 1.26]} /><Tag t="Old men remembered: hardly any chimneys" /></>],
  [143.4, <><Lerp d={40} r={(k) => <Village chim={Math.ceil(k * 5)} from={[960, 540, 1.05]} to={[960, 540, 1]} />} /><Tag t="Now: everywhere" /></>],
  [146.4, <Board title="Smoke goes outside"><HouseCut rooms={2} /></Board>],
  [149.6, <><Lerp d={40} at={10} r={(k) => <Board title="Close a door, heat one room"><HouseCut rooms={2} door={1 - k} /></Board>} /></>],
  [153.9, <Tiles title="It still needed" items={["Fuel", "Money"]} w={500} />],
  // THE INGLENOOK
  [157.4, <><Inglenook people={false} from={[960, 640, 1.2]} to={[960, 640, 1.1]} /><Tag t="The fire moved to the wall" /></>],
  [160.6, <><Inglenook from={[960, 620, 1]} to={[960, 640, 1.06]} /><Tag t="Room to sit inside it" /></>],
  [164.0, <><Inglenook from={[560, 720, 2]} to={[600, 720, 2.1]} /><Tag t="Benches beside the flames" /></>],
  [167.0, <><Inglenook from={[960, 600, 1.1]} to={[960, 600, 1.16]} /><Big t={"The *inglenook*"} size={140} /></>],
  // THE SETTLE
  [170.0, <><Settle people={false} block={0} from={[960, 600, 1.05]} to={[900, 620, 1.15]} /><Tag t="Across the room: the settle" delay={30} /></>],
  [173.0, <><Settle people={false} block={0} from={[880, 620, 1.7]} to={[880, 620, 1.8]} /><Tag t="A bench with a tall, solid back" /></>],
  [176.6, <><Lerp d={50} at={20} r={(k) => <Settle people={false} block={k} from={[700, 600, 1.1]} to={[760, 600, 1.15]} />} /><Tag t="Back to the door: draught blocked" /></>],
  [180.8, <><Settle from={[1100, 640, 1.4]} to={[1100, 640, 1.5]} /><Big t={"A wall\nyou can *move*"} size={130} /></>],
  // THE HEARTH TAX
  [183.9, <Board title="1662: a tax on fireplaces"><Certificate x={960} y={580} s={1.2} title="HEARTH TAX" year="1662" /></Board>],
  [187.0, <><Lerp d={50} at={10} r={(k) => <Board title="Each hearth counted"><HearthRow n={3} counted={Math.ceil(k * 3)} /></Board>} /></>],
  [190.6, <Board title="Blocked up to pay less"><HearthRow n={3} blocked={[2]} counted={2} /></Board>],
  [193.6, <><Board from={[960, 600, 1.3]} to={[960, 600, 1.38]}><Certificate x={960} y={580} s={1.2} title="HEARTH TAX" year="1662" /></Board><Big t={"Warmth: *countable*\nand *taxable*"} size={110} /></>],
  [196.9, <Board title="Block one, avoid the charge..."><HearthRow n={3} blocked={[1, 2]} counted={1} /></Board>],
  [199.9, <><Board title="Block one, avoid the charge..."><HearthRow n={3} blocked={[1, 2]} counted={1} /></Board><Tag t="...but fewer places for a fire" y={880} /></>],
  [202.9, <Tiles title="Heating was tied to" items={["Housing", "Income"]} w={500} />],
  [205.9, <Cards a={"Extra\nhearths"} b={"More fuel,\nmore upkeep"} gold={1} />],
  // THE BED
  [208.9, <><Chamber from={[960, 540, 1]} to={[960, 560, 1.06]} /><Tag t="A fire warms the room..." sub="...but the long, cold night?" /></>],
  [212.4, <><Bed n={0} from={[960, 560, 1.1]} to={[960, 560, 1.16]} /><Big t={"Then came\nthe *bed*"} size={130} /></>],
  [215.4, <Board title="The warming pan">{pan}</Board>],
  [218.4, <><Board title="The warming pan" from={[760, 560, 1.6]} to={[800, 560, 1.7]}>{pan}</Board><Tag t="A lid full of holes, a long handle" y={880} /></>],
  [221.9, <><Longhouse cows={0} family={false} level={0.5} from={[760, 860, 2.2]} to={[760, 860, 2.35]} /><Tag t="Filled with hot embers" /></>],
  [225.0, <><Bed n={0}><Lerp d={80} r={(k) => <WarmingPan x={700 + k * 500} y={500} s={0.9} rot={-8 + Math.sin(k * 12) * 4} glow={1} />} /></Bed><Tag t="Slid between the sheets" /></>],
  [228.0, <><Bed n={0} from={[960, 520, 1.4]} to={[960, 520, 1.5]}><WarmingPan x={1000} y={500} s={0.9} rot={-8} glow={1} /></Bed><Tag t="It took skill" /><Stamp t="Scorched!" at={50} y={720} size={110} /></>],
  [231.2, <Cards title="The warming pan" a={"A short burst\nof comfort"} b={"A heater all\nnight long"} gold={0} cb={40} />],
  [235.2, <><Chamber from={[960, 600, 1.1]} to={[960, 600, 1.16]}><BedFront x={520} y={560} w={880} heads={[]} blanket="#7A5A44" hs={1} frame="#6A4A2A" /><Folk x={1560} y={1000} s={1} who="servant" pose="point" flip /><WarmingPan x={1140} y={500} s={0.9} rot={-8} glow={1} /></Chamber><Tag t="Warm the sheets, take it out" /></>],
  [239.2, <Board title="A hot brick, wrapped in cloth"><HotBrick x={960} y={760} s={1.8} /></Board>],
  [242.6, <Cards title="It was easier to..." a={"Warm\nthe body"} b={"Heat a\ndraughty house"} gold={0} cb={40} />],
  [246.9, <Board title="Poorer families: a brick or a stone"><HotBrick x={620} y={760} s={1.4} /><HotBrick x={1300} y={760} s={1.4} stone /></Board>],
  [251.8, <Board title="1800s: hot water bottles"><StoneBottle x={960} y={820} s={1.8} /></Board>],
  [256.6, <><Bed n={2} from={[760, 520, 1.6]} to={[760, 520, 1.7]} /><Tag t="Woollen nightcaps and nightgowns" /></>],
  [259.8, <><Bed n={2} blanket="#5A6A4A" from={[960, 560, 1.15]} to={[960, 560, 1.22]} /><Tag t="Heavy blankets, straw mattresses" /></>],
  [264.6, <><Bed n={4} from={[960, 540, 1.3]} to={[960, 540, 1.36]} /><Big t={"And they slept\n*together*"} size={120} y={800} dim={0.3} /></>],
  [267.6, <><Bed n={5} from={[960, 560, 1.1]} to={[960, 560, 1.16]} /><Tag t="Several to a bed" /></>],
  [271.3, <><Bed n={5} from={[960, 520, 1.35]} to={[960, 520, 1.45]} /><Big t={"Another body:\na *free heater*"} size={110} y={820} dim={0.3} /></>],
  [274.6, <Tiles title="Sharing a bed saved" items={["Space", "Blankets", "Fuel"]} />],
  [277.7, <><Bed n={5} expr={["worry", "ok", "sleep", "worry", "flat"]} from={[960, 540, 1.2]} to={[960, 540, 1.26]} /><Tag t="Not automatically cosy" /></>],
  [280.7, <><Bed n={5} expr={["ok", "sleep", "worry", "sleep", "flat"]} from={[960, 520, 1.3]} to={[960, 520, 1.36]} /><Tag t="No privacy, different bedtimes" /></>],
  [283.7, <><Bed n={5} expr={["sleep", "smile", "sleep", "sleep", "smile"]} from={[960, 540, 1.15]} to={[960, 540, 1.2]} /><Tag t="But warm bodies held the heat" /></>],
  [288.0, <Cards title="The aim" a={"Warm people\nand bedding"} b={"Warm the\nwhole house"} gold={0} cb={40} />],
  // THE COWS
  [292.9, <><Longhouse from={[1480, 560, 1.5]} to={[1480, 560, 1.6]} /><Big t={"Back to\nthe *cows*"} size={130} /></>],
  [295.9, <><Longhouse from={[600, 600, 1.3]} to={[700, 600, 1.25]} /><Tag t="People at one end..." /></>],
  [298.9, <><Longhouse from={[1200, 560, 1.2]} to={[1500, 560, 1.3]} /><Tag t="...animals at the other" sub="all under one roof" /></>],
  [301.9, <><Longhouse heat from={[1100, 600, 1.15]} to={[1100, 600, 1.2]} /><Tag t="The cattle added warmth..." /></>],
  [304.9, <><Longhouse heat from={[960, 600, 1.05]} to={[900, 600, 1.1]} /><Tag t="...but they didn't replace the fire" /></>],
  [308.0, <><Longhouse family={false} from={[1450, 560, 1.9]} to={[1430, 560, 2]} /><Big t={"Yes, it *smelled*"} size={130} y={820} dim={0.25} /></>],
  [311.0, <><Moor from={[1340, 740, 1.6]} to={[1340, 740, 1.7]} /><Tag t="Safe from the cold, and from thieves" /></>],
  // RECAP
  [314.2, <List title="Getting through winter" items={["One fire", "A tall bench", "A hot brick", "A crowded bed", "Livestock indoors"]} n={2} fresh={2} />],
  [317.4, <List title="Getting through winter" items={["One fire", "A tall bench", "A hot brick", "A crowded bed", "Livestock indoors"]} n={5} fresh={3} />],
  // THE TWIST: ROMAN CENTRAL HEATING
  [320.9, <><Villa cut={0} from={[960, 540, 1.05]} to={[960, 540, 1.1]} /><Big t={"Now for\nthe *twist*"} size={140} /></>],
  [323.9, <Two title="About 2,000 years ago" a="Britain already had" b="central heating" />],
  [327.4, <><Villa cut={0} from={[960, 500, 1.15]} to={[960, 500, 1.22]}><Folk x={960} y={640} s={0.95} who="roman" pose="wave" expr="smile" /></Villa><Tag t="Roman Britain" sub="wealthy villas" /></>],
  [330.4, <Board title="It was called"><Txt x={960} y={600} size={170} fill={T.red}>hypocaust</Txt><Txt x={960} y={720} size={54} fill="#6A5A44">“heat from below”</Txt></Board>],
  [333.4, <><Lerp d={40} r={(k) => <Villa cut={k} air={false} from={[960, 760, 1.3]} to={[960, 760, 1.36]} />} /><Tag t="The floor sat on stacks of tiles" /></>],
  [336.8, <><Villa air={false} from={[760, 800, 1.9]} to={[760, 800, 2]} /><Tag t="An empty space below" /></>],
  [339.8, <><Villa from={[320, 800, 1.7]} to={[560, 800, 1.6]} /><Tag t="A furnace pushed hot air in" /></>],
  [343.2, <><Villa from={[960, 740, 1.25]} to={[960, 740, 1.3]} /><Tag t="The heat warmed the floor..." /></>],
  [346.2, <><Villa from={[1700, 420, 1.6]} to={[1700, 360, 1.7]} /><Tag t="...and rose through hollow wall tiles" /></>],
  [349.4, <><Villa from={[1200, 480, 1.3]} to={[1240, 480, 1.38]}><Folk x={960} y={640} s={0.95} who="roman" pose="shrug" expr="smile" /></Villa><Tag t="A warm floor while it snowed outside" /></>],
  [352.4, <><Ruins from={[960, 600, 1.05]} to={[960, 620, 1.1]}><Folk x={1600} y={720} s={0.7} who="tourist" pose="point" flip /></Ruins><Tag t="Villa sites in England today" /></>],
  [355.6, <><Ruins from={[700, 760, 1.7]} to={[760, 760, 1.8]} /><Tag t="Chedworth" sub="the tile stacks are still there" /></>],
  [359.6, <><Villa from={[1500, 480, 1.3]} to={[1600, 460, 1.4]} /><Tag t="Flues carried heat through the walls" /></>],
  [362.6, <><Villa stoker from={[340, 820, 1.8]} to={[360, 820, 1.9]} /><Tag t="The furnace was stoked from outside" /></>],
  [365.6, <><Villa from={[960, 520, 1.2]} to={[960, 520, 1.26]}><Folk x={960} y={640} s={0.95} who="emperor" pose="stand" expr="smile" /></Villa><Tag t="An impressive luxury" /></>],
  [368.6, <><Villa stoker mood="fire" from={[360, 860, 2]} to={[360, 860, 2.1]} /><Tag t="...but someone fed the fire" /></>],
  [371.6, <><Split a={<Villa from={[960, 520, 1.5]}><Folk x={960} y={640} s={0.95} who="emperor" pose="stand" expr="smile" /></Villa>} b={<div style={{ position: "absolute", inset: 0, transform: "translateX(480px)" }}><Villa stoker from={[436, 820, 2.2]} /></div>} litA={0} litB={30} /><Tag t="Same technology..." /></>],
  [375.0, <><Split a={<Villa from={[960, 520, 1.5]}><Folk x={960} y={640} s={0.95} who="emperor" pose="stand" expr="smile" /></Villa>} b={<div style={{ position: "absolute", inset: 0, transform: "translateX(480px)" }}><Villa stoker from={[436, 820, 2.2]} /></div>} /><Tag t="...very different lives" /></>],
  [378.0, <><RomanBath from={[960, 540, 1]} to={[960, 560, 1.06]} /><Tag t="Bathhouses: hot rooms, steam rooms" /></>],
  [382.2, <><Villa stoker mood="dark" from={[400, 820, 1.6]} to={[400, 820, 1.7]} /><Tag t="It took a lot of work" /></>],
  [385.4, <><Villa stoker mood="fire" from={[300, 860, 2.1]} to={[300, 860, 2.2]} /><Tag t="Fed all day long" /></>],
  [388.6, <><Villa stoker mood="dark" from={[360, 840, 1.8]} to={[340, 840, 1.9]} /><Tag t="Often, by an enslaved worker" /></>],
  [391.6, <Board title="...and huge amounts of wood"><Woodpile x={960} y={860} n={9} s={1.6} /></Board>],
  // DECLINE
  [394.8, <Board title="Around the year 410"><Timeline stops={[["AD 43", "Romans arrive"], ["AD 410", "Roman rule ends"]]} hi={1} /></Board>],
  [398.0, <><Ruins abandoned from={[960, 600, 1.05]} to={[960, 620, 1.1]} /><Tag t="Towns shrank, villas were abandoned" /></>],
  [401.6, <><Ruins abandoned from={[960, 760, 1.5]} to={[960, 760, 1.6]} /><Tag t="The skill and the money disappeared" /></>],
  [404.8, <Two title="Raised floors, heated flues..." a="the Roman system" b="became rare" />],
  [409.2, <Tiles title="A hypocaust needed" items={["Specialist\nbuilders", "Steady\nfuel", "Labour"]} w={460} />],
  [413.4, <><Ruins abandoned from={[1300, 700, 1.5]} to={[1260, 700, 1.6]} /><Tag t="As villas and towns changed..." /></>],
  [416.4, <><Ruins abandoned mood="night" from={[960, 640, 1.2]} to={[960, 640, 1.1]} /><Tag t="...it was harder to keep going" /></>],
  [419.4, <><Longhouse cows={0} from={[760, 620, 1.1]} to={[760, 620, 1.16]} /><Tag t="Hearths, stoves, room-by-room fires" /></>],
  // CENTRAL HEATING, MUCH LATER
  [423.4, <><Lerp d={60} at={10} r={(k) => <Board title="Central heating"><HeatHouse warm={Math.ceil(k * 4)} /></Board>} /></>],
  [427.0, <><Board title="Central heating" from={[960, 540, 1.05]} to={[960, 540, 1.1]}><HeatHouse warm={4} /></Board><Tag t="One boiler, pipes to every room" y={900} /></>],
  [430.0, <Two title="The 1900s" a="it spread slowly..." b="...and unevenly" />],
  [433.4, <><Split a={<Seventies />} b={<div style={{ position: "absolute", inset: 0, transform: "translateX(-480px)" }}><Seventies room="bedroom" /></div>} litA={0} litB={20} /><Tag t="A warm lounge, a freezing bedroom" /></>],
  [436.8, <Two title="Heat in every room" a="stayed costly" b="for a long time" />],
  [440.8, <><Seventies from={[960, 600, 1.05]} to={[960, 600, 1.1]}><Folk x={480} y={990} s={0.9} who="modern" pose="sit" expr="smile" /><Folk x={1490} y={990} s={0.9} who="modernW" pose="sit" expr="ok" flip seed={2} /></Seventies><Tag t="As late as the 1970s" /></>],
  [444.0, <><Seventies from={[960, 760, 1.7]} to={[960, 760, 1.8]} /><Tag t="One coal fire" /></>],
  [447.0, <><Seventies room="bedroom" from={[1490, 410, 1.7]} to={[1490, 410, 1.85]} /><Tag t="Ice on the INSIDE of the windows" /></>],
  // CHECKING THE STORY
  [450.0, <><Board title="Let's be fair"><Txt x={960} y={560} size={96}>Hypocausts were</Txt><Txt x={960} y={690} size={110} fill={T.red}>never for everyone</Txt></Board></>],
  [453.0, <><Split a={<Villa from={[960, 540, 1.2]} />} b={<RomanBath from={[960, 540, 1.2]} />} /><Tag t="Villas and bathhouses, not ordinary homes" /></>],
  [456.0, <Tiles title="Their decline followed changes in" items={["Settlement", "Wealth", "Fuel", "Upkeep"]} w={360} />],
  [460.0, <><Two title="It wasn't" a="a whole country" b="forgetting to keep warm" /><Stamp t="Myth" at={30} x={1560} y={300} size={90} /></>],
  [463.6, <><Roundhouse from={[960, 560, 1.05]} to={[960, 560, 1.1]} /><Tag t="Most people: simple roundhouses" /></>],
  [466.8, <><Roundhouse from={[960, 560, 1.5]} to={[960, 540, 1.6]} /><Tag t="One fire, like their medieval descendants" /></>],
  [470.6, <><Villa from={[960, 520, 1.2]} to={[960, 520, 1.26]}><Folk x={960} y={640} s={0.95} who="emperor" pose="stand" expr="smile" /></Villa><Stamp t="A luxury for the rich" at={12} y={860} size={90} /></>],
  // TODAY
  [474.6, <><Thermostat from={[960, 500, 1]} to={[960, 500, 1.06]} /><Tag t="Think how much has changed" /></>],
  [477.6, <><Board from={[960, 540, 1.05]} to={[960, 540, 1.1]}><HeatHouse warm={4} /></Board><Tag t="Every room, even the empty ones" /></>],
  [480.6, <><ModernBedroom expr="smile" from={[960, 860, 1.5]} to={[1000, 860, 1.6]} /><Tag t="Barefoot on a warm floor" /></>],
  [483.6, <><ModernBedroom expr="smile" from={[800, 640, 1.3]} to={[820, 640, 1.36]} /><Tag t="A warm bedroom before bed" /></>],
  [486.6, <Two title="Whole-room warmth" a="was once" b="a luxury" />],
  [489.6, <><Longhouse from={[960, 560, 1.05]} to={[960, 560, 1]} /><Tag t="Out of reach for centuries" /></>],
  [492.6, <><Thermostat from={[960, 480, 1.3]} to={[960, 480, 1.4]} /><Tag t="Next time you nudge the thermostat..." /></>],
  [495.6, <Board title="...remember"><WarmingPan x={600} y={560} s={1} glow={1} /><SettleBench x={1300} y={820} s={1} /><Txt x={600} y={840} size={50}>the warming pan</Txt><Txt x={1440} y={900} size={50}>the settle</Txt></Board>],
  [498.6, <><Longhouse family={false} from={[1460, 560, 1.7]} to={[1440, 560, 1.8]} /><Tag t="...and the cows, breathing" /></>],
  [501.8, <Two title="Every week" a="one everyday thing:" b="how did people manage?" />],
  [505.0, <Board title="How did people manage before..."><Heads list={["peasant", "roman", "edoMan", "georgeW", "modern"]} x={960} y={560} gap={300} s={1.1} /></Board>],
  [508.0, <><Split a={<Bed n={5} from={[960, 540, 1.3]} />} b={<Longhouse family={false} from={[1450, 560, 1.4]} />} litA={0} litB={60} /><Tag t="A bed with the whole family..." /></>],
  [511.4, <><Split a={<Bed n={5} from={[960, 540, 1.3]} />} b={<Longhouse family={false} from={[1450, 560, 1.4]} />} /><Big t={"...or next to\nthe *cows*?"} size={120} y={800} dim={0.2} /></>],
  [515.6, <NextUp />],
];

const OUTRO_SCENES = [
  <Longhouse key="a" from={[960, 560, 1.02]} />,
  <Moor key="b" from={[960, 600, 1.2]} />,
  <Inglenook key="c" from={[960, 640, 1.05]} />,
  <Villa key="d" from={[960, 700, 1.2]} />,
  <Bed key="e" n={5} from={[960, 540, 1.2]} />,
];

const AMB: [number, number, "river" | "water" | "wind" | "fire" | "clock", number][] = [
  [5.2, 17.2, "wind", 0.08],
  [17.2, 33.5, "fire", 0.07],
  [50.4, 53.4, "wind", 0.08],
  [79.0, 108.4, "fire", 0.06],
  [157.4, 183.9, "fire", 0.06],
  [221.9, 225.0, "fire", 0.06],
  [292.9, 311.0, "fire", 0.05],
  [311.0, 314.2, "wind", 0.08],
  [339.8, 349.4, "fire", 0.05],
  [362.6, 391.6, "fire", 0.05],
  [440.8, 447.0, "fire", 0.05],
  [463.6, 470.6, "wind", 0.06],
];

export const WinterEpisode: React.FC = () => (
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
      <Outro next={["How did people see", "before glasses?"]} scenes={OUTRO_SCENES} />
    </Sequence>
    <Audio src={staticFile("tt12/voiceover.mp3")} />
    <Captions cues={CUES} />
  </AbsoluteFill>
);


