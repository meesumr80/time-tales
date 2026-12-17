import React from "react";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Sfx } from "../../components/sfx";
import { ease } from "../../lib/anim";
import { Big, Captions, out, Snow, Stamp, T, Tag } from "../../timetales/kit";
import { Folk } from "../../timetales/Folk";
import { Board, Split, Txt } from "../castles/sets";
import { Certificate } from "../hair/sets";
import { Outro, OUTRO_FRAMES } from "../../timetales/Outro";
import { CUES } from "./captions";
import {
  Barrel, Camp, Can, Cannery, Cellar, Chisel, DryString, F, FarmKitchen, Farmyard, Feast, Ham, HangFish, HotPort, IceBlock, IceboxKitchen, IceHouse, IceMap, Jar,
  ModernKitchen, OpenSea, Opener, Palm, Pantry, Pond, PottedPot, Sausages, Shelf, Springhouse, Table, Wharf, Workshop,
} from "./sets";

const FPS = 30;
const CONTENT_END = Math.round(481.6 * FPS);
export const FRIDGE_DURATION = CONTENT_END + OUTRO_FRAMES;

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

const Cards: React.FC<{ a: string; b: string; title?: string; ca?: number; cb?: number; gold?: 0 | 1; okA?: number; okB?: number }> = ({ a, b, title, ca, cb, gold, okA, okB }) => {
  const f = useCurrentFrame();
  return (
    <Board title={title}>
      {[a, b].map((t, i) => (
        <g key={i} opacity={ease(f, 4 + i * 16, 12)}>
          <rect x={260 + i * 780} y={320} width={620} height={380} rx={30} fill={gold === i ? T.gold : T.paper} {...out} />
          {t.split("\n").map((l, j) => <Txt key={j} x={570 + i * 780} y={530 + j * 70 - (t.split("\n").length - 1) * 35} size={58}>{l}</Txt>)}
          {(i ? cb : ca) !== undefined ? <Cross x={570 + i * 780} y={510} r={150} at={(i ? cb : ca) as number} /> : null}
          {(i ? okB : okA) !== undefined ? <Check x={570 + i * 780} y={650} at={(i ? okB : okA) as number} /> : null}
        </g>
      ))}
    </Board>
  );
};

const Tiles: React.FC<{ title?: string; items: string[]; w?: number; crossed?: boolean }> = ({ title, items, w = 340, crossed }) => {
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
            {crossed ? <Cross x={0} y={0} r={110} at={20 + i * 12} /> : null}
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

/** Salt pulling water out of meat: drops slide outward, microbes crossed out. */
const SaltPull: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Board title="Salt pulls the water out">
      <rect x={660} y={360} width={600} height={340} rx={60} fill={F.ham} {...out} />
      <path d="M 720 520 Q 960 440 1200 520" stroke={F.salt} strokeWidth={22} fill="none" strokeLinecap="round" />
      {Array.from({ length: 10 }).map((_, i) => {
        const a = (i / 10) * Math.PI * 2;
        const k = ((f + i * 9) % 60) / 60;
        const r = 200 + k * 220;
        return <path key={i} d={`M ${960 + Math.cos(a) * r} ${530 + Math.sin(a) * r * 0.7} q -14 26 0 34 q 14 -8 0 -34 Z`} fill="#6AB8E8" {...out} strokeWidth={3} opacity={Math.sin(k * Math.PI)} />;
      })}
      {[[440, 860], [1480, 860]].map(([x, y], i) => (
        <g key={i} opacity={ease(f, 40, 10)}>
          <circle cx={x} cy={y} r={44} fill="#9AC85A" {...out} />
          <circle cx={x - 14} cy={y - 8} r={7} fill={T.ink} />
          <circle cx={x + 14} cy={y - 8} r={7} fill={T.ink} />
          <Cross x={x} y={y} r={60} at={52} />
        </g>
      ))}
      <Txt x={960} y={890} size={46}>no water, no bacteria</Txt>
    </Board>
  );
};

