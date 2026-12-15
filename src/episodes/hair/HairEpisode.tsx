import React from "react";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Sfx } from "../../components/sfx";
import { ease } from "../../lib/anim";
import { Big, Captions, Count, out, Stamp, T, Tag } from "../../timetales/kit";
import { Folk } from "../../timetales/Folk";
import { Board, Split, Txt } from "../castles/sets";
import { Heads, Timeline } from "../colosseum/sets";
import { Courtyard } from "../toilet/sets";
import { Outro, OUTRO_FRAMES } from "../../timetales/Outro";
import { CUES } from "./captions";
import { Amla, Basin, Bottle, Brighton, Brush, Bust, Certificate, Chamomile, CoffeeHouse, Dressing, Egg, Egypt, Flask, HairFrame, Hearth, HerbBook, Lab, LyeBarrel, P, Packet, Phial, PomJar, Reetha, RomanBath, Rosemary, Sage, Salon, Shikakai, Shower, SteamRoom, Strigil, Vanity, WigStand } from "./sets";

const FPS = 30;
const CONTENT_END = Math.round(498.2 * FPS);
export const HAIR_DURATION = CONTENT_END + OUTRO_FRAMES;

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

const List: React.FC<{ title: string; items: string[]; n: number; fresh?: number; mark?: "check" | "none" }> = ({ title, items, n, fresh = 1, mark = "check" }) => {
  const f = useCurrentFrame();
  return (
    <Board title={title}>
      {items.slice(0, n).map((t, i) => {
        const at = i >= n - fresh ? 6 + (i - (n - fresh)) * 10 : 0;
        const k = i >= n - fresh ? ease(f, at, 14) : 1;
        return (
          <g key={t} opacity={k} transform={`translate(${(1 - k) * 60} 0)`}>
            <rect x={410} y={230 + i * 150} width={1100} height={116} rx={58} fill={T.paper} {...out} />
            <Txt x={1000} y={306 + i * 150} size={54}>{t}</Txt>
            {mark === "check" ? <Check x={510} y={294 + i * 150} at={at + 8} /> : null}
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

/** Labelled tiles in a row. */
const Tiles: React.FC<{ title?: string; items: string[]; w?: number }> = ({ title, items, w = 340 }) => {
  const f = useCurrentFrame();
  const gap = Math.min(w + 40, 1700 / items.length);
  return (
    <Board title={title}>
      {items.map((t, i) => {
        const a = ease(f, 4 + i * 7, 12);
        return (
          <g key={t} opacity={a} transform={`translate(${960 + (i - (items.length - 1) / 2) * gap} ${560 + (1 - a) * 40})`}>
            <rect x={-(gap - 40) / 2} y={-150} width={gap - 40} height={300} rx={30} fill={T.paper} {...out} />
            <Txt x={0} y={20} size={Math.min(58, gap / 5.2)}>{t}</Txt>
          </g>
        );
      })}
    </Board>
  );
};

/** Word meaning changing step by step. */
const STEPS = ["Massage", "Head massage", "Washing hair", "A product"];
const Steps: React.FC<{ n: number }> = ({ n }) => {
  const f = useCurrentFrame();
  return (
    <Board title={"How “shampoo” changed"}>
      {STEPS.map((t, i) => {
        const k = i < n ? (i === n - 1 ? ease(f, 6, 12) : 1) : 0.15;
        const x = 270 + i * 460;
        return (
          <g key={t} opacity={k}>
            <rect x={x - 190} y={440} width={380} height={200} rx={30} fill={i === n - 1 ? T.gold : T.paper} {...out} />
            <Txt x={x} y={555} size={48}>{t}</Txt>
            {i < 3 ? <path d={`M ${x + 200} 540 h 50 l -16 -16 m 16 16 l -16 16`} stroke={T.ink} strokeWidth={10} fill="none" strokeLinecap="round" /> : null}
          </g>
        );
      })}
    </Board>
  );
};

const Mahomed: React.FC<{ title?: string; children?: React.ReactNode }> = ({ title = "Sake Dean Mahomed", children }) => (
  <Board title={title}>
    <Folk x={600} y={940} s={1.15} who="deen" pose="wave" expr="smile" />
    {children}
  </Board>
);

const Kings: React.FC<{ names?: boolean }> = ({ names }) => (
  <Board title={"“Shampooing Surgeon”"}>
    <Folk x={620} y={920} s={1} who="king" pose="stand" />
    <Folk x={1300} y={920} s={1} who="king" pose="stand" flip seed={4} />
    <Folk x={960} y={940} s={0.9} who="deen" pose="hold" expr="smile" />
    {names ? <><Txt x={620} y={1000} size={44}>George IV</Txt><Txt x={1300} y={1000} size={44}>William IV</Txt></> : null}
  </Board>
);

const Poster: React.FC<{ title?: string }> = ({ title }) => (
  <Board title={title}>
    <rect x={660} y={200} width={600} height={720} fill="#F4ECD8" {...out} />
    <rect x={690} y={230} width={540} height={660} fill="none" stroke={P.red} strokeWidth={6} />
    <Txt x={960} y={330} size={50} fill={P.red}>SHAMPOOING</Txt>
    <Txt x={960} y={400} size={34}>Indian medicated</Txt>
    <Txt x={960} y={450} size={34}>vapour bath</Txt>
    <Txt x={960} y={580} size={44}>cures aches,</Txt>
    <Txt x={960} y={640} size={44}>stiff joints,</Txt>
    <Txt x={960} y={700} size={44}>and more!</Txt>
    <Txt x={960} y={840} size={30} fill="#6A5A44">BRIGHTON</Txt>
  </Board>
);

const NextUp: React.FC = () => (
  <Board>
    <Txt x={960} y={420} size={70} fill="#6A5A44">Next time</Txt>
    <Txt x={960} y={560} size={104}>How did people keep food</Txt>
    <Txt x={960} y={690} size={104} fill={T.red}>fresh before fridges?</Txt>
  </Board>
);

const lady = <Folk x={760} y={1060} s={1.05} who="georgeW" pose="stand" />;
const hairItems = ["Washed", "Brushed", "Oiled", "Dyed", "Powdered"];

/* ---------- the shots: [start second, shot], every shot 3–5 s ---------- */

export const CUTS: [number, React.ReactNode][] = [
  // HOOK — the bottles, then 1780 London
  [0, <><Shower pop from={[760, 520, 1.3]} to={[760, 520, 1.2]} /><Tag t="Count the bottles" delay={10} /></>],
  [3.0, <><Shower from={[620, 520, 1.9]} to={[700, 520, 2.05]} /><Tag t="Shampoo, conditioner, dandruff..." /></>],
  [6.0, <><Shower from={[960, 540, 1.05]} to={[960, 540, 1]} /><Big t={"Shine. *Volume.*"} size={130} delay={10} /></>],
  [9.0, <><Dressing from={[960, 540, 1]} to={[960, 560, 1.06]}>{lady}</Dressing><Tag t="London, 1780" sub="a townhouse" /></>],
  [12.3, <><Dressing from={[1000, 560, 1.4]} to={[1060, 560, 1.5]}><Folk x={900} y={1060} s={1.05} who="georgeW" pose="point" expr="smile" /></Dressing><Tag t="Getting ready for a party" /></>],
  [15.8, <><Dressing from={[960, 540, 1]} to={[960, 540, 1.05]}><Bust x={960} y={760} s={0.95} /></Dressing><Tag t="Piled high, greased, powdered" /></>],
  [18.9, <><Dressing from={[960, 440, 1.3]} to={[960, 440, 1.4]}><Bust x={960} y={760} s={0.95} /></Dressing><Big t={"Unwashed\nfor *weeks*"} size={120} y={780} /></>],
  // THE MYTH
  [22.0, <Board title="The usual story"><Txt x={960} y={520} size={100}>People in the past had</Txt><Txt x={960} y={660} size={110} fill={T.red}>dirty, smelly hair</Txt></Board>],
  [25.6, <><Board title="The usual story"><Txt x={960} y={520} size={100}>No shampoo, no shower...</Txt><Txt x={960} y={660} size={110} fill={T.red}>so nobody bothered?</Txt></Board><Stamp t="Wrong" at={40} y={860} size={110} /></>],
  [29.2, <><Vanity from={[960, 540, 1]} to={[960, 560, 1.06]}><Folk x={1260} y={1000} s={1} who="victW" pose="hold" item={<Brush x={0} y={0} s={0.4} rot={-30} />} /></Vanity><Tag t="People always cared about their hair" /></>],
  [32.4, <Tiles items={hairItems} />],
  [35.6, <><Tiles items={hairItems} /><Big t={"...in ways that would\n*surprise you*"} size={100} y={860} dim={0.2} /></>],
  [38.6, <Board title="And the word itself..."><Txt x={960} y={500} size={150} fill={T.red}>{"“shampoo”"}</Txt><Txt x={960} y={650} size={60}>didn't even mean washing hair at first</Txt><Q x={1500} y={400} at={30} size={140} /></Board>],
  [42.9, <><Shower from={[960, 540, 1]} to={[960, 540, 1.06]} /><Big t={"How did people wash\n*before shampoo?*"} size={110} /></>],
  [46.2, <><CoffeeHouse from={[960, 540, 1]} to={[960, 540, 1.06]} /><Tag t="Something to wait for" /></>],
  [49.2, <><CoffeeHouse from={[960, 480, 1.6]} to={[960, 480, 1.7]} /><Tag t="London's first Indian restaurant..." /></>],
  [52.4, <><SteamRoom from={[960, 540, 1.05]} to={[960, 540, 1.1]} /><Big t={"We'll meet\n*him* later"} size={130} /></>],
  // WATER AND A SCRUB
  [55.6, <><Courtyard from={[960, 760, 1.3]} to={[960, 760, 1.4]}><Basin x={960} y={860} s={1.2} /><Folk x={640} y={1000} s={0.9} who="servant" pose="hold" /></Courtyard><Tag t="Start simple: water and a scrub" /></>],
  [58.7, <Tiles title="What were they removing?" items={["Dust", "Oil", "Smoke", "Styling products"]} w={380} />],
  [62.2, <><Tiles title="What were they removing?" items={["Dust", "Oil", "Smoke", "Styling products"]} w={380} /><Tag t="Each behaved differently" y={900} /></>],
  [65.4, <Cards a={"A rinse:\nloose dirt"} b={"Alkaline wash:\ncuts grease"} />],
  [68.7, <><Cards a={"A rinse:\nloose dirt"} b={"Alkaline wash:\ncuts grease"} gold={1} /><Stamp t="...but stings" at={10} x={1350} y={820} size={90} /></>],
  [71.8, <><Courtyard from={[960, 600, 1.05]} to={[960, 600, 1.1]}><Basin x={960} y={860} s={1.2} /></Courtyard><Big t={"Clean today,\n*not worse tomorrow*"} size={110} /></>],
  // ANCIENT EGYPT
  [75.1, <><Egypt from={[960, 540, 1]} to={[960, 560, 1.06]}><Folk x={700} y={1000} s={0.95} who="egyptB" pose="walk" /><Folk x={1250} y={1000} s={0.95} who="egyptian" pose="stand" flip /></Egypt><Tag t="Ancient Egypt" /></>],
  [79.6, <><Egypt from={[800, 620, 1.7]} to={[800, 600, 1.85]}><Folk x={800} y={1000} s={0.95} who="egyptB" pose="shrug" expr="smile" /></Egypt><Tag t="Shaved heads: cooler, and no lice" /></>],
  [82.6, <><Egypt from={[1100, 600, 1.3]} to={[1100, 600, 1.4]}><WigStand x={1300} y={900} s={1.4} /><Folk x={860} y={1000} s={0.95} who="egyptB" pose="point" /></Egypt><Tag t="Wigs for special occasions" sub="human hair or plant fibres" /></>],
  [86.6, <><Egypt from={[1100, 700, 1.4]} to={[1100, 700, 1.5]}><WigStand x={1300} y={900} s={1.4} /><Basin x={820} y={960} s={1} /></Egypt><Tag t="The wig could be cleaned" sub="the head stayed easy to wash" /></>],
  [90.6, <><Egypt from={[800, 560, 2]} to={[800, 560, 2.15]}><Folk x={800} y={1000} s={0.95} who="egyptB" pose="stand" /></Egypt><Tag t="Easier to check for lice" /></>],
  [93.6, <><Egypt from={[960, 600, 1.2]} to={[960, 600, 1.26]}><Folk x={700} y={1000} s={0.95} who="egyptB" pose="stand" /><Folk x={1200} y={1000} s={0.95} who="scholarW" pose="wave" flip /></Egypt><Tag t="Not everyone shaved" /></>],
  [96.6, <Tiles title="Hair could be..." items={["Practical", "Status", "Ritual"]} />],
  [99.9, <><Egypt from={[1300, 600, 1.6]} to={[1300, 600, 1.7]}><WigStand x={1300} y={900} s={1.4} /></Egypt><Tag t="A new look, without waiting" /></>],
  // ROME
  [103.4, <><RomanBath from={[960, 540, 1]} to={[960, 560, 1.06]}><Folk x={1500} y={800} s={0.8} who="roman" pose="walk" flip /></RomanBath><Tag t="The Roman baths" sub="no soap, as we know it" /></>],
  [107.0, <><RomanBath from={[700, 600, 1.5]} to={[740, 600, 1.6]}><Folk x={640} y={800} s={0.85} who="worker" pose="hold" item={<Flask x={0} y={30} s={0.4} />} /></RomanBath><Tag t="Oil rubbed into the skin..." /></>],
  [110.0, <Board title="...then scraped off with a strigil"><Strigil x={1100} y={600} s={1.8} rot={-10} /><Flask x={560} y={720} s={1.3} /></Board>],
  [113.4, <><RomanBath from={[1300, 640, 1.6]} to={[1300, 640, 1.7]}><Folk x={1300} y={800} s={0.85} who="poet" pose="poke" /></RomanBath><Tag t="For hair: oils, plants, ashes" /></>],
  // ASH AND LYE
  [117.3, <><Hearth barrel={false} from={[520, 700, 1.5]} to={[520, 700, 1.6]} /><Big t={"Ashes:\n*the secret*"} size={130} /></>],
  [120.6, <><Hearth from={[1300, 640, 1.5]} to={[1300, 680, 1.6]} /><Tag t="Wood ash + water = lye" /><Sfx name="water" volume={0.25} /></>],
  [123.7, <Board title="Lye is alkaline"><LyeBarrel x={600} y={820} s={0.9} /><Txt x={1300} y={520} size={80}>it cuts</Txt><Txt x={1300} y={630} size={100} fill={T.red}>grease</Txt></Board>],
  [127.0, <><Hearth tub from={[1500, 700, 1.4]} to={[1500, 700, 1.5]}><Folk x={1460} y={1000} s={0.9} who="peasant" pose="poke" /></Hearth><Tag t="Medieval Europe: lye for laundry..." /></>],
  [130.2, <><Hearth tub from={[960, 600, 1.05]} to={[960, 600, 1.1]}><Folk x={1460} y={1000} s={0.9} who="peasant" pose="hold" expr="smile" /></Hearth><Tag t="...and sometimes hair. It worked." /></>],
  [133.4, <><Hearth from={[1300, 640, 1.3]} to={[1300, 640, 1.4]}><Folk x={900} y={1000} s={0.9} who="peasant" pose="shrug" expr="shock" /></Hearth><Big t={"But lye is *harsh*"} size={130} /><Tag t="Too much burns your scalp" y={940} delay={30} /></>],
  [136.9, <Board title="Its strength varied"><Basin x={620} y={640} s={1.3} c="#9A7A5A" /><Basin x={1300} y={640} s={1.3} c="#5A4A3A" /><Txt x={620} y={800} size={50}>weak</Txt><Txt x={1300} y={800} size={50} fill={T.red}>strong</Txt></Board>],
  [140.0, <Cards a={"For laundry:\nfine"} b={"For your scalp:\ntoo rough"} cb={30} />],
  [143.2, <List title="So people mixed methods" items={["Rinse", "Brush", "Oil", "Wash when needed"]} n={2} fresh={2} />],
  [146.2, <List title="So people mixed methods" items={["Rinse", "Brush", "Oil", "Wash when needed"]} n={4} fresh={2} />],
  // HERBS
  [149.2, <><Hearth barrel={false} from={[960, 540, 1.05]} to={[960, 540, 1.1]}><Chamomile x={1300} y={900} s={0.9} /><Rosemary x={1500} y={900} s={1} /><Sage x={1700} y={900} s={1} /></Hearth><Tag t="Softened with herbs" /></>],
  [152.6, <><HerbBook n={0} from={[960, 540, 1]} to={[960, 540, 1.05]} /><Tag t="Medieval health books" /></>],
  [155.6, <><Lerp d={60} r={(k) => <HerbBook n={Math.ceil(k * 3)} from={[1380, 700, 1.4]} to={[1380, 700, 1.45]} />} /><Tag t="Chamomile, rosemary, sage" /></>],
  [158.8, <Board title="Chamomile"><Chamomile x={760} y={900} s={1.8} /><Txt x={1300} y={520} size={64}>said to brighten</Txt><Txt x={1300} y={610} size={64}>fair hair</Txt></Board>],
  [162.0, <><HerbBook from={[960, 540, 1.05]} to={[960, 540, 1]} /><Big t={"Cures dandruff...\n*and grey hair?*"} size={110} /><Stamp t="Big promises" at={40} y={860} size={90} /></>],
  // INDIA
  [165.2, <><Courtyard from={[960, 540, 1]} to={[960, 560, 1.06]}><Folk x={760} y={1000} s={0.95} who="indusW" pose="walk" /></Courtyard><Tag t="India: something gentler" /></>],
  [168.2, <Board title="Soapnuts: reetha"><Reetha x={960} y={560} s={1.6} /></Board>],
  [171.9, <><Board title="Rubbed in water..."><Basin x={960} y={700} s={1.8} foam={1} /><Reetha x={960} y={380} s={0.8} n={3} /></Board><Tag t="...they make a natural foam" y={940} /></>],
  [175.7, <Board title="Shikakai"><Shikakai x={760} y={580} s={1.4} /><Txt x={1300} y={560} size={60}>a mild hair wash</Txt></Board>],
  [179.3, <Board title="Boiled with amla"><Amla x={700} y={560} s={1.2} /><Reetha x={1350} y={560} s={0.8} n={3} /><Shikakai x={1350} y={560} s={0.5} /></Board>],
  [182.5, <><Courtyard from={[960, 760, 1.4]} to={[960, 760, 1.5]}><Folk x={900} y={1000} s={1} who="indusW" pose="kneel" /><Basin x={1150} y={960} s={0.9} foam={0.8} /></Courtyard><Tag t="Rubbed into the scalp" /></>],
  [185.8, <><Board title="Not one universal recipe"><Reetha x={500} y={560} s={0.8} n={3} /><Shikakai x={960} y={560} s={0.7} /><Amla x={1420} y={560} s={0.8} n={2} /></Board><Tag t="Local ingredients, local ways" y={900} /></>],
  [189.6, <Tiles title="Shaped by" items={["Climate", "Cost", "Custom"]} />],
  [192.6, <><Courtyard from={[960, 600, 1.15]} to={[960, 600, 1.22]}><Folk x={760} y={1000} s={0.95} who="indusW" pose="hold" /><Folk x={1160} y={1000} s={0.95} who="kurta" pose="stand" flip /></Courtyard><Tag t="A tradition of care" /></>],
  [195.6, <><Courtyard from={[960, 540, 1.05]} to={[960, 540, 1]} /><Big t={"Not a substitute\n*for a bottle*"} size={120} /></>],
  [199.3, <><Courtyard mood="dusk" from={[960, 540, 1.1]} to={[960, 540, 1.15]} /><Big t={"Remember\n*India*"} size={150} /></>],
  // EUROPE: WIGS, POMATUM AND POWDER
  [202.4, <><Salon from={[960, 540, 1]} to={[960, 560, 1.06]} /><Tag t="Back to Europe..." sub="where things got stranger" /></>],
  [205.4, <><Salon from={[960, 600, 1.2]} to={[960, 600, 1.26]}><Folk x={960} y={1040} s={1} who="wigman" pose="wave" expr="smile" /></Salon><Tag t="1600s–1700s: fashion first" /></>],
  [209.5, <><Salon from={[700, 500, 1.6]} to={[760, 500, 1.7]} /><Tag t="Wigs for men" /></>],
  [212.8, <><Board title="Why wear one?"><Folk x={620} y={940} s={1.1} who="wigman" pose="point" expr="smile" /><Txt x={1280} y={480} size={64}>to hide hair loss...</Txt><Txt x={1280} y={600} size={64} fill={T.red}>...and to be in style</Txt></Board></>],
  [217.6, <><Board title="Tall styles for women"><HairFrame x={960} y={900} s={1.4} /></Board><Tag t="Built over pads and wire frames" y={940} /></>],
  [221.7, <Board title="Pomatum"><PomJar x={960} y={800} s={1.8} /></Board>],
  [224.8, <><Board title="Pomatum"><PomJar x={760} y={800} s={1.5} /><Txt x={1340} y={520} size={60}>a scented grease</Txt><Txt x={1340} y={610} size={60} fill={T.red}>often animal fat</Txt></Board></>],
  [227.8, <><Lerp d={40} r={(k) => <Salon powder={k} from={[960, 640, 1.2]} to={[960, 640, 1.28]}><Folk x={960} y={1040} s={1} who="wigman" pose="shrug" expr="worry" /></Salon>} /><Tag t="Dusted with starch powder" /></>],
  [231.4, <><Dressing from={[960, 500, 1.1]} to={[960, 500, 1.16]}><Lerp at={10} d={30} r={(k) => <Bust x={960} y={760} s={0.95} powder={k} />} /></Dressing><Tag t="Grease soaked up, hair turned white" /></>],
  [235.0, <><Dressing from={[960, 540, 1]} to={[960, 540, 1.05]}><Bust x={960} y={760} s={0.95} /></Dressing><Big t={"Up for *days*,\neven *weeks*"} size={120} y={820} /></>],
  [239.1, <Board title="Writers of the time warned..."><Folk x={700} y={940} s={1.1} who="clerk" pose="hold" expr="worry" /><Txt x={1300} y={560} size={70} fill={T.red}>greasy, powdered hair...</Txt></Board>],
  [242.2, <><Dressing from={[960, 360, 1.4]} to={[960, 360, 1.5]}><Bust x={960} y={760} s={0.95} lice mouse /></Dressing><Tag t="...could attract lice, and even mice" /></>],
  [245.4, <><Dressing from={[960, 540, 1.05]} to={[960, 540, 1.1]}><Bust x={960} y={760} s={0.95} /></Dressing><Tag t="The goal: a shape that held" /></>],
  [249.2, <><Lerp a={1} b={0.3} d={120} r={(k) => <Salon powder={k} from={[960, 560, 1.05]} to={[960, 560, 1.1]}><Folk x={700} y={1040} s={1} who="wigman" pose="stand" /><Folk x={1200} y={1040} s={1} who="servant" pose="poke" flip /></Salon>} /><Tag t="Rebuilding it took time" /></>],
  [253.8, <Cards a={"Powder:\nlooked pale"} b={"Freshly\nwashed?"} qb />],
  [257.4, <Cards a={"Powder:\nlooked pale"} b={"Freshly\nwashed?"} cb={8} gold={0} />],
  [260.7, <><Dressing from={[960, 400, 1.3]} to={[960, 400, 1.36]}><Bust x={960} y={760} s={0.95} mouse /></Dressing><Big t={"A beauty tip\n*not heard much now*"} size={100} y={860} /></>],
  [263.9, <Board title="1795: a tax on hair powder"><Certificate x={960} y={580} s={1.2} /></Board>],
  [267.5, <><Board from={[960, 600, 1.5]} to={[960, 600, 1.6]}><Certificate x={960} y={580} s={1.2} /></Board><Tag t="A certificate, every year" /></>],
  [270.8, <><Salon wigs={2} mood="dusk" from={[960, 540, 1.05]} to={[960, 540, 1]} /><Tag t="Many stopped. The fashion faded." /></>],
  // VICTORIAN ADVICE
  [274.5, <><Vanity from={[960, 540, 1]} to={[960, 560, 1.06]}><Folk x={1260} y={1000} s={1} who="victW" pose="stand" /></Vanity><Tag t="The Victorians" sub="new advice again" /></>],
  [277.8, <><Vanity from={[1200, 600, 1.4]} to={[1200, 600, 1.5]}><Folk x={1260} y={1000} s={1} who="victW" pose="hold" item={<Brush x={0} y={0} s={0.4} rot={-30} />} /></Vanity><Count to={100} label="strokes every night" x={560} y={420} size={180} /></>],
  [281.0, <><Vanity from={[1260, 680, 1.8]} to={[1260, 680, 1.9]}><Folk x={1260} y={1000} s={1} who="victW" pose="hold" item={<Brush x={0} y={0} s={0.4} rot={-30} />} /></Vanity><Tag t="Spread the oils, lift the dirt" /></>],
  [284.0, <Board title="Wash it rarely"><Txt x={960} y={540} size={100}>about once</Txt><Txt x={960} y={680} size={130} fill={T.red}>a month</Txt></Board>],
  [287.5, <Board title="When you did wash it..."><Egg x={520} y={640} s={1.4} /><Phial x={960} y={760} s={1.2} label="rosemary" /><Phial x={1400} y={760} s={1.1} label="soft soap" c="#E8D8A8" /></Board>],
  [292.4, <Board title="Advice varied by guide"><Txt x={960} y={500} size={80}>Every household book</Txt><Txt x={960} y={620} size={80} fill={T.red}>said something different</Txt></Board>],
  [295.4, <><Board><Count to={100} label="brush strokes" y={440} size={240} delay={0} dur={1} /></Board><Stamp t="Not a rule" at={10} y={800} size={110} /></>],
  [298.4, <><Vanity from={[1000, 560, 1.2]} to={[1000, 560, 1.28]}><Folk x={1260} y={1000} s={1} who="victW" pose="hold" item={<Brush x={0} y={0} s={0.4} rot={-30} />} /></Vanity><Tag t="Brushing helped..." /></>],
  [301.4, <Cards a={"Brushing"} b={"Washing"} title="...but it couldn't replace" gold={1} />],
  [304.6, <><Vanity from={[960, 540, 1.05]} to={[960, 540, 1]} /><Big t={"Routines,\nnot one *daily product*"} size={110} /></>],
  // THE TWIST
  [308.0, <><Courtyard from={[960, 540, 1.05]} to={[960, 540, 1.12]} /><Big t={"Back to India:\n*the twist*"} size={130} /></>],
  [311.2, <Board title="From a Hindi word"><Txt x={960} y={560} size={160} fill={T.red}>{"“shampoo”"}</Txt></Board>],
  [314.6, <Board title="chāmpo"><Txt x={960} y={500} size={90}>to press</Txt><Txt x={960} y={640} size={90} fill={T.red}>to massage</Txt></Board>],
  [317.6, <Board title="Nothing to do with soap"><Basin x={960} y={640} s={1.6} foam={1} /><Cross x={960} y={560} r={200} at={14} /></Board>],
  [320.6, <Mahomed><Txt x={1280} y={560} size={56}>brought it to Britain</Txt></Mahomed>],
  [323.8, <Mahomed title="Born in Patna, India"><Txt x={1280} y={560} size={110} fill={T.red}>1759</Txt></Mahomed>],
  [327.2, <Board title="His journey"><Timeline stops={[["1759", "born in Patna"], ["Army", "East India Company"], ["Ireland", "sailed there"], ["England", "later moved"]]} /></Board>],
  [331.9, <><CoffeeHouse from={[960, 540, 1]} to={[960, 560, 1.06]} /><Tag t="London, 1810" sub="the Hindoostanee Coffee House" /></>],
  [336.2, <><CoffeeHouse from={[960, 460, 1.4]} to={[960, 460, 1.5]}><Folk x={1300} y={1040} s={1} who="deen" pose="wave" expr="smile" /></CoffeeHouse><Tag t="Thought to be Britain's first Indian restaurant" /></>],
  [339.2, <><CoffeeHouse closed mood="dusk" from={[960, 540, 1.05]} to={[960, 540, 1]} /><Tag t="It didn't last" /></>],
  [343.1, <><Brighton from={[960, 540, 1]} to={[960, 560, 1.06]}><Folk x={1400} y={780} s={0.7} who="deen" pose="walk" flip /></Brighton><Tag t="Brighton" sub="a bathhouse by the sea" /></>],
  [346.9, <><SteamRoom couch={false} from={[400, 560, 1.6]} to={[400, 560, 1.7]} /><Tag t="First, a steam bath..." /></>],
  [350.0, <><SteamRoom press from={[1200, 700, 1.4]} to={[1200, 700, 1.5]}><Folk x={1180} y={1000} s={0.9} who="deen" pose="poke" /></SteamRoom><Tag t="...then a full-body massage" /></>],
  [353.2, <Board title="He called it"><Txt x={960} y={580} size={150} fill={T.red}>{"“shampooing”"}</Txt></Board>],
  [356.3, <><Brighton from={[700, 600, 1.3]} to={[700, 600, 1.38]}><Folk x={500} y={780} s={0.7} who="gent" pose="walk" /><Folk x={880} y={780} s={0.7} who="lady1840" pose="walk" flip /></Brighton><Tag t="A sensation" sub="cures for aches and stiff joints, people said" /></>],
  [360.8, <Kings />],
  [365.1, <Kings names />],
  [368.4, <Steps n={2} />],
  [371.8, <Steps n={3} />],
  [374.8, <><Steps n={4} /><Tag t="An action, a service, a product" y={900} /></>],
  [379.0, <><Board title="By the late 1800s"><Phial x={960} y={800} s={1.6} label="SHAMPOO" c="#C8B8E0" /></Board></>],
  [382.0, <><Board><Phial x={960} y={800} s={1.6} label="SHAMPOO" c="#C8B8E0" /></Board><Big t={"That's the\n*flip*"} size={140} /></>],
  [385.4, <><Board title="Caring for hair: for ages"><Heads list={["egyptB", "roman", "peasant", "indusW", "victW"]} x={960} y={560} gap={300} s={1.1} /></Board></>],
  [388.4, <Tiles title="What changed was..." items={["The name", "The service", "The bottle"]} />],
  [391.4, <><Shower from={[760, 540, 1.3]} to={[760, 540, 1.4]} /><Tag t="...the factory-made bottle" /></>],
  // CHECKING THE STORY
  [394.4, <Board title="Let's check the story"><Q x={960} y={600} size={260} /></Board>],
  [397.6, <Board title="Everyone had their own methods"><Heads list={["egyptB", "roman", "monk", "indusW"]} x={960} y={560} gap={360} s={1.1} /></Board>],
  [400.8, <><Split a={<Egypt from={[1300, 600, 1.4]}><WigStand x={1300} y={900} s={1.4} /></Egypt>} b={<Courtyard from={[960, 700, 1.2]}><Basin x={960} y={880} s={1} foam={1} /></Courtyard>} /><Tag t="Egypt, Rome, Europe, South Asia" /></>],
  [404.5, <Board title="No one person"><Txt x={960} y={580} size={90} fill={T.red}>invented washing hair</Txt></Board>],
  [407.6, <Mahomed title="His real achievement"><Txt x={1280} y={560} size={64}>narrower...</Txt><Txt x={1280} y={660} size={64} fill={T.red}>and still fascinating</Txt></Mahomed>],
  [410.9, <><Brighton from={[700, 480, 1.4]} to={[700, 480, 1.5]} /><Tag t={"He made “shampooing” famous in Britain"} /></>],
  [415.0, <Steps n={4} />],
  [418.0, <Poster title="What the adverts said" />],
  [421.6, <><Poster /><Stamp t="Claims, not proof" at={8} y={560} size={100} /></>],
  // THE PRODUCT
  [425.0, <><Lab from={[960, 540, 1]} to={[960, 560, 1.06]}><Folk x={800} y={1040} s={1} who="gent" pose="hold" /></Lab><Tag t="1903: Hans Schwarzkopf" sub="a German chemist" /></>],
  [428.4, <Board title="Powdered shampoo in packets"><Packet x={760} y={560} s={1.2} rot={-6} /><Packet x={1160} y={580} s={1.2} rot={5} /></Board>],
  [431.8, <><Board title="1930s: synthetic detergents">{[0, 1, 2, 3].map((i) => <Bottle key={i} x={600 + i * 240} y={820} s={1.6} c={["#E07A9A", "#5FA8C8", "#E8B040", "#7AB86A"][i]} />)}</Board></>],
  [435.6, <><Board title="Even in hard water">
    <Basin x={600} y={640} s={1.4} film /><Txt x={600} y={800} size={48}>soap: a film</Txt>
    <Basin x={1320} y={640} s={1.4} foam={1} /><Txt x={1320} y={800} size={48} fill={T.teal}>detergent: foam</Txt>
  </Board></>],
  [440.0, <Cards title="Easier to sell" a={"Fresh herb wash\nmade at home"} b={"A packet:\nstore it, sell it"} gold={1} />],
  [444.6, <><Shower from={[760, 520, 1.25]} to={[760, 520, 1.32]} /><Tag t="A routine became a repeat purchase" /></>],
  [447.8, <List title="The promise" items={["Choose a bottle", "Follow the label", "Same result next time"]} n={3} fresh={3} />],
  [451.4, <Board title="Consistency"><Bottle x={960} y={840} s={2.4} c="#5FA8C8" label="SAME" /></Board>],
  [454.6, <><Split a={<Courtyard mood="dusk" from={[960, 760, 1.3]}><Basin x={960} y={860} s={1.2} /></Courtyard>} b={<Shower from={[700, 520, 1.3]} />} litA={0} litB={20} /><Tag t="No time to boil herbs" /></>],
  // TODAY
  [457.9, <><Shower from={[960, 540, 1]} to={[960, 540, 1.06]} /><Tag t="Think how much has changed" /></>],
  [461.0, <><Shower from={[960, 540, 1.05]} to={[960, 560, 1.1]}><Folk x={1450} y={1000} s={1.1} who="modernW" pose="hold" expr="smile" /></Shower><Tag t="Every day, or every other day" /></>],
  [464.2, <><Shower pop from={[700, 520, 1.6]} to={[700, 520, 1.7]} /><Tag t="A shampoo for every problem" /></>],
  [467.4, <Board title="And yet..."><Txt x={960} y={520} size={90}>some people now wash</Txt><Txt x={960} y={650} size={110} fill={T.red}>less often</Txt></Board>],
  [470.4, <><Board title="Milder products"><Bottle x={960} y={820} s={2.2} c="#B8D8B0" label="MILD" /></Board><Tag t="To protect the hair's natural oils" y={940} /></>],
  [473.4, <><Vanity from={[1100, 600, 1.2]} to={[1100, 600, 1.28]}><Folk x={1260} y={1000} s={1} who="victW" pose="shrug" expr="smile" item={<Brush x={0} y={0} s={0.4} rot={-30} />} /></Vanity><Big t={"The Victorians might\nhave *nodded along*"} size={100} /></>],
  [477.3, <><Shower pop from={[760, 520, 1.3]} to={[760, 520, 1.36]} /><Tag t="Next time you count the bottles..." /></>],
  [480.9, <><SteamRoom press from={[1200, 700, 1.3]} to={[1200, 700, 1.38]}><Folk x={1180} y={1000} s={0.9} who="deen" pose="poke" /></SteamRoom><Tag t="...remember a Brighton steam room" /></>],
  [485.0, <Mahomed title="...and a man from Patna"><Txt x={1280} y={560} size={64}>who had already</Txt><Txt x={1280} y={660} size={64} fill={T.red}>opened a restaurant</Txt></Mahomed>],
  [488.2, <><Hearth from={[960, 600, 1.05]} to={[960, 600, 1.1]}><Rosemary x={1700} y={1000} s={0.9} /></Hearth><Big t={"Your own wash from\n*ashes and herbs?*"} size={110} /></>],
  [491.4, <><Courtyard from={[960, 540, 1.1]} to={[960, 540, 1.16]} /><Big t={"How often would\n*you* wash?"} size={120} y={820} dim={0.25} /></>],
  [494.5, <NextUp />],
];

const OUTRO_SCENES = [5, 23, 31, 61, 101].map((i) => CUTS[i][1]);

const AMB: [number, number, "river" | "water" | "wind" | "fire" | "clock", number][] = [
  [0, 9.0, "water", 0.06],
  [103.4, 117.3, "water", 0.06],
  [117.3, 149.2, "fire", 0.06],
  [343.1, 346.9, "wind", 0.07],
  [356.3, 360.8, "wind", 0.06],
  [457.9, 467.4, "water", 0.05],
];

export const HairEpisode: React.FC = () => (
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
      <Outro next={["How did people keep food", "fresh before fridges?"]} scenes={OUTRO_SCENES} />
    </Sequence>
    <Audio src={staticFile("tt09/voiceover.mp3")} />
    <Captions cues={CUES} />
  </AbsoluteFill>
);
