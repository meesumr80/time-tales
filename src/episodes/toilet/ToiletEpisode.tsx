import React from "react";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Sfx } from "../../components/sfx";
import { ease } from "../../lib/anim";
import { Big, Captions, Count, out, Point, Stamp, T, Tag } from "../../timetales/kit";
import { Folk } from "../../timetales/Folk";
import { Board, Split, Txt } from "../castles/sets";
import { Heads, Meter, Scroll, Timeline } from "../colosseum/sets";
import { Study } from "../clocks/sets";
import { Outro, OUTRO_FRAMES } from "../../timetales/Outro";
import { CUES } from "./captions";
import { Ad, Aisle, Almanac, Bathroom, Chugi, Coast, Cob, Coin, Courtyard, Dig, Farm, Forest, Jug, Latrine, Leaf, Moss, NaraSite, Outhouse, P, Packet, Palace, PaperShop, Patent, PrintShop, RomanStreet, Roll, Seat, Shard, Sheet, Shop1857, Stack, Tersorium, Trolley } from "./sets";

const FPS = 30;
const CONTENT_END = Math.round(499.6 * FPS);
export const TOILET_DURATION = CONTENT_END + OUTRO_FRAMES;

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
const useLerp = (a: number, b: number, d = 90, at = 0) => {
  const f = useCurrentFrame();
  return interpolate(f, [at, at + d], [a, b], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
};

type Cam = { from?: [number, number, number]; to?: [number, number, number] };

/** One icon per option, on cards. */
type Icon = "straw" | "grass" | "wool" | "linen" | "sponge" | "shard" | "stick" | "moss" | "leaf" | "jug" | "cob" | "paper" | "news" | "roll" | "cloth" | "snow" | "seaweed";
const icon = (k: Icon) => {
  switch (k) {
    case "straw": return <g>{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${-60 + i * 15} 120 L ${-90 + i * 22} -120`} stroke={i % 2 ? "#D8B860" : "#C9A040"} strokeWidth={14} strokeLinecap="round" />)}<path d="M -80 20 H 80" stroke="#8A5A32" strokeWidth={12} /></g>;
    case "grass": return <g>{[-80, -40, 0, 40, 80].map((k, i) => <path key={k} d={`M ${k} 120 Q ${k + (i % 2 ? 30 : -30)} 0 ${k + (i % 2 ? 10 : -10)} -110`} stroke="#5E8A3A" strokeWidth={16} fill="none" strokeLinecap="round" />)}</g>;
    case "wool": return <g><rect x={-120} y={-90} width={240} height={180} rx={30} fill="#D8C4A0" {...out} />{[-50, 0, 50].map((k) => <path key={k} d={`M -100 ${k} q 25 -20 50 0 t 50 0 t 50 0 t 50 0`} stroke="#A88A5A" strokeWidth={6} fill="none" />)}</g>;
    case "linen": return <g><rect x={-120} y={-90} width={240} height={180} rx={10} fill="#F4F0E4" {...out} /><path d="M -120 -40 H 120 M -120 40 H 120" stroke="#C9C0A8" strokeWidth={5} /></g>;
    case "sponge": return <Tersorium x={0} y={190} s={0.62} rot={18} />;
    case "shard": return <Shard x={0} y={20} s={0.95} />;
    case "stick": return <Chugi x={0} y={20} s={0.5} n={3} />;
    case "moss": return <Moss x={0} y={90} s={1} />;
    case "leaf": return <Leaf x={0} y={150} s={0.9} />;
    case "jug": return <Jug x={-20} y={150} s={0.75} />;
    case "cob": return <Cob x={0} y={20} s={0.9} rot={20} />;
    case "paper": return <Sheet x={0} y={10} w={180} h={230} />;
    case "news": return <Sheet x={0} y={10} w={190} h={240} lines />;
    case "roll": return <Roll x={0} y={-10} s={0.8} left={0.9} holder={false} tail={0.3} />;
    case "cloth": return <g><rect x={-120} y={-90} width={240} height={180} rx={14} fill="#C9B8E0" {...out} /><path d="M -120 -30 H 120 M -120 30 H 120 M -40 -90 V 90 M 40 -90 V 90" stroke="#8A7AA8" strokeWidth={6} /></g>;
    case "snow": return <g>{[[-60, 0], [60, 20], [0, -40]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={60} fill={P.snow} {...out} />)}</g>;
    case "seaweed": return <path d="M -120 60 q 60 -120 120 0 q 60 -120 120 0 q 30 60 -120 40 q -150 20 -120 -40" fill="#4E6A2E" {...out} />;
  }
};
const Icons: React.FC<{ items: [Icon, string][]; title?: string; checks?: boolean; n?: number; pick?: number }> = ({ items, title, checks, n = 99, pick = -1 }) => {
  const f = useCurrentFrame();
  const w = Math.min(420, 1640 / items.length);
  return (
    <Board title={title}>
      {items.slice(0, n).map(([k, l], i) => {
        const a = ease(f, 4 + i * 7, 12);
        const x = 960 + (i - (items.length - 1) / 2) * w;
        return (
          <g key={l} opacity={a} transform={`translate(${x} ${560 + (1 - a) * 40})`}>
            <rect x={-w / 2 + 20} y={-230} width={w - 40} height={460} rx={30} fill={pick === i ? T.gold : T.paper} {...out} />
            <g transform={`scale(${Math.min(1, w / 420)})`}>{icon(k)}</g>
            <Txt x={0} y={205} size={Math.min(48, w / 6.5)}>{l}</Txt>
            {checks ? <Check x={w / 2 - 70} y={-170} at={14 + i * 8} /> : null}
          </g>
        );
      })}
    </Board>
  );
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
            <rect x={460} y={250 + i * 160} width={1000} height={120} rx={60} fill={T.paper} {...out} />
            <Txt x={1000} y={330 + i * 160} size={54}>{t}</Txt>
            {mark === "check" ? <Check x={560} y={316 + i * 160} at={at + 8} /> : null}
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

const Rip: React.FC<Cam> = (c) => {
  const k = useLerp(0, 1, 40, 30);
  return <Outhouse rip={k} {...c} />;
};
const Rise: React.FC<Cam & { a: number; b: number; children?: React.ReactNode }> = ({ a, b, children, ...c }) => {
  const k = useLerp(a, b, 70, 10);
  return <Seat stick={k} {...c}>{children}</Seat>;
};
const Pour: React.FC<Cam> = (c) => {
  const k = useLerp(0, 1, 30, 10);
  return (
    <Courtyard {...c}>
      <Folk x={760} y={1000} s={1} who="kurta" pose="hold" />
      <Jug x={1000} y={760} s={0.9} pour={k} />
    </Courtyard>
  );
};

const Name = "J.C. GAYETTY, N.Y.";
const Gayetty: React.FC<{ title?: string; zoom?: boolean; children?: React.ReactNode }> = ({ title, zoom, children }) => (
  <Board title={title} from={zoom ? [960, 560, 1.4] : undefined} to={zoom ? [960, 560, 1.55] : undefined}>
    <Sheet x={820} y={580} w={420} h={520} rot={-4} color="#F1E8D0" />
    <Sheet x={1100} y={600} w={420} h={520} rot={3} name={Name} color="#F4ECD8" />
    {children}
  </Board>
);

const Scale: React.FC = () => (
  <Board title="Sizes in 1393">
    <Sheet x={1060} y={560} w={420} h={620} />
    <Folk x={700} y={900} s={0.8} who="hanMan" pose="point" />
    <Txt x={1060} y={225} size={48} fill={T.red}>about 2 feet</Txt>
    <Txt x={1300} y={570} size={48} fill={T.red} anchor="start">about 3 feet</Txt>
  </Board>
);

const Ask: React.FC<{ picks?: boolean }> = ({ picks }) => (
  <>
    <Icons items={[["sponge", "Roman sponge"], ["moss", "Moss"], ["cob", "Corncob"], ["news", "Newspaper"]]} checks={picks} />
    <Big t={"No toilet paper tomorrow:\n*which would you pick?*"} size={72} y={950} dim={0.2} />
  </>
);

const NextUp: React.FC = () => (
  <Board>
    <Txt x={960} y={420} size={70} fill="#6A5A44">Next time</Txt>
    <Txt x={960} y={560} size={110}>How did toilets change</Txt>
    <Txt x={960} y={690} size={110} fill={T.red}>from Rome to today?</Txt>
  </Board>
);

const ROMANS = ["roman", "worker", "poet", "engineer", "roman", "worker", "sailor"] as const;
const R7 = [...ROMANS];
const CULTURES = ["roman", "greek", "edoMan", "monk", "kurta", "hanMan", "farmer"] as const;

/* ---------- the shots: [start second, shot], every shot 3–5 s ---------- */

export const CUTS: [number, React.ReactNode][] = [
  // HOOK — the empty roll, then a Roman latrine
  [0, <><Bathroom left={0} from={[800, 600, 1.4]} to={[760, 600, 1.6]}><Folk x={1240} y={1080} s={1.4} who="modern" pose="poke" flip /></Bathroom><Tag t="Nothing left" delay={54} /></>],
  [3.2, <><Bathroom left={0} from={[760, 560, 2.2]} to={[760, 560, 2.5]} /><Tag t="Just the cardboard tube" /></>],
  [6.2, <><Bathroom left={0} from={[960, 600, 1.1]} to={[960, 600, 1.2]}><Folk x={1240} y={1060} s={1.3} who="modern" pose="shrug" expr="shock" flip /></Bathroom><Big t={"A small\n*disaster*"} size={130} delay={20} /></>],
  [9.8, <><RomanStreet from={[960, 540, 1]} to={[960, 560, 1.08]}><Folk x={400} y={960} s={0.85} who="romanW" pose="walk" /><Folk x={1300} y={960} s={0.85} who="worker" pose="walk" flip /></RomanStreet><Tag t="A Roman town" sub="about 2,000 years ago" /></>],
  [14.3, <><RomanStreet from={[860, 640, 1.6]} to={[860, 640, 1.8]}><Folk x={1060} y={960} s={0.85} who="roman" pose="walk" flip /></RomanStreet><Tag t="The public toilet" /></>],
  [17.6, <><Latrine people={R7} from={[960, 560, 1.02]} to={[960, 560, 1.08]} /><Tag t="Up to 20 people" sub="side by side on one stone bench" /></>],
  [21.5, <><Latrine people={R7} talk={[1, 2]} from={[640, 620, 1.9]} to={[700, 620, 2]} /><Tag t="Weather, gossip, olive oil prices" /></>],
  [25.0, <><Latrine people={R7} talk={[4]} from={[960, 540, 1.15]} to={[960, 540, 1.02]} /><Big t={"No walls. No doors.\n*No privacy.*"} size={110} delay={8} /></>],
  [29.1, <><Latrine people={R7} from={[960, 880, 2]} to={[1100, 880, 2.1]} /><Tag t="A channel of running water" /></>],
  [33.0, <><Rise a={0.2} b={1} from={[960, 700, 1.15]} to={[960, 680, 1.25]} /><Tag t="A sea sponge on a stick" /></>],
  [37.0, <><Latrine people={R7} from={[960, 620, 1.3]} to={[960, 620, 1.4]} /><Stamp t="Shared" at={30} /></>],
  // THE MYTH
  [40.6, <><Forest from={[960, 640, 1.2]} to={[960, 660, 1.3]}><Folk x={760} y={1000} s={0.9} who="peasant" pose="poke" item={<Leaf x={0} y={0} s={0.3} />} /></Forest><Tag t="The myth: a handful of leaves" /></>],
  [44.6, <Board title="The usual picture"><Txt x={960} y={520} size={100}>History was dirty...</Txt><Txt x={960} y={680} size={100} fill={T.red}>so who cares?</Txt></Board>],
  [48.2, <><Board title="The usual picture"><Txt x={960} y={520} size={100}>History was dirty...</Txt><Txt x={960} y={680} size={100} fill={T.red}>so who cares?</Txt><Cross x={960} y={600} r={220} at={6} /></Board><Stamp t="Wrong" at={20} y={880} size={110} /></>],
  [51.3, <Board title="Every culture had to solve it"><Heads list={[...CULTURES]} x={960} y={560} gap={230} s={1.1} /></Board>],
  [54.8, <List title="Every single day..." items={["No factories", "No supermarket aisles"]} n={2} fresh={2} mark="none" />],
  [58.6, <Icons title="Inventive and varied" items={[["sponge", "Sponge"], ["shard", "Pottery"], ["moss", "Moss"], ["jug", "Water"], ["cob", "Corncob"]]} />],
  [62.2, <><Icons items={[["sponge", "Sponge"], ["shard", "Pottery"], ["moss", "Moss"], ["jug", "Water"], ["cob", "Corncob"]]} pick={1} /><Tag t="...and sometimes painful" /></>],
  [65.3, <><Bathroom left={0} from={[960, 540, 1]} to={[960, 540, 1.06]} /><Big t={"What did people use\n*before toilet paper?*"} size={110} /></>],
  [68.9, <><Shop1857 from={[960, 540, 1.02]} to={[960, 540, 1.1]}><Folk x={960} y={760} s={0.9} who="yank" pose="hold" /></Shop1857><Tag t="Wait for this one" sub="America's first toilet paper" /></>],
  [72.6, <Gayetty title="Printed on every sheet..."><Q x={1500} y={300} at={30} size={140} /></Gayetty>],
  [76.9, <><Gayetty zoom /><Big t={"We'll get\nto *him*"} size={130} delay={10} /></>],
  // THE ROMAN SPONGE
  [80.4, <Board title="The Romans called it"><Txt x={760} y={560} size={130} fill={T.red}>tersorium</Txt><Txt x={760} y={680} size={50}>(a sponge on a stick)</Txt><Tersorium x={1460} y={940} s={1.1} rot={14} /></Board>],
  [84.4, <><Rise a={1} b={1} from={[960, 640, 1.6]} to={[960, 620, 1.8]} /><Tag t="A natural sea sponge" sub="fixed to a wooden handle" /></>],
  [87.7, <Board title="Mentioned by Roman writers"><Scroll x={960} y={580} name="Seneca" line="philosopher, 1st century AD" s={1.3} /></Board>],
  [91.6, <><Latrine sponge={false} mood="day" from={[960, 560, 1.02]} to={[1000, 560, 1.1]} /><Tag t="Stone benches found" sub="all across the Roman Empire" /></>],
  [95.6, <><Seat from={[960, 560, 1.05]} to={[960, 560, 1.12]} /><Point t="A slot cut in every seat" x={1440} y={260} tx={990} ty={640} /></>],
  [99.6, <><Rise a={0} b={1} from={[960, 640, 1.1]} to={[960, 640, 1.2]} /><Tag t="Just wide enough for a stick" /></>],
  [103.8, <List title="How it seems to have worked" items={["1  Clean with the sponge", "2  Rinse in the channel", "3  Put it back"]} n={1} />],
  [107.6, <><Rise a={0.5} b={0.4} from={[960, 900, 1.8]} to={[1000, 900, 1.9]} /><Tag t="Rinse it in the running water" /></>],
  [111.3, <><Latrine people={R7} bucket from={[1700, 900, 2.2]} to={[1700, 900, 2.4]} /><Tag t="Sometimes: vinegar or salt water" /></>],
  [114.3, <List title="How it seems to have worked" items={["1  Clean with the sponge", "2  Rinse in the channel", "3  Put it back"]} n={3} fresh={2} />],
  [117.6, <><Board><Meter x={960} y={480} v={0.4} label="How sure are we?" /></Board><Stamp t="Debated" at={30} y={760} size={110} color={T.teal} /></>],
  [121.0, <Cards title="What was it for?" a={"Wiping\npeople?"} b={"Cleaning\nthe bench?"} qa qb />],
  [125.0, <><Latrine sponge from={[960, 640, 1.5]} to={[1000, 640, 1.6]} /><Tag t="Maybe more like a toilet brush" /></>],
  [128.6, <><Rise a={1} b={1} from={[960, 700, 1.2]} /><Stamp t="Debated" at={10} x={560} y={300} size={110} color={T.teal} /></>],
  [131.6, <><Latrine people={R7} talk={[3]} from={[960, 560, 1.1]} to={[960, 560, 1.03]} /><Tag t="Either way: everyone shared it" /></>],
  // ANCIENT GREECE
  [134.6, <><Dig from={[960, 540, 1]} to={[960, 540, 1.08]} /><Tag t="Ancient Greece" /></>],
  [138.0, <><Dig finds={3} from={[900, 700, 1.3]} to={[960, 700, 1.4]}><Folk x={620} y={940} s={0.8} who="historian" pose="kneel" /></Dig><Tag t="Archaeologists digging" /></>],
  [141.6, <Board title="Pessoi"><Shard x={760} y={560} s={1.9} /><Txt x={1340} y={520} size={60}>broken clay</Txt><Txt x={1340} y={600} size={60}>pottery</Txt></Board>],
  [145.4, <Board title="Smoothed edges... and names"><Shard x={600} y={560} s={1.4} seed={2} /><Shard x={1300} y={560} s={1.4} name="KLEON" seed={3} color="#A85A3A" /></Board>],
  [149.6, <><Dig finds={6} from={[1500, 880, 1.9]} to={[1500, 880, 2]} /><Tag t="Used for wiping?" /><Stamp t="Probably" at={40} x={1400} y={360} size={110} color={T.teal} /></>],
  [153.2, <><Board title="An old Greek joke"><Shard x={1200} y={600} s={1.6} name="MY ENEMY" seed={5} /><Folk x={600} y={940} s={1.1} who="greek" pose="point" expr="smile" /></Board></>],
  [157.4, <><Board><Shard x={960} y={560} s={1.8} name="MY ENEMY" seed={5} /></Board><Big t={"The most personal\n*insult in history?*"} size={110} delay={10} /></>],
  [161.8, <><Board><Shard x={960} y={560} s={2.2} seed={7} /></Board><Big t={"Not *gentle*"} size={150} delay={6} /></>],
  [165.0, <Board title="A modern medical study"><Scroll x={960} y={580} name="Repeated use" line="could irritate the skin" s={1.3} /></Board>],
  [169.4, <><Board title="Soft two-ply?"><Roll x={960} y={560} s={1.3} left={0.9} holder={false} tail={0} /><Cross x={960} y={600} r={230} at={14} /></Board><Tag t="Not on the menu" y={900} /></>],
  // ANCIENT JAPAN
  [172.7, <><NaraSite from={[960, 540, 1]} to={[960, 560, 1.08]} /><Tag t="Ancient Japan" /></>],
  [176.5, <Board title="Chūgi: wooden scraping sticks"><Chugi x={960} y={560} s={1.4} /></Board>],
  [180.0, <><NaraSite from={[1300, 860, 2]} to={[1360, 860, 2.1]} /><Tag t="...used alongside water" /></>],
  // MEDIEVAL EUROPE AND NATURE
  [183.9, <><Forest from={[960, 540, 1]} to={[960, 560, 1.06]} /><Tag t="Whatever grew nearby" sub="and it was free" /></>],
  [187.7, <Icons title="Medieval Europe" items={[["moss", "Moss"], ["straw", "Hay & straw"], ["grass", "Grass"], ["leaf", "Soft leaves"]]} />],
  [191.9, <><Forest from={[340, 860, 2.2]} to={[360, 860, 2.4]} /><Tag t="Moss: a favourite" /></>],
  [195.2, <><Forest hay from={[960, 700, 1.2]} to={[1000, 700, 1.3]}><Folk x={700} y={1000} s={0.9} who="peasant" pose="poke" item={<Moss x={0} y={0} s={0.3} />} /></Forest><Tag t="Spongy, soft, everywhere" /></>],
  [198.4, <><Forest from={[960, 760, 1.3]} to={[960, 760, 1.4]}><Folk x={960} y={1040} s={0.9} who="servant" pose="point" /></Forest><Tag t="Leaves: know your plants" /></>],
  [201.6, <><Forest night from={[960, 700, 1.3]} to={[960, 700, 1.4]}><Folk x={960} y={1040} s={0.9} who="servant" pose="hold" expr="shock" item={<Leaf x={0} y={0} s={0.3} bad />} /></Forest><Tag t="The wrong leaf in the dark..." /></>],
  [204.6, <><Coast from={[960, 600, 1.05]} to={[960, 620, 1.12]}><Folk x={1300} y={1000} s={0.8} who="traveller" pose="walk" flip /></Coast><Tag t="On the coast: seaweed or water" /></>],
  [207.6, <><Coast winter from={[960, 600, 1.1]} to={[960, 600, 1.18]}><Folk x={800} y={1000} s={0.8} who="traveller" pose="shiver" /></Coast><Tag t="In cold places: snow" /></>],
  [210.6, <Icons title="Wealthier homes" items={[["wool", "Wool"], ["linen", "Linen"], ["cloth", "Washable cloth"]]} />],
  // WATER
  [214.7, <List title="Water was the main answer" items={["South Asia", "The Middle East", "Parts of Africa"]} n={3} fresh={3} mark="none" />],
  [219.6, <><Courtyard from={[960, 600, 1.05]} to={[960, 600, 1.12]}><Folk x={760} y={1000} s={1} who="kurta" pose="hold" /><Jug x={1080} y={880} s={0.8} /></Courtyard><Tag t="All along: water" /></>],
  [223.2, <><Pour from={[960, 700, 1.4]} to={[960, 700, 1.5]} /><Tag t="A jug, a stream, your left hand" /></>],
  [226.4, <><Bathroom spray left={0.8} from={[960, 540, 1.05]} /><Big t={"Billions still\n*prefer water*"} size={120} delay={10} /></>],
  [229.6, <><Icons items={[["sponge", "Sponge"], ["shard", "Pottery"], ["moss", "Moss"], ["jug", "Water"]]} /><Big t={"Notice\n*something?*"} size={130} delay={20} /></>],
  [232.6, <Board title="None of them is paper"><Sheet x={960} y={560} w={360} h={460} /><Cross x={960} y={560} r={220} at={10} /></Board>],
  [236.0, <Board title="Paper was wildly expensive"><Sheet x={640} y={560} w={340} h={440} />{[0, 1, 2, 3].map((i) => <Coin key={i} x={1200 + (i % 2) * 140} y={460 + Math.floor(i / 2) * 140} r={60} />)}<Txt x={1270} y={820} size={54}>You didn't throw it down a hole</Txt></Board>],
  // CHINA
  [239.6, <><PaperShop from={[960, 540, 1]} to={[960, 540, 1.08]}><Folk x={1500} y={1000} s={0.9} who="hanMan" pose="hold" flip /></PaperShop><Tag t="Which brings us to China" /></>],
  [243.2, <><PaperShop from={[960, 600, 1.6]} to={[960, 600, 1.7]} /><Tag t="Paper invented here" sub="about 2,000 years ago" /></>],
  [246.2, <><Study from={[960, 560, 1.05]} to={[960, 560, 1.12]}><Folk x={700} y={860} s={0.9} who="hanMan" pose="hold" item={<Sheet x={0} y={0} w={120} h={150} lines />} /></Study><Tag t="Poetry, tax records..." sub="and more" /></>],
  [250.5, <><Study from={[800, 620, 1.4]} to={[800, 620, 1.5]}><Folk x={700} y={860} s={0.9} who="hanMan" pose="hold" talk /></Study><Tag t="The year 589" /></>],
  [254.2, <><Study from={[760, 560, 1.6]} to={[760, 560, 1.75]}><Folk x={700} y={860} s={0.9} who="hanMan" pose="point" expr="worry" talk /></Study><Tag t="Yan Zhitui, a scholar" sub="a stern note to his family" /></>],
  [258.0, <Board title="His warning"><Scroll x={960} y={580} name="Never use paper" line="with the words of the great sages..." s={1.3} /></Board>],
  [262.0, <><Board><Scroll x={960} y={580} name="Never use paper" line="with the words of the great sages..." s={1.3} /></Board><Big t={'"...for toilet\n*purposes*"'} size={120} delay={4} y={860} /></>],
  [265.4, <Board title="Why warn about it..."><Txt x={960} y={580} size={80} fill={T.red}>...unless people already did it?</Txt></Board>],
  [268.5, <><Palace stacks={2} from={[960, 540, 1]} to={[960, 540, 1.06]} /><Big t={"How much did a\n*palace* order?"} size={120} /></>],
  [271.9, <><Palace stacks={6} from={[960, 560, 1.1]} to={[960, 560, 1.16]}><Folk x={960} y={1000} s={0.8} who="hanMan" pose="point" /></Palace><Tag t="1393, Ming Dynasty" sub="the imperial court" /></>],
  [276.0, <><Palace stacks={6} from={[960, 700, 1.3]} to={[960, 700, 1.4]} /><Count to={720} suffix=",000" label="sheets in a single year" y={360} size={200} /></>],
  [280.6, <Scale />],
  [284.4, <><Palace stacks={6} yellow from={[960, 600, 1.2]} to={[960, 600, 1.3]} /><Tag t="For the emperor's own family" /></>],
  [288.0, <Board title="Extra-soft, yellow, perfumed"><Sheet x={960} y={620} w={420} h={520} color={P.yellow} perfume /></Board>],
  [292.4, <Split a={<Forest from={[960, 700, 1.2]}><Folk x={960} y={1040} s={0.9} who="peasant" pose="hold" item={<Moss x={0} y={0} s={0.3} />} /></Forest>} b={<Palace stacks={6} yellow from={[960, 600, 1.2]} />} litA={0} litB={20} />],
  [296.4, <><Palace stacks={6} yellow from={[960, 700, 1.5]} to={[960, 700, 1.6]} /><Big t={"Scented,\n*custom-sized*"} size={130} delay={6} /></>],
  [299.6, <Cards title="Around 1400" a={"Europe:\nmoss and straw"} b={"Chinese court:\ntoilet paper"} gold={1} />],
  // EUROPE: PAPER IS PRECIOUS
  [302.6, <><PrintShop from={[960, 540, 1]} to={[960, 540, 1.06]} /><Tag t="Europe: paper stayed precious" /></>],
  [305.6, <><PrintShop from={[1070, 440, 1.6]} to={[1070, 440, 1.7]}><Folk x={1460} y={820} s={0.8} who="clerk" pose="hold" flip /></PrintShop><Tag t="Printing made it more common" /></>],
  [308.9, <Cards a={"Paper\nexisting"} b={"Cheap enough to\nthrow away"} title="Not the same thing" cb={40} />],
  [313.0, <List title="Every sheet had to be" items={["Made", "Transported", "Sold"]} n={3} fresh={3} />],
  [316.8, <><Split a={<Forest from={[340, 860, 1.8]} />} b={<Courtyard from={[960, 900, 1.6]} />} /><Tag t="Moss or water: free, and close by" /></>],
  [320.4, <><Board><Stack x={960} y={760} n={6} w={300} /><Coin x={1300} y={620} r={70} /></Board><Big t={"What could your\nhousehold *spare?*"} size={110} delay={4} /></>],
  [324.2, <Board title="So the change took time"><Timeline stops={[["589", "paper in China"], ["1400s", "printing in Europe"], ["1800s", "still not cheap"]]} /></Board>],
  [328.2, <Icons title="Habits differed from place to place" items={[["moss", "Moss"], ["jug", "Water"], ["paper", "Paper"], ["cloth", "Cloth"]]} />],
  // THE 1800s FARM
  [332.3, <><Farm from={[960, 540, 1]} to={[960, 560, 1.06]} /><Tag t="A farm in the 1800s" sub="America or Britain" /></>],
  [336.6, <><Farm from={[1100, 700, 1.3]} to={[1200, 700, 1.35]}><Folk x={900} y={1000} s={0.85} who="farmer" pose="shiver" /></Farm><Tag t="A freezing morning" /></>],
  [340.2, <><Farm from={[1480, 560, 2]} to={[1480, 560, 2.2]} /><Tag t="The outhouse" /></>],
  [343.4, <><Outhouse from={[1200, 400, 1.4]} to={[1300, 400, 1.5]} /><Tag t="No roll. Just a nail." /></>],
  [346.4, <><Outhouse from={[1400, 420, 2]} to={[1400, 420, 2.15]} /><Tag t="A thick printed booklet" /></>],
  [349.6, <Board title="The Old Farmer's Almanac"><Almanac x={960} y={420} s={1.15} title="FARMER'S ALMANAC" /></Board>],
  [353.4, <><Board from={[860, 460, 1.8]} to={[860, 460, 1.9]}><Almanac x={960} y={420} s={1.15} title="FARMER'S ALMANAC" /></Board><Point t="Hole punched by the publisher" x={1300} y={240} tx={960} ty={560} /></>],
  [357.2, <><Outhouse from={[960, 560, 1.05]} to={[960, 560, 1.1]}><Folk x={900} y={900} s={0.95} who="farmer" pose="sit" /></Outhouse><Tag t="Read a page..." /></>],
  [361.1, <><Rip from={[1400, 500, 1.6]} to={[1400, 500, 1.7]} /><Tag t="...then tear it off" /><Sfx name="paper" at={34} volume={0.5} /></>],
  [364.6, <><Outhouse catalog book={false} from={[600, 480, 1.5]} to={[600, 480, 1.6]} /><Tag t="Later: mail-order catalogues" right /></>],
  [368.0, <><Outhouse catalog glossy book={false} from={[700, 560, 1.2]}><Folk x={1100} y={1040} s={0.9} who="farmW" pose="shrug" expr="worry" flip /></Outhouse><Tag t="Slick paper? Useless." right /></>],
  [371.4, <><Outhouse cobs book={false} from={[1660, 860, 2]} to={[1660, 860, 2.2]} /><Tag t="Dried corncobs" /></>],
  [374.6, <Board title="Red first, white to check?"><Cob x={760} y={560} s={1.6} rot={-14} red /><Cob x={1160} y={560} s={1.6} rot={14} /></Board>],
  [378.0, <><Board><Cob x={760} y={560} s={1.6} rot={-14} red /><Cob x={1160} y={560} s={1.6} rot={14} /></Board><Stamp t="Probably folklore" at={8} size={100} /><Tag t="The cobs were real" y={880} /></>],
  // GAYETTY, 1857
  [381.4, <><Shop1857 from={[960, 540, 1]} to={[960, 540, 1.05]} /><Big t={"Who sold it as\n*a product?*"} size={120} /></>],
  [384.6, <><Shop1857 from={[960, 560, 1.15]} to={[960, 560, 1.22]}><Folk x={960} y={760} s={0.9} who="yank" pose="wave" expr="smile" /></Shop1857><Tag t="New York, 1857" sub="Joseph Gayetty" /></>],
  [388.6, <><Shop1857 from={[960, 380, 1.9]} to={[1000, 380, 2]} /><Tag t="The first commercial toilet paper" sub="in the United States" /></>],
  [391.8, <Board title="500 hemp sheets"><Packet x={760} y={560} s={1.4} /><Coin x={1400} y={520} r={110} /><Txt x={1400} y={720} size={56}>50 cents</Txt><Txt x={1400} y={790} size={40} fill={T.red}>serious money then</Txt></Board>],
  [395.4, <Board title={'"Gayetty\'s Medicated Paper"'}><Packet x={960} y={580} s={1.8} /></Board>],
  [398.8, <><Board title="Treated with aloe"><Packet x={960} y={560} s={1.3} /></Board><Stamp t="Big health claims" at={14} y={860} size={90} /></>],
  [402.2, <Gayetty title="His name on every sheet" />],
  [405.8, <><Gayetty zoom /><Big t={"Wiping with a\n*businessman's signature*"} size={100} delay={4} /></>],
  [409.0, <><Shop1857 from={[960, 560, 1.15]}><Folk x={960} y={760} s={0.9} who="yank" pose="shrug" expr="worry" /></Shop1857><Tag t="It struggled" /></>],
  [412.6, <Cards title="Why pay 50 cents..." a={"Medicated\npaper: 50¢"} b={"Yesterday's\nnews: free"} gold={1} />],
  // WHEELER, 1891
  [416.4, <><Board><Roll x={960} y={400} s={1.5} left={1} perf side /></Board><Big t={"The breakthrough:\n*a roll*"} size={120} y={820} /></>],
  [419.4, <><Patent from={[960, 540, 1]} to={[960, 540, 1.05]} /><Tag t="1891: Seth Wheeler" sub="Albany, New York" /></>],
  [423.6, <><Board from={[960, 680, 1.5]} to={[960, 680, 1.6]}><Roll x={960} y={400} s={1.5} left={1} perf side /></Board><Tag t="Tear-off lines" /></>],
  [427.2, <><Patent from={[960, 520, 1.3]} to={[960, 520, 1.4]} /><Tag t="Fun fact" /></>],
  [430.4, <><Patent from={[700, 520, 1.8]} to={[700, 520, 1.9]} /><Point t="Over the top" x={1400} y={300} tx={940} ty={560} /></>],
  [434.0, <><Split a={<Board title="Over"><Roll x={960} y={420} s={1.3} left={1} over side /><Check x={1300} y={300} at={20} /></Board>} b={<Board title="Under"><Roll x={960} y={420} s={1.3} left={1} over={false} side /></Board>} /><Tag t="The great debate: settled?" y={900} /></>],
  [437.6, <Board title="Early wood-pulp paper"><Txt x={960} y={560} size={110} fill={T.red}>could still be rough</Txt></Board>],
  [440.6, <><Ad from={[960, 540, 1]} to={[960, 540, 1.05]} /><Tag t="1935" sub="an advert" /></>],
  [444.6, <><Ad from={[960, 560, 1.5]} to={[960, 560, 1.6]} /><Big t={"A very *specific*\nselling point"} size={110} y={860} /></>],
  // TODAY
  [447.6, <><Aisle from={[960, 540, 1]} to={[960, 540, 1.05]} /><Tag t="Less than a century later" /></>],
  [450.6, <><Aisle from={[700, 500, 1.6]} to={[800, 500, 1.7]} /><Tag t="Two-ply, quilted, scented, recycled" /></>],
  [454.7, <><Aisle empty from={[960, 560, 1.05]} to={[960, 560, 1.12]}><Trolley x={960} y={1040} s={1.3} full /><Folk x={1400} y={1060} s={1} who="modernW" pose="walk" flip /></Aisle><Tag t="2020: shelves cleared" /></>],
  [458.2, <><Bathroom bidet left={0.9} from={[1300, 640, 1.3]} to={[1300, 640, 1.4]} /><Tag t="Bidets" /></>],
  [461.4, <><Bathroom spray left={0.9} from={[960, 500, 1.4]} to={[960, 500, 1.5]} /><Tag t="Sprays and washing jugs" sub="ordinary in many countries" /></>],
  [465.5, <><Bathroom left={1} from={[700, 560, 1.4]} to={[700, 560, 1.5]} /><Big t={"Not the final chapter"} size={120} delay={8} /></>],
  [469.9, <Board title="Just one solution, and a recent one"><Timeline stops={[["Rome", "a shared sponge"], ["589", "paper in China"], ["1891", "the roll"]]} hi={2} /></Board>],
  [473.2, <><Bathroom left={0} from={[960, 560, 1.15]} to={[960, 560, 1.2]}><Folk x={1240} y={1060} s={1.3} who="modern" pose="poke" expr="worry" flip /></Bathroom><Tag t="Next time it's empty..." /></>],
  [476.6, <><Bathroom left={0} from={[760, 560, 2.2]} to={[760, 560, 2.4]} /><Big t={"take a\n*deep breath*"} size={130} delay={20} /></>],
  [479.6, <><Latrine people={R7} talk={[2]} from={[960, 600, 1.2]} to={[960, 600, 1.28]} /><Tag t="It could be a Roman sponge" /></>],
  [482.8, <><Split a={<Dig finds={6} from={[1500, 880, 1.8]} />} b={<Outhouse from={[1400, 420, 1.6]} />} /><Tag t="...Greek pottery, or a frozen almanac" /></>],
  [486.3, <Ask />],
  [490.0, <Ask picks />],
  [494.6, <NextUp />],
];

const OUTRO_SCENES = [0, 30, 66, 100, 133].map((i) => CUTS[i][1]);

const AMB: [number, number, "river" | "water" | "wind" | "fire" | "clock", number][] = [
  [9.8, 17.6, "wind", 0.05],
  [17.6, 40.6, "water", 0.07],
  [91.6, 134.6, "water", 0.06],
  [183.9, 210.6, "wind", 0.08],
  [219.6, 226.4, "river", 0.07],
  [332.3, 381.4, "wind", 0.1],
];

export const ToiletEpisode: React.FC = () => (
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
      <Outro next={["How did toilets change", "from Rome to today?"]} scenes={OUTRO_SCENES} />
    </Sequence>
    <Audio src={staticFile("tt07/voiceover.mp3")} />
    <Captions cues={CUES} />
  </AbsoluteFill>
);