/** Ice packed in sawdust. */
const Sawdust: React.FC = () => (
  <Board title="The trick: sawdust">
    <rect x={560} y={300} width={800} height={520} rx={20} fill="#C8A060" {...out} />
    {Array.from({ length: 140 }).map((_, i) => <circle key={i} cx={590 + ((i * 97) % 740)} cy={330 + ((i * 53) % 460)} r={5} fill="#9A7440" />)}
    <IceBlock x={860} y={700} s={1.1} />
    <IceBlock x={1100} y={700} s={1} />
    <Txt x={960} y={900} size={50}>an excellent insulator</Txt>
  </Board>
);

const Instructions: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Board title="Instructions on the tin">
      <rect x={460} y={260} width={1000} height={560} rx={16} fill="#F0E2BE" {...out} />
      {["Cut round the top", "near to the outer edge", "with a chisel", "and a hammer."].map((l, i) => (
        <g key={i} opacity={ease(f, 6 + i * 12, 10)}>
          <Txt x={960} y={370 + i * 110} size={64} fill={i >= 2 ? T.red : T.ink}>{l}</Txt>
        </g>
      ))}
    </Board>
  );
};

const Title: React.FC = () => (
  <Board>
    <Txt x={960} y={430} size={70} fill="#6A5A44">So...</Txt>
    <Txt x={960} y={570} size={110}>How did people keep food</Txt>
    <Txt x={960} y={700} size={110} fill={T.red}>fresh before fridges?</Txt>
  </Board>
);

const NextUp: React.FC = () => (
  <Board>
    <Txt x={960} y={380} size={60} fill="#6A5A44">Every week: one everyday thing</Txt>
    <Txt x={960} y={500} size={70} fill="#6A5A44">Next time</Txt>
    <Txt x={960} y={640} size={110}>How did people stay cool</Txt>
    <Txt x={960} y={770} size={110} fill={T.red}>before air conditioning?</Txt>
  </Board>
);

const winter = <Snow n={60} speed={2} />;

/* ---------- the shots: [start second, shot], every shot 3–5 s ---------- */

export const CUTS: [number, React.ReactNode][] = [
  // HOOK — the fridge, then the farmhouse in 1700 and the pig
  [0, <><Lerp d={20} r={(k) => <ModernKitchen open={k} from={[1090, 540, 1.5]} to={[1090, 520, 1.7]} />} /><Tag t="Open your fridge." delay={6} /></>],
  [3.4, <><ModernKitchen from={[1090, 520, 2.2]} to={[1060, 640, 2.4]} /><Tag t="Milk, cheese, last night's leftovers..." /></>],
  [7.2, <><ModernKitchen from={[1090, 540, 1.7]} to={[1090, 540, 1.9]} /><Big t={"Everything *cold*.\nEverything waiting."} size={120} y={820} dim={0.2} /></>],
  [10.4, <><Farmyard pig={false} family={false} from={[960, 540, 1]} to={[960, 520, 1.08]} /><Tag t="English countryside, late autumn" /></>],
  [13.6, <><Farmyard pig={false} family={false} from={[930, 480, 1.4]} to={[930, 470, 1.5]} /><Tag t="Around the year 1700" /></>],
  [16.6, <><Farmyard from={[880, 720, 1.4]} to={[920, 720, 1.5]} /><Tag t="Pig-killing day" sub="for your family" /></>],
  [19.6, <><FarmKitchen hams={6} from={[600, 420, 1.3]} to={[640, 400, 1.4]} /><Big t={"A *huge* amount\nof meat"} size={120} y={820} dim={0.25} /></>],
  [22.6, <><Farmyard pig={false} leaves={false} mood="cold" from={[700, 760, 1.3]} to={[700, 760, 1.4]}>{winter}</Farmyard><Tag t="...and it must last all winter" /></>],
  [25.6, <Two a="You can't simply eat faster..." b="...and it spoils" />],
  [30.6, <Cards title="Your task" a={"A short season\nof plenty"} b={"Meals for\nlater"} gold={1} />],
  [35.0, <Tiles items={["Fridge", "Freezer", "Supermarket"]} crossed />],
  [39.6, <><Farmyard pig={false} from={[700, 760, 1.6]} to={[700, 760, 1.7]} /><Tag t="Get it wrong: the food goes bad" /><Stamp t="Hungry" at={70} x={1380} y={330} size={120} /></>],
  // THE MYTH
  [44.6, <Two title="The usual story" a="People ate it fast..." b="or ate it rotten" />],
  [49.6, <><FarmKitchen smoke={1} from={[700, 540, 1.1]} to={[700, 540, 1.2]} /><Tag t="Smelly lives, tough stomachs?" /><Q x={1600} y={300} /></>],
  [52.6, <><FarmKitchen from={[960, 540, 1.05]} to={[960, 540, 1]} /><Big t={"They couldn't\n*afford* to be careless"} size={110} /></>],
  [56.0, <Two title="For thousands of years" a="Stopping food spoiling" b="was a vital skill" />],
  [59.0, <><Pantry from={[960, 540, 1.05]} to={[960, 560, 1.12]} /><Tag t="One of a family's most important skills" /></>],
  [62.0, <><Shelf from={[960, 520, 1.1]} to={[960, 520, 1.2]} /><Tag t="Some tricks we still use every day" /></>],
  [65.4, <Title />],
  // THE OPEN LOOP
  [69.8, <Board title="Something to wait for"><Can x={960} y={880} s={1.4} /></Board>],
  [73.2, <Cards title="45 years apart" a={"Tin can\n1810"} b={"Can opener\n1850s"} gold={0} />],
  [77.4, <><Camp from={[1100, 640, 1.3]} to={[1100, 640, 1.4]} /><Tag t="So how did they get them open?" /><Q x={1500} y={300} /></>],
  [80.4, <><Farmyard family={false} from={[1080, 760, 1.5]} to={[1100, 760, 1.6]} /><Tag t="First, back to that pig" /></>],
  // CHANGE THE FOOD — salt
  [83.6, <><FarmKitchen from={[1420, 760, 1.6]} to={[1420, 760, 1.75]} /><Big t={"Trick 1: *salt*"} size={140} y={300} dim={0.2} /></>],
  [86.6, <SaltPull />],
  [90.6, <><FarmKitchen from={[1420, 800, 1.8]} to={[1440, 800, 1.9]} /><Tag t="Pork packed into barrels of salt" /></>],
  [94.6, <><Table from={[960, 600, 1.1]} to={[960, 620, 1.2]}><rect x={0} y={150} width={1920} height={40} fill={F.woodD} {...out} /><Ham x={1150} y={170} s={1.1} /><Barrel x={720} y={1000} s={0.8} kind="salt" /><Folk x={1450} y={1060} s={1.1} who="farmW" pose="poke" expr="ok" flip /></Table><Tag t="...or rubbed in by hand" /></>],
  [98.4, <><FarmKitchen hams={4} from={[500, 340, 1.6]} to={[540, 340, 1.7]} /><Tag t="Stored for months" sub="soak it before cooking" /></>],
  [102.8, <Board title="That's how you got..."><Ham x={700} y={260} s={1.1} smoked /><rect x={1060} y={420} width={360} height={200} rx={20} fill="#E89A8A" {...out} /><path d="M 1080 470 q 40 -20 80 0 t 80 0 t 80 0 t 60 0 M 1080 540 q 40 -20 80 0 t 80 0 t 80 0 t 60 0" stroke="#F6E0D8" strokeWidth={14} fill="none" /><Txt x={700} y={760} size={60}>ham</Txt><Txt x={1240} y={760} size={60}>bacon</Txt></Board>],
  [105.8, <Cards a={"Buys\ntime"} b={"Changes\nthe food"} okA={20} gold={1} />],
  // smoke
  [109.2, <><FarmKitchen smoke={1} from={[420, 500, 1.4]} to={[420, 460, 1.5]} /><Big t={"Trick 2: *smoke*"} size={140} y={300} dim={0.2} /></>],
  [112.6, <><FarmKitchen smoke={1} from={[440, 330, 1.7]} to={[440, 300, 1.8]} /><Tag t="Days above a smoky fire" /></>],
  [116.2, <><FarmKitchen smoke={1} from={[420, 620, 1.3]} to={[420, 600, 1.35]} /><Tag t="Smoke dries it and fights bacteria" /></>],
  [119.4, <Board title="Smoked..."><HangFish x={500} y={260} s={1.3} /><Ham x={960} y={240} s={0.9} smoked /><Sausages x={1260} y={430} s={1.1} n={5} /><Txt x={500} y={820} size={54}>fish</Txt><Txt x={960} y={820} size={54}>ham</Txt><Txt x={1400} y={820} size={54}>sausages</Txt></Board>],
  // drying
  [123.4, <><Table from={[960, 500, 1]} to={[960, 500, 1.06]}><DryString x={200} y={180} w={700} kind="apple" /><DryString x={1020} y={180} w={700} kind="pea" /></Table><Big t={"Trick 3: *drying*"} size={140} y={760} dim={0.2} /></>],
  [126.6, <><Table from={[960, 420, 1.3]} to={[1000, 420, 1.4]}><DryString x={200} y={180} w={540} kind="apple" /><DryString x={760} y={200} w={420} kind="pea" /><DryString x={1200} y={180} w={540} kind="herb" /></Table><Tag t="Fruit, peas, beans and herbs" sub="in the sun or by the fire" /></>],
  [130.2, <><FarmKitchen from={[420, 760, 1.6]} to={[420, 760, 1.7]} /><Tag t="Dried peas: stored all winter" sub="then boiled into thick soup" /></>],
  // pickling and fermenting
  [134.4, <><Table from={[960, 600, 1]}><Jar x={700} y={900} s={1.4} kind="pickle" /><Jar x={1220} y={900} s={1.4} kind="kraut" /></Table><Big t={"Trick 4: *pickling*"} size={130} y={260} dim={0.2} /></>],
  [137.6, <><Table from={[700, 700, 2.1]} to={[700, 700, 2.3]}><Jar x={700} y={900} s={1.4} kind="pickle" /><Jar x={1220} y={900} s={1.4} kind="kraut" /></Table><Tag t="Vinegar: too sour for most microbes" /></>],
  [141.0, <><Table from={[1220, 700, 2.1]} to={[1220, 690, 2.25]}><Jar x={700} y={900} s={1.4} kind="pickle" /><Jar x={1220} y={900} s={1.4} kind="kraut" bubbles /></Table><Tag t="Or ferment in salty water" /></>],
  [145.0, <><Table from={[1220, 760, 2.6]} to={[1220, 760, 2.8]}><Jar x={1220} y={900} s={1.4} kind="kraut" bubbles /></Table><Tag t="Good bacteria make acid" sub="and the tang" /></>],
  [149.0, <Cards title="Salt picks the winner" a={"Good\nbacteria"} b={"Bad\nbacteria"} okA={20} cb={30} />],
  [153.4, <><Pantry from={[420, 400, 1.8]} to={[440, 400, 1.9]} /><Big t={"A tiny, *managed*\nworld"} size={110} y={820} dim={0.2} /></>],
  // sugar
  [157.6, <><Table from={[960, 600, 1]}><Jar x={960} y={900} s={1.6} kind="jam" /></Table><Big t={"Trick 5: *sugar*"} size={140} y={260} dim={0.2} /></>],
  [161.8, <><Table from={[960, 720, 2]} to={[960, 720, 2.2]}><Jar x={960} y={900} s={1.6} kind="jam" /></Table><Tag t="Sugar soaks up the water" sub="mould struggles" /></>],
  [165.6, <><Feast from={[960, 600, 1.3]} to={[960, 600, 1.35]} /><Stamp t="A luxury" at={20} y={300} size={120} /><Tag t="Sugar was expensive" /></>],
  [169.0, <><Pantry from={[500, 420, 1.9]} to={[520, 420, 2]} /><Tag t="Summer fruit for the colder months" /></>],
  [173.0, <><FarmKitchen from={[600, 600, 1.2]} to={[600, 600, 1.25]} /><Tag t="...if you could afford sugar and fuel" /></>],
  // fat
  [176.4, <><Table from={[960, 600, 1]}><PottedPot x={960} y={940} s={1.6} seal={0} /></Table><Big t={"Trick 6: *fat*"} size={140} y={260} dim={0.2} /></>],
  [179.6, <><Table from={[960, 720, 1.6]} to={[960, 720, 1.7]}><Lerp at={10} d={70} r={(k) => <PottedPot x={960} y={940} s={1.6} seal={k} />} /></Table><Tag t="Pour melted fat over the top" /></>],
  [183.6, <><Table from={[960, 640, 2.2]} to={[960, 640, 2.35]}><PottedPot x={960} y={940} s={1.6} /></Table><Tag t="It sets into an airtight seal" /></>],
  [187.0, <Board title="Potted meat"><PottedPot x={960} y={860} s={1.8} /></Board>],
  // THE CATCH
  [190.4, <Two a="But there's a catch:" b="it changes the food" />],
  [193.4, <Cards a={"Salted\npork"} b={"Fresh\npork"} title="Not the same" />],
  [197.0, <Cards a={"Pickled\ncabbage"} b={"Pickled\nmilk?"} cb={24} />],
  // KEEP IT COOL
  [200.2, <><Pantry from={[960, 540, 1]} to={[960, 540, 1.05]} /><Big t={"Plan B: keep it *cool*"} size={120} /></>],
  [203.4, <><Pantry from={[960, 300, 1.6]} to={[960, 300, 1.7]} /><Tag t="A stone pantry, north side" /></>],
  [207.0, <><Cellar from={[960, 540, 1]} to={[960, 640, 1.2]} /><Tag t="A cellar: cool all year" /></>],
  [211.6, <><Springhouse cut={false} from={[960, 600, 1.05]} to={[960, 620, 1.12]} /><Tag t="Some farms had a springhouse" /></>],
  [215.2, <><Springhouse from={[960, 700, 1.2]} to={[960, 720, 1.3]} /><Tag t="A stone hut over a cold stream" /></>],
  [218.6, <><Springhouse from={[960, 860, 2]} to={[1000, 860, 2.15]} /><Tag t="Milk and butter in running water" /></>],
  [222.0, <Cards a={"Natural\ncooling"} b={"A\nfreezer"} okA={16} cb={30} />],
  [225.4, <><Springhouse cut={false} mood="warm" from={[960, 600, 1.1]} to={[960, 600, 1.05]} /><Tag t="Less help in hot weather" /></>],
  // ICE HOUSES
  [229.6, <><IceHouse cut={false} summer from={[960, 400, 1.1]} to={[960, 400, 1.15]} /><Big t={"Real cold\nin *summer*?"} size={130} /></>],
  [233.6, <><IceHouse cut={false} from={[960, 380, 1.4]} to={[960, 380, 1.5]} /><Big t={"*Ice houses*"} size={150} y={820} dim={0.15} /></>],
  [236.8, <><IceHouse cut={false} from={[960, 400, 1]} to={[960, 420, 1.06]} /><Tag t="From the 1600s" sub="on wealthy estates" /></>],
  [240.4, <><IceHouse fill={0} from={[960, 560, 1.05]} to={[960, 600, 1.12]} /><Tag t="Domed brick, dug deep, shaded by trees" /></>],
  [244.8, <><Pond from={[900, 640, 1.2]} to={[920, 640, 1.3]} /><Tag t="Winter: cut ice from frozen ponds" /></>],
  [248.8, <><Lerp d={90} r={(k) => <IceHouse fill={k} snow from={[960, 640, 1.3]} />} /><Tag t="Packed in straw, stacked inside" /></>],
  [252.0, <><IceHouse from={[960, 800, 2.2]} to={[960, 800, 2.4]} /><Tag t="Straw traps air and slows melting" /></>],
  [255.2, <><IceHouse summer from={[960, 540, 1]} to={[960, 540, 1.05]} /><Tag t="The deep, shaded building helps too" /></>],
  [258.6, <Two a="A winter harvest," b="kept for summer" />],
  [262.0, <><IceHouse summer from={[960, 700, 1.5]} to={[960, 700, 1.6]} /><Tag t="Well insulated, it lasts through summer" /></>],
  [265.0, <><Feast from={[960, 540, 1]} to={[960, 540, 1.06]} /><Tag t="Cold drinks, iced puddings" /></>],
  [268.4, <><Feast from={[1100, 620, 1.6]} to={[1100, 620, 1.7]} /><Tag t="Fish and meat fresh for a grand dinner" /></>],
  [271.4, <><Feast from={[960, 540, 1.1]} to={[960, 540, 1.05]} /><Stamp t="For the rich" at={14} y={300} size={120} /></>],
  [275.0, <><Farmyard pig={false} mood="day" from={[700, 760, 1.4]} to={[700, 760, 1.5]} /><Tag t="Most families: no ice in summer..." /></>],
  // THE ICE KING
  [278.6, <><Wharf from={[960, 540, 1]} to={[960, 540, 1.06]} /><Tag t="Boston, early 1800s" sub="Frederic Tudor" /></>],
  [283.0, <><Wharf from={[820, 700, 1.6]} to={[820, 700, 1.7]} /><Big t={"Everyone thought\nhe was *mad*"} size={120} y={300} dim={0.2} /></>],
  [286.0, <><Pond workers={false} from={[960, 540, 1]} to={[960, 560, 1.06]} /><Tag t="New England: lakes full of ice" /></>],
  [289.0, <><HotPort ship={false} from={[960, 540, 1]} to={[960, 540, 1.06]} /><Tag t="The Caribbean: no ice at all" /></>],
  [292.0, <><OpenSea from={[960, 540, 1.05]} to={[960, 540, 1.1]} /><Big t={"So why not\n*ship* it?"} size={130} y={300} dim={0.2} /></>],
  [295.0, <Board title="1806"><Lerp d={40} r={(k) => <g transform="translate(160 120) scale(0.83)"><IceMap stops={1} draw={k} /></g>} /></Board>],
  [298.6, <><HotPort melt={1} from={[620, 780, 1.6]} to={[620, 780, 1.7]} /><Tag t="Much of it melted" sub="he lost money" /></>],
  [301.6, <Sawdust />],
  [305.0, <><OpenSea from={[960, 640, 1.4]} to={[1000, 640, 1.5]} /><Tag t="Protected at every stage" /></>],
  [308.4, <><HotPort melt={0.4} from={[800, 700, 1.3]} to={[800, 700, 1.4]} /><Tag t="Every stop: another chance to melt" /></>],
  [311.6, <><IceHouse cut={false} summer from={[960, 400, 1.05]} to={[960, 400, 1.1]}><Palm x={1180} y={480} s={0.8} /><Palm x={700} y={480} s={0.7} /></IceHouse><Tag t="He built ice houses at the ports" /></>],
  [315.0, <><OpenSea hot from={[960, 540, 1]} to={[960, 540, 1.06]} /><Tag t="A race against the weather" /></>],
  [318.8, <Board title="1830s"><Lerp d={60} r={(k) => <g transform="translate(160 120) scale(0.83)"><IceMap stops={2} draw={k} /></g>} /></Board>],
  [322.4, <><OpenSea name="TUSCANY" from={[960, 720, 1.4]} to={[980, 720, 1.5]} /><Tag t="The Tuscany" sub="Boston to Calcutta" /></>],
  [326.0, <><OpenSea hot from={[960, 540, 1.05]} to={[960, 540, 1.1]} /><Big t={"*Four months*\nin the tropics"} size={120} y={300} dim={0.2} /></>],
  [329.4, <><HotPort place="india" from={[600, 720, 1.3]} to={[600, 720, 1.4]} /><Tag t="Much of it arrived still frozen" /></>],
  [332.6, <><Wharf from={[820, 700, 1.7]} to={[820, 700, 1.8]} /><Big t={"The *Ice King*"} size={140} y={300} dim={0.2} /></>],
  [335.6, <><Wharf blocks={6} ship={false} from={[960, 540, 1]} to={[960, 540, 1.05]} /><Tag t="The ice trade grew huge" /></>],
  [338.8, <><IceboxKitchen iceman={false} open from={[780, 600, 1.4]} to={[780, 600, 1.5]} /><Tag t="Wooden iceboxes, lined with metal" /></>],
  [341.8, <><IceboxKitchen from={[960, 560, 1.05]} to={[1000, 560, 1.1]} /><Tag t="The iceman: a fresh block every few days" /></>],
  // THE TWIST — the tin can
  [344.8, <Two a="The biggest twist" b="isn't ice..." />],
  [348.0, <Board title="France, 1795"><Certificate x={960} y={560} s={1.2} title="PRIZE" year="1795" /></Board>],
  [351.4, <Two a="A better way to feed" b="the army" />],
  [354.8, <><Workshop boil={false} from={[600, 620, 1.3]} to={[600, 620, 1.4]} /><Tag t="Nicolas Appert" sub="a confectioner" /></>],
  [358.4, <><Workshop from={[960, 540, 1]} to={[960, 540, 1.05]} /><Tag t="Seal food in glass jars..." /></>],
  [362.0, <><Workshop from={[860, 660, 1.8]} to={[860, 660, 1.95]} /><Tag t="...then heat them in boiling water" /></>],
  [365.4, <><Workshop from={[960, 540, 1.1]} to={[960, 540, 1.05]} /><Big t={"Germs? Nobody\nknew *yet*"} size={120} /></>],
  [368.6, <Board title="Prize won"><Certificate x={960} y={560} s={1.2} title="WINNER" year="1810" /></Board>],
  [371.6, <Board title="England, 1810"><Certificate x={640} y={560} s={1} title="PATENT" year="1810" /><Can x={1300} y={820} s={1.1} /></Board>],
  [375.4, <><Cannery from={[960, 540, 1]} to={[960, 540, 1.06]} /><Tag t="London: tins for the Royal Navy" /></>],
  [379.0, <><OpenSea from={[960, 600, 1.1]} to={[960, 600, 1.15]} mood="cold">{winter}</OpenSea><Tag t="...and for explorers" /></>],
  [382.2, <Board title="Thick and heavy"><Can x={960} y={900} s={1.7} /></Board>],
  [385.2, <Board title="Can opener?"><Opener x={960} y={560} s={2.2} /><Cross x={960} y={560} r={220} at={14} /></Board>],
  [388.4, <Cards a={"Sealed for\nlong trips"} b={"Dinner?"} okA={16} cb={34} />],
  [392.4, <><Camp tool="none" expr="shock" from={[1000, 760, 1.7]} to={[1000, 760, 1.8]} /><Tag t="No neat little pull tab" /></>],
  [396.0, <Board title="Bring your own tools"><Can x={820} y={900} s={1.5} /><Chisel x={1380} y={820} s={1.4} strike={false} /></Board>],
  [400.4, <Instructions />],
  [404.4, <><Camp tool="bayonet" from={[1100, 680, 1.3]} to={[1100, 680, 1.4]} /><Tag t="Soldiers used bayonets, knives..." /></>],
  [407.6, <><Camp tool="rock" expr="shock" from={[1100, 680, 1.4]} to={[1100, 680, 1.5]} /><Tag t="...or even rocks" /></>],
  [410.8, <Board title="1850s: the can opener"><Opener x={960} y={560} s={2.2} /><Check x={960} y={820} at={16} /></Board>],
  [414.0, <Cards title="About 45 years apart" a={"Tin can\n1810"} b={"Can opener\n1850s"} gold={1} />],
  [417.6, <><Camp tool="opener" expr="worry" from={[1100, 680, 1.4]} to={[1100, 680, 1.5]} /><Tag t="Still awkward. Still dangerous." /></>],
  [420.8, <Two a="Convenience arrived" b="in stages" />],
  // THE HONEST CATCH
  [423.8, <Two title="The honest catch" a="Food could" b="still spoil" />],
  [427.0, <><Pantry mood="dark" from={[1480, 380, 1.8]} to={[1480, 380, 1.9]} /><Tag t="Bad storage or a failed seal" /></>],
  [430.4, <Tiles items={["Salt:\nthe taste", "Smoke:\nfuel", "Ice:\nlabour"]} />],
  [434.4, <><Cannery from={[1200, 640, 1.5]} to={[1200, 640, 1.6]} /><Tag t="Canning needed sound processing" /></>],
  [437.8, <><Pond from={[960, 700, 1.3]} to={[960, 700, 1.4]} mood="dusk" /><Tag t="City-pond ice: not always clean" /></>],
  [441.0, <><FarmKitchen from={[960, 540, 1]} to={[960, 540, 1.05]} /><Big t={"Keeping food safe\ntook *skill*"} size={120} /></>],
  // TODAY
  [444.2, <><ModernKitchen open={0} from={[960, 540, 1]} to={[1000, 540, 1.06]} /><Tag t="Think how much has changed" /></>],
  [447.4, <><ModernKitchen from={[1090, 540, 1.3]} to={[1090, 540, 1.4]} /><Tag t="A quiet box, every hour of the year" /></>],
  [450.8, <Cards a={"Strawberries\nin winter"} b={"Ice cream\nin a heatwave"} />],
  [454.0, <><Shelf from={[960, 540, 1]} to={[960, 540, 1.05]} /><Tag t="And yet, we still eat..." /></>],
  [457.4, <><Shelf from={[700, 360, 1.6]} to={[760, 360, 1.7]} /><Tag t="...because the old ways taste good" /></>],
  [460.6, <><ModernKitchen who="modern" from={[1200, 560, 1.15]} to={[1200, 560, 1.25]} /><Tag t="Next time you open the fridge..." /></>],
  [463.6, <><Split a={<Farmyard family={false} from={[1100, 760, 1.5]} />} b={<OpenSea hot from={[960, 600, 1.2]} />} /><Tag t="...the pig, the ice ship..." /></>],
  [466.6, <><Camp from={[1100, 680, 1.3]} to={[1100, 680, 1.4]} /><Tag t="...and the soldier with a hammer" /></>],
  // QUESTION + NEXT
  [469.6, <Two title="Question for the comments" a="Your fridge breaks" b="for a whole year" />],
  [473.4, <Tiles title="Which do you use first?" items={["Salting", "Smoking", "Pickling", "Ice\nhouse"]} />],
  [478.0, <NextUp />],
];

const OUTRO_SCENES = [
  <Farmyard key="a" from={[960, 560, 1.02]} />,
  <FarmKitchen key="b" smoke={0.8} from={[700, 540, 1.1]} />,
  <IceHouse key="c" from={[960, 560, 1.05]} />,
  <OpenSea key="d" hot from={[960, 600, 1.1]} />,
  <Camp key="e" from={[1000, 640, 1.2]} />,
];

const AMB: [number, number, "river" | "water" | "wind" | "fire" | "clock", number][] = [
  [19.6, 22.6, "fire", 0.06],
  [22.6, 25.6, "wind", 0.06],
  [49.6, 56.0, "fire", 0.06],
  [83.6, 86.6, "fire", 0.05],
  [90.6, 94.6, "fire", 0.05],
  [98.4, 102.8, "fire", 0.05],
  [109.2, 119.4, "fire", 0.07],
  [130.2, 134.4, "fire", 0.05],
  [211.6, 222.0, "river", 0.08],
  [244.8, 252.0, "wind", 0.07],
  [278.6, 286.0, "wind", 0.06],
  [292.0, 295.0, "water", 0.06],
  [305.0, 308.4, "water", 0.06],
  [315.0, 318.8, "water", 0.06],
  [322.4, 329.4, "water", 0.06],
  [354.8, 368.6, "fire", 0.05],
  [375.4, 379.0, "fire", 0.05],
  [392.4, 396.0, "fire", 0.05],
  [404.4, 410.8, "fire", 0.05],
  [417.6, 420.8, "fire", 0.05],
];

export const FridgeEpisode: React.FC = () => (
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
      <Outro next={["How did people stay", "cool before AC?"]} scenes={OUTRO_SCENES} />
    </Sequence>
    <Audio src={staticFile("tt10/voiceover.mp3")} />
    <Captions cues={CUES} />
  </AbsoluteFill>
);

