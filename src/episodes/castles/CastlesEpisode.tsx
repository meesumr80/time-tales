import React from "react";
import { AbsoluteFill, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Sfx } from "../../components/sfx";
import { ease, lin } from "../../lib/anim";
import { Big, Captions, Count, Fire, Floor, Glow, out, Point, Smoke, Snow, Source, Stage, Stamp, Stone, T, Tag, Wind } from "../../timetales/kit";
import { Folk, Head, Sleeper, Who } from "../../timetales/Folk";
import { BedFront, BedSide, Board, Brazier, Candle, Car, Castle, Chamber, ClerkDesk, Embers, FilmFrame, Hall, Ledger, Library, ModernBedroom, MovieHall, Pitcher, PosterBed, Road, Room, SleepBar, Split, Tapestry, Thermostat, Txt, Wagon, WallCut, WallFire, Win, WindowWall } from "./sets";
import { CUES } from "./captions";

const FPS = 30;
export const CASTLES_DURATION = Math.round(514 * FPS);

/* ---------- small helpers used inside shots ---------- */

/** Move children horizontally across the shot. */
const Slide: React.FC<{ from: number; to: number; dur?: number; children: React.ReactNode }> = ({ from, to, dur = 110, children }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${interpolate(f, [0, dur], [from, to], { extrapolateRight: "clamp" })} 0)`}>{children}</g>;
};
const Fade: React.FC<{ at: number; dur?: number; children: React.ReactNode }> = ({ at, dur = 10, children }) => {
  const f = useCurrentFrame();
  return <g opacity={ease(f, at, dur)}>{children}</g>;
};
const Curtains: React.FC<{ x: number; y: number; a: number; b: number; at?: number; dur?: number }> = ({ x, y, a, b, at = 14, dur = 46 }) => {
  const f = useCurrentFrame();
  return <PosterBed x={x} y={y} open={a + (b - a) * ease(f, at, dur)} />;
};
const HallCurtain: React.FC<{ a: number; b: number }> = ({ a, b }) => {
  const f = useCurrentFrame();
  return <Hall mode="sleep" level={0.55} smoke={0.15} curtain={a + (b - a) * ease(f, 16, 50)} from={[1340, 640, 1.5]} to={[1440, 660, 1.7]} />;
};
const Frost: React.FC = () => {
  const f = useCurrentFrame();
  return <Chamber win="linen" frost={lin(f, 5, 70)} from={[960, 540, 1]} to={[860, 560, 1.15]} />;
};
const Breath: React.FC<{ x: number; y: number; dir?: number }> = ({ x, y, dir = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const k = ((f + i * 11) % 66) / 66;
        return <circle key={i} cx={x + dir * k * 330} cy={y - k * 130 + Math.sin(i * 3 + k * 4) * 20} r={22 + k * 62} fill="#F0F8FF" opacity={0.65 * Math.sin(k * Math.PI)} />;
      })}
    </g>
  );
};
const X: React.FC<{ x: number; y: number; r?: number; at: number }> = ({ x, y, r = 130, at }) => {
  const f = useCurrentFrame();
  const k = ease(f, at, 8);
  return <path d={`M ${x - r} ${y - r} l ${2 * r * k} ${2 * r * k} M ${x + r} ${y - r} l ${-2 * r * k} ${2 * r * k}`} stroke={T.red} strokeWidth={34} strokeLinecap="round" opacity={k} />;
};
const Check: React.FC<{ x: number; y: number; at: number }> = ({ x, y, at }) => {
  const f = useCurrentFrame();
  return <path d={`M ${x - 40} ${y} l 30 36 l 62 -80`} stroke={T.teal} strokeWidth={24} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={200} strokeDashoffset={200 * (1 - ease(f, at, 12))} opacity={ease(f, at, 2)} />;
};
const ghostly = (n: number): { who: Who }[] => (["lord", "lady", "cook", "child", "guard", "traveller"] as Who[]).slice(0, n).map((who) => ({ who }));

const BigHead: React.FC<{ who: Who; expr: React.ComponentProps<typeof Head>["expr"]; x?: number; y?: number; s?: number; talk?: boolean; body?: string }> = ({ who, expr, x = 960, y = 500, s = 4.2, talk, body = "#7E6A8A" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -110 160 C -110 60 -50 48 0 48 C 50 48 110 60 110 160 Z" fill={body} {...out} strokeWidth={4} />
    <Head who={who} expr={expr} talk={talk} />
  </g>
);

const Person: React.FC<{ warm?: number }> = ({ warm = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <Folk x={960} y={900} s={1.4} who="servant" expr="smile" />
      {[0, 1, 2].map((i) => {
        const k = ((f + i * 18) % 54) / 54;
        return <circle key={i} cx={960} cy={560} r={200 + k * 330} fill="none" stroke="#F08A3C" strokeWidth={16} opacity={(1 - k) * warm} />;
      })}
    </g>
  );
};

/** Cut-away castle: who sleeps where. */
const CutCastle: React.FC<{ hl?: "up" | "down" }> = ({ hl }) => {
  const f = useCurrentFrame();
  const p = 0.6 + 0.4 * Math.sin(f / 7);
  return (
    <Stage mood="dusk" to={hl === "up" ? [960, 360, 1.35] : [960, 560, 1.12]} glow={[[960, 830, 300, "#FF9A40", 0.4]]}>
      <rect width={1920} height={1080} fill="#4A5E92" />
      <Snow n={80} />
      <Stone x={330} y={110} w={1260} h={900} color="#9A959E" scale={0.6} />
      <path d="M 330 110 H 1590 V 1010 H 330 Z" fill="none" {...out} strokeWidth={10} />
      {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={330 + i * 168} y={56} width={86} height={60} fill="#9A959E" {...out} />)}
      <rect x={400} y={180} width={1120} height={330} fill="#8A4A40" {...out} />
      <rect x={400} y={590} width={1120} height={370} fill="#7A5C44" {...out} />
      <Tapestry x={450} y={200} w={170} h={210} />
      <g transform="translate(652 197) scale(0.44)"><PosterBed x={700} y={700} open={0.9} /></g>
      <g transform="translate(1390 500) scale(0.42)"><Candle x={0} y={0} s={2} /></g>
      <Folk x={1340} y={505} s={0.62} who="lady" expr="smile" flip />
      <Fire x={960} y={920} s={0.8} />
      {([[470, "servant"], [650, "cook"], [1230, "guard"], [1410, "traveller"]] as [number, Who][]).map(([x, w], i) => <Sleeper key={x} x={x} y={945} s={0.4} who={w} flip={i > 1} seed={i} />)}
      {hl ? <rect x={400} y={hl === "up" ? 180 : 590} width={1120} height={hl === "up" ? 330 : 370} fill="none" stroke={T.gold} strokeWidth={18} opacity={p} /> : null}
    </Stage>
  );
};

/** Wall / gap / tapestry cross-section. */
const TapCut: React.FC<{ warm?: boolean }> = ({ warm }) => {
  const f = useCurrentFrame();
  return (
    <Board title="Why tapestries worked">
      <Stone x={180} y={220} w={420} h={680} color="#8F94A8" />
      <rect x={180} y={220} width={420} height={680} fill="#9CC8F0" opacity={0.35} stroke={T.ink} strokeWidth={8} />
      <rect x={600} y={220} width={200} height={680} fill={warm ? "#FFD9A0" : "#EAF3F8"} {...out} />
      <rect x={800} y={220} width={70} height={680} fill="#8B3A34" {...out} />
      {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M 800 ${260 + i * 66} l 70 24`} stroke={T.gold} strokeWidth={8} />)}
      <rect x={870} y={220} width={870} height={680} fill={warm ? "#FFC98A" : "#F2E0C0"} opacity={0.7} {...out} />
      <Folk x={1380} y={890} s={1.3} who="lady" expr={warm ? "smile" : "ok"} pose="hold" flip />
      <Txt x={390} y={300} size={54} fill={T.cream}>Cold stone</Txt>
      <Txt x={700} y={850} size={44}>Air gap</Txt>
      <Txt x={1230} y={300} size={54}>Warmer room</Txt>
      {warm
        ? [0, 1, 2].map((i) => {
            const k = ((f + i * 20) % 60) / 60;
            const x = 1250 - Math.abs(0.5 - k) * -2 * 10 - Math.sin(k * Math.PI) * 350;
            return <circle key={i} cx={x} cy={440 + i * 140} r={26} fill="#F08A3C" {...out} />;
          })
        : [0, 1, 2].map((i) => <path key={i} d={`M ${430 + ((f + i * 16) % 48) * 4} ${420 + i * 150} h 90 m -30 -28 l 30 28 l -30 28`} stroke="#3E7FC0" strokeWidth={18} fill="none" strokeLinecap="round" opacity={1 - ((f + i * 16) % 48) / 48} />)}
    </Board>
  );
};

const Cargo: React.FC = () => {
  const items: [string, React.ReactNode][] = [
    ["Beds", <g key="b" transform="scale(0.26) translate(-400 120)"><BedSide x={60} y={160} who="lord" expr="sleep" /></g>],
    ["Linen", <g key="l">{[0, 1, 2].map((i) => <rect key={i} x={-90} y={20 - i * 44} width={180} height={42} rx={14} fill={["#F4ECD8", "#DCE6EA", "#F0DCC4"][i]} {...out} />)}</g>],
    ["Tapestries", <g key="t" transform="translate(-72 -100)"><Tapestry x={0} y={0} w={150} h={180} /></g>],
    ["Tableware", <g key="w"><ellipse cx={0} cy={30} rx={100} ry={36} fill="#C9CED6" {...out} /><ellipse cx={0} cy={24} rx={58} ry={18} fill="#AEB5C0" {...out} strokeWidth={4} /><path d="M 60 -90 h 60 l -10 60 h -40 Z M 90 -30 v 40" fill="#F2BE45" {...out} /></g>],
    ["Candlesticks", <g key="c"><Candle x={-40} y={60} s={1.5} /><Candle x={50} y={60} s={1.5} /></g>],
    ["Chests", <g key="h"><rect x={-110} y={-60} width={220} height={130} rx={14} fill="#8A5A32" {...out} /><path d="M -110 -10 H 110" stroke={T.ink} strokeWidth={6} /><rect x={-18} y={-26} width={36} height={40} rx={6} fill="#F2BE45" {...out} /></g>],
  ];
  return (
    <Board title="Packing list: everything">
      {items.map(([t, n], i) => (
        <Fade key={t} at={4 + i * 10}>
          <g transform={`translate(${420 + (i % 3) * 540} ${360 + Math.floor(i / 3) * 360})`}>
            <rect x={-220} y={-160} width={440} height={320} rx={30} fill={T.cream} {...out} />
            <g transform="translate(0 -10)">{n}</g>
            <Txt x={0} y={142} size={46}>{t}</Txt>
          </g>
        </Fade>
      ))}
    </Board>
  );
};

const Checklist: React.FC = () => (
  <Board title="Everything they'd tried">
    {[["Greased cloth at the windows", 12], ["Tapestries on the walls", 44], ["Curtains around the bed", 76]].map(([t, at], i) => (
      <g key={t}>
        <rect x={420} y={240 + i * 190} width={110} height={110} rx={20} fill={T.cream} {...out} />
        <Check x={472} y={296 + i * 190} at={at as number} />
        <Txt x={590} y={318 + i * 190} size={66} anchor="start">{t}</Txt>
      </g>
    ))}
    <Fade at={108}><Txt x={960} y={880} size={76} fill={T.red}>...and one massive problem</Txt></Fade>
  </Board>
);

const Debate3: React.FC = () => (
  <Board title="Did everyone sleep this way?">
    {[["Castle", 4], ["Cottage", 30], ["Monastery", 70]].map(([t, at], i) => (
      <Fade key={t} at={at as number}>
        <g transform={`translate(${420 + i * 540} 620)`}>
          {i === 0 ? <g><rect x={-130} y={-240} width={260} height={240} fill="#A09BA4" {...out} />{[-130, -50, 30].map((k) => <rect key={k} x={k + 12} y={-290} width={56} height={54} fill="#A09BA4" {...out} />)}<path d="M -40 0 v -80 a 40 40 0 0 1 80 0 v 80 Z" fill="#4A3222" {...out} /></g> : null}
          {i === 1 ? <g><rect x={-120} y={-140} width={240} height={140} fill="#E4D3AE" {...out} /><path d="M -170 -130 L 0 -290 L 170 -130 Z" fill="#C79B4A" {...out} /><rect x={-34} y={-100} width={68} height={100} fill="#6B4526" {...out} /></g> : null}
          {i === 2 ? <g><rect x={-130} y={-160} width={260} height={160} fill="#C9BCA6" {...out} /><rect x={-50} y={-270} width={100} height={270} fill="#D6CAB4" {...out} /><path d="M -64 -268 L 0 -360 L 64 -268 Z" fill="#8B3A34" {...out} /><path d="M 0 -400 v 44 M -16 -384 h 32" stroke={T.ink} strokeWidth={9} /></g> : null}
          <Txt x={0} y={90} size={56}>{t}</Txt>
          <Txt x={0} y={240} size={150} fill={T.red}>?</Txt>
        </g>
      </Fade>
    ))}
  </Board>
);

const Trio: React.FC = () => (
  <Board title="Staying warm in 1300">
    {[["Stone", 4], ["Cloth", 22], ["Shared beds", 44]].map(([t, at], i) => (
      <Fade key={t} at={at as number}>
        <g transform={`translate(${420 + i * 540} 500)`}>
          <circle r={220} fill={[ "#A09BA4", "#C8744F", "#7C9A8C"][i]} {...out} />
          {i === 0 ? <g transform="translate(-110 -80)">{[[0, 0], [120, 0], [60, 90]].map(([a, b]) => <rect key={`${a}${b}`} x={a - 20} y={b} width={116} height={80} rx={8} fill="#CDC8CF" {...out} />)}</g> : null}
          {i === 1 ? <g transform="translate(-92 -120)"><Tapestry x={0} y={0} w={190} h={230} /></g> : null}
          {i === 2 ? <g transform="scale(0.36) translate(-280 -60)"><BedFront x={0} y={0} w={560} heads={ghostly(4)} /></g> : null}
          <Txt x={0} y={320} size={64}>{t}</Txt>
        </g>
      </Fade>
    ))}
  </Board>
);

const SleepWave: React.FC = () => {
  const f = useCurrentFrame();
  const k = lin(f, 4, 70);
  return (
    <Board title="A normal night's sleep">
      <path d="M 240 300 V 860 H 1700" fill="none" {...out} strokeWidth={9} />
      <Txt x={215} y={340} size={40} anchor="end">Awake</Txt>
      <Txt x={215} y={830} size={40} anchor="end">Deep</Txt>
      <path d="M 250 330 C 320 820 420 860 520 780 S 640 600 700 720 S 800 850 860 700 S 920 360 960 350 S 1020 640 1080 700 S 1200 800 1260 660 S 1380 560 1440 640 S 1580 420 1680 330" fill="none" stroke={T.teal} strokeWidth={18} strokeLinecap="round" strokeDasharray={3600} strokeDashoffset={3600 * (1 - k)} />
      <Fade at={42}>
        <circle cx={960} cy={350} r={46} fill="none" stroke={T.red} strokeWidth={14} />
        <Txt x={960} y={260} size={56} fill={T.red}>Brief wake-up</Txt>
      </Fade>
    </Board>
  );
};

/* ---------- the cut list: [start second, shot] ---------- */

const cold: Glow[] = [[1300, 420, 620, "#A9CBFF", 0.35]];

const CUTS: [number, React.ReactNode][] = [
  // HOOK
  [0, <ModernBedroom key="a" from={[960, 560, 1]} to={[860, 640, 1.3]} />],
  [3.9, <><Castle from={[960, 620, 1.35]} to={[960, 560, 1]} /><Tag t="January 1300" sub="A stone castle, midwinter" /></>],
  [8.2, <><WindowWall kind="open" wind from={[1200, 480, 1.3]} to={[1200, 480, 1.5]} glow={cold} /><Stamp t="No glass" at={60} x={560} y={420} /></>],
  [11.7, <Stage key="a" mood="night" from={[960, 540, 1]} to={[960, 480, 1.3]} glow={[[1300, 200, 700, "#A9CBFF", 0.4]]}><Stone color="#99949C" scale={1.6} /><rect y={800} width={1920} height={280} fill="#7A5230" {...out} /><Pitcher x={960} y={860} s={3.6} /><Snow n={26} speed={2} r={5} /></Stage>],
  [15.7, <Stage key="a" mood="night" from={[960, 540, 1]} to={[1040, 520, 1.15]} glow={cold}><Stone color="#8A8590" scale={1.4} /><BigHead who="lord" expr="cold" x={800} y={520} /><Breath x={880} y={660} /></Stage>],
  [19.2, <Castle key="a" snow={240} from={[960, 420, 2.2]} to={[900, 400, 1.8]} />],
  [22.4, <><WallCut /><Count to={2} suffix=" metres" label="of solid limestone" y={420} size={170} /></>],
  [26.5, <><Chamber expr="cold" from={[700, 720, 1.5]} to={[1000, 600, 1.15]} /><Tag t="Goal: make it to sunrise" /></>],
  // MYTH
  [29.5, <><MovieHall from={[960, 540, 1.15]} to={[960, 540, 1]} /><FilmFrame /></>],
  [32.9, <><MovieHall from={[980, 760, 1.7]} to={[1000, 760, 1.9]} /><FilmFrame /></>],
  [36.2, <><MovieHall ski from={[760, 480, 1.1]} to={[900, 520, 1.25]} /><FilmFrame /><Tag t="Medieval ski lodge?" y={130} /></>],
  [39.8, <><MovieHall from={[980, 700, 1.4]} to={[980, 700, 1.3]} /><FilmFrame /><Stamp t="Backwards" at={30} /></>],
  [43.0, <><Castle day from={[700, 640, 1.6]} to={[900, 620, 1.5]} /><Source t="English Heritage" /><Tag t="Thick stone walls" /></>],
  [46.0, <><Castle from={[1440, 520, 3.4]} to={[1440, 500, 4]} /><Tag t="Tiny unglazed windows" /></>],
  [49.2, <><Hall mode="smoky" smoke={0.7} from={[960, 700, 1.4]} to={[960, 680, 1.2]} /><Tag t="Inefficient open fires" /></>],
  [52.7, <Stage key="a" mood="fire" to={[960, 560, 1.2]} glow={[[960, 600, 620, "#FF9A50", 0.5]]}><rect width={1920} height={1080} fill="#9A6E46" />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M ${i * 290} 0 V 900`} stroke="#7A5232" strokeWidth={8} />)}<Floor /><Person /></Stage>],
  [55.7, <><WallCut heat from={[640, 560, 1]} to={[800, 560, 1.25]} /><Tag t="Stone drinks heat" right /></>],
  [58.7, <><Chamber from={[960, 540, 1.1]} to={[960, 540, 1.2]} /><Big t={"How did anyone sleep\nwithout *freezing?*"} /></>],
  [62.6, <Board key="a" title="The cleverest trick wasn't..."><g transform="translate(580 720)"><Fire x={0} y={0} s={1.7} /></g><g transform="translate(1340 580)"><rect x={-200} y={-120} width={400} height={280} rx={40} fill={T.red} {...out} /><path d="M -200 -40 H 200 M -200 60 H 200 M -80 -120 V 160 M 80 -120 V 160" stroke={T.cream} strokeWidth={12} opacity={0.6} /></g><X x={580} y={580} at={50} r={180} /><X x={1340} y={600} at={62} r={180} /></Board>],
  [66.1, <><Hall mode="sleep" level={0.35} smoke={0.15} mood="dark" from={[960, 700, 1.25]} to={[960, 720, 1.4]} /><Big t={"*2:00 a.m.*"} size={240} dim={0.3} delay={24} /></>],
  // PART 1
  [69.9, <><Castle from={[960, 520, 1.1]} to={[960, 480, 1.4]} /><Big t={"Part 1\n*The building vs. you*"} size={110} /></>],
  [74.0, <Chamber key="a" bed={false} pitcher={false} day from={[900, 560, 1.15]} to={[1150, 520, 1.35]}><Slide from={-420} to={120}><Folk x={820} y={980} s={1.15} who="lord" pose="walk" /></Slide></Chamber>],
  [78.0, <><WindowWall kind="open" day from={[960, 520, 1.1]} to={[1100, 500, 1.25]}><Folk x={820} y={1030} s={1.5} who="lord" pose="point" expr="shock" /></WindowWall><Stamp t="No glass" at={48} x={480} y={330} size={120} /></>],
  [82.3, <><WindowWall kind="shutter" wind from={[1250, 460, 1.35]} to={[1280, 460, 1.5]} /><Tag t="Heavy wooden shutters" /></>],
  [85.4, <WindowWall key="a" kind="shutter" day open={0.12} from={[1200, 500, 1.15]} to={[1200, 500, 1.25]}><Birds /></WindowWall>],
  [88.4, <><WindowWall kind="parchment" day from={[1100, 500, 1.1]} to={[1260, 480, 1.35]} /><Point t="Stretched parchment" x={460} y={420} tx={1010} ty={470} /></>],
  [92.0, <><WindowWall kind="glass" day from={[1250, 480, 1.4]} to={[1200, 500, 1.15]} /><Tag t="Clear glass" sub="an eye-watering luxury" color={T.teal} /></>],
  [95.8, <WindowWall key="a" kind="glass" day mood="warm" x={1150} from={[960, 600, 1.2]} to={[980, 580, 1.35]}><Folk x={620} y={1030} s={1.4} who="king" pose="point" expr="smile" /><Folk x={930} y={1030} s={1.3} who="queen" expr="smile" seed={3} /></WindowWall>],
  [99.2, <><WindowWall kind="linen" day from={[940, 620, 1.1]} to={[960, 620, 1.2]}><Folk x={640} y={1030} s={1.35} who="servant" pose="hold" item={<path d="M -60 -10 H 70 L 50 90 q -50 20 -90 0 Z" fill="#E4DAB4" {...out} />} /><Tallow /></WindowWall><Tag t="Linen dipped in animal fat" /></>],
  [102.8, <><WindowWall kind="lattice" day wind from={[1250, 460, 1.3]} to={[1300, 460, 1.5]} /><Tag t="Woven willow" /></>],
  [105.8, <Stage key="a" mood="none" from={[960, 540, 1]} to={[1060, 520, 1.15]} glow={[[1320, 420, 620, "#FFF3C8", 0.5]]}><Stone color="#A8A09A" scale={1.2} /><Win x={1120} y={120} w={430} h={660} kind="linen" day /><BigHead who="lord" expr="flat" x={620} y={560} s={3.6} body="#7D2F3B" /></Stage>],
  [108.9, <WindowWall key="a" kind="linen" wind from={[1050, 600, 1.15]} to={[900, 640, 1.35]} glow={cold}><Folk x={640} y={1030} s={1.4} who="lord" pose="shiver" /></WindowWall>],
  [112.2, <><ClerkDesk from={[960, 560, 1]} to={[960, 600, 1.2]} /><Tag t="The king's accounts" /></>],
  [116.9, <Ledger key="a" title="1245" lines={["The Queen's chamber", "Guildford Castle", "Glazed windows"]} hl={2} to={[1150, 480, 1.2]} />],
  [120.3, <><Room win="glass" from={[1200, 560, 1.15]} to={[1300, 520, 1.3]} tap><Win x={1060} y={170} w={280} h={440} kind="glass" day /><Folk x={800} y={960} s={1.3} who="queen" pose="point" expr="smile" /></Room><Source t="Royal accounts, 1245" /></>],
  [123.8, <><OpeningGlass /><Point t="Opening casement" x={420} y={360} tx={1010} ty={420} delay={4} /><Point t="Inner shutters" x={420} y={640} tx={960} ty={640} delay={30} /></>],
  [126.8, <Room key="a" win="glass" tap from={[960, 600, 1.15]} to={[960, 560, 1.3]}><BedFront x={640} y={600} w={640} heads={[{ who: "king", expr: "smile" }, { who: "queen", expr: "smile" }]} hs={1.1} blanket="#4B4E9A" /><Win x={1380} y={180} w={170} h={300} kind="glass" day /></Room>],
  [130.4, <ClerkDesk key="a" from={[940, 600, 1.9]} to={[1020, 640, 2.2]} />],
  [133.7, <><Chamber win="linen" bed={false} pitcher={false} wind={false} from={[960, 540, 1]}><g><path d="M 300 830 V 560 Q 300 440 480 440 Q 660 440 660 560 V 830 Z" fill="#241A1A" {...out} /><Fire x={480} y={826} level={0.1} /></g><Folk x={960} y={960} s={1.25} who="servant" pose="shrug" expr="worry" /></Chamber><Tag t="And the heating?" sub="not much better" right /></>],
  [136.7, <><Hall from={[960, 540, 1]} to={[960, 640, 1.15]} mode="eat" smoke={0.4} /><Point t="Fire pit in the middle of the floor" x={960} y={200} tx={960} ty={640} delay={10} /></>],
  [139.7, <Stage key="a" mood="fire" from={[960, 600, 1]} to={[960, 560, 1.25]} glow={[[960, 700, 860, "#FF9A40", 0.6]]}><Stone color="#8E8680" line="#746C66" /><Floor y={700} rushes /><Fire x={960} y={860} s={3} /><Folk x={330} y={1000} s={1.2} who="cook" pose="hold" expr="smile" /><Folk x={1600} y={1000} s={1.2} who="guard" pose="hold" expr="smile" flip /></Stage>],
  [142.8, <><Hall roof smoke={0.75} from={[960, 800, 1.6]} to={[960, 300, 1.75]} /><Tag t="Chimney: one hole" /></>],
  [147.6, <><Chamber win="shutter" who="lady" from={[800, 640, 1.2]} to={[620, 720, 1.45]} /><Tag t="Side rooms: freezing" right /></>],
  [150.8, <><Hall mode="smoky" smoke={0.9} from={[960, 700, 1.3]} to={[960, 720, 1.5]} /><Tag t="Main hall: all smoke" /></>],
  [154.1, <WallFire key="a" mason from={[800, 720, 1.2]} to={[900, 700, 1.1]} />],
  [157.4, <><WallFire from={[960, 700, 1.4]} to={[960, 360, 1.35]} /><Point t="Stone hood" x={420} y={360} tx={720} ty={430} /></>],
  [161.0, <><WallFire heat from={[960, 600, 1]} to={[960, 460, 1.2]}><Folk x={420} y={1000} s={1.15} who="lord" pose="shiver" /></WallFire><Tag t="Most heat: gone" sub="straight up the chimney" right /></>],
  [165.9, <><ModernBedroom draft expr="flat" from={[1050, 560, 1.15]} to={[1150, 520, 1.3]} /><Tag t="Today: a slight draught" /></>],
  [169.0, <><WindowWall kind="linen" from={[1060, 560, 1.25]} to={[1060, 560, 1.4]} wind><Folk x={820} y={1030} s={1.4} who="peasant" expr="flat" /></WindowWall><Tag t="Then: greasy cloth" color={T.red} /></>],
  // PART 2
  [172.0, <><CutCastle /><Tag t="Part 2: Who are you?" /></>],
  [176.9, <><Hall mode="eat" from={[960, 600, 1.2]} to={[960, 620, 1.05]} /><Big t={"Privacy: *none*"} dim={0.25} y={330} /></>],
  [180.5, <><Hall mode="eat" from={[500, 720, 1.7]} to={[900, 720, 1.6]} /><Tag t="Eat here. Work here." /></>],
  [183.5, <><Hall mode="sleep" level={0.6} smoke={0.2} mood="dark" from={[960, 640, 1]} to={[960, 760, 1.2]} /><Tag t="Sleep here." /></>],
  [186.6, <HallCurtain key="a" a={0.1} b={0.1} />],
  [190.0, <><HallCurtain a={0.1} b={1} /><Tag t="Royal privacy" sub="one curtain" /></>],
  [194.1, <Hall key="a" level={0.7} smoke={0.2} from={[960, 700, 1.2]} to={[960, 720, 1.35]}><Slide from={-300} to={240} dur={130}><Folk x={500} y={1000} who="servant" pose="walk" expr="worry" /><Folk x={300} y={1030} who="cook" pose="walk" expr="worry" seed={4} /></Slide><Slide from={300} to={-240} dur={130}><Folk x={1450} y={1010} who="guard" pose="walk" expr="worry" flip seed={6} /><Folk x={1680} y={1040} who="child" s={0.75} pose="walk" flip seed={2} /></Slide></Hall>],
  [198.9, <Stage key="a" mood="fire" from={[960, 600, 1.15]} to={[960, 620, 1.3]} glow={[[1700, 500, 700, "#FF9A40", 0.4]]}><Stone color="#8E8680" line="#746C66" /><Floor y={640} rushes /><rect x={240} y={800} width={1440} height={150} rx={60} fill="#D2B26A" {...out} /><Sleeper x={420} y={850} s={0.9} who="servant" blanket="#6E7A54" /><Sleeper x={860} y={850} s={0.9} who="cook" blanket="#7C5A44" seed={3} /><Sleeper x={1300} y={850} s={0.9} who="guard" blanket="#5C6672" seed={5} expr="flat" /></Stage>],
  [201.9, <Stage key="a" mood="dark" from={[800, 640, 1.2]} to={[1000, 660, 1.3]} glow={[[1700, 700, 800, "#FF9A40", 0.45]]}><Stone color="#8E8680" line="#746C66" /><Floor y={560} rushes /><Sleeper x={500} y={780} s={1.1} who="child" blanket="#7A6A4A" /><Sleeper x={1200} y={760} s={1} who="peasant" blanket="#6A5A48" seed={3} /><Sleeper x={760} y={990} s={1.35} who="traveller" blanket="#4E5C44" expr="cold" seed={4} /></Stage>],
  [205.9, <><Hall mode="sleep" level={0.35} smoke={0.15} mood="dark" from={[960, 700, 1.1]} to={[960, 780, 1.4]} /><Tag t="Best spot in the castle" sub="right beside the embers" /></>],
  [209.0, <Hall key="a" level={0.35} smoke={0.1} mood="dark" from={[960, 840, 1.9]} to={[960, 840, 2.2]}><Sleeper x={680} y={1010} s={0.85} who="servant" expr="sleep" /><ForSale /></Hall>],
  [212.0, <><Room from={[960, 620, 1.15]} to={[960, 600, 1.3]}><BedFront x={460} y={640} w={1000} heads={ghostly(5)} shown={400} patch /></Room><Big t={"How many people\nin *one bed?*"} y={290} dim={0.1} /></>],
  [216.9, <><Room from={[960, 620, 1.2]} to={[960, 620, 1.28]}><BedFront x={460} y={640} w={1000} heads={ghostly(3)} shown={6} patch /></Room><Big t="Two? *Three?*" y={240} dim={0.05} size={110} /></>],
  [220.0, <Room key="a" from={[960, 620, 1.28]} to={[960, 620, 1.1]}><BedFront x={360} y={640} w={1200} heads={ghostly(5)} shown={2} patch /></Room>],
  [223.9, <><Room from={[900, 640, 1.8]} to={[1020, 640, 1.7]}><BedFront x={360} y={640} w={1200} heads={[...ghostly(5), { who: "traveller" as Who, expr: "flat" as const }]} hs={0.95} patch /></Room><Count to={6} label="in one bed" y={230} size={170} x={960} /></>],
  [227.2, <Room key="a" from={[960, 620, 1.5]} to={[960, 620, 1.65]}><BedFront x={560} y={640} w={800} heads={[{ who: "traveller", expr: "smile" }, { who: "cook", expr: "smile" }, { who: "guard", expr: "smile" }]} hs={1.15} patch /></Room>],
  [230.6, <><Room mood="cold" from={[960, 600, 1.2]} to={[960, 600, 1.35]} glow={[[960, 640, 620, "#FF8A3A", 0.6]]}><BedFront x={560} y={640} w={800} heads={[{ who: "peasant" }, { who: "child" }, { who: "servant" }]} hs={1.1} patch /><HeatWaves x={960} y={520} /></Room><Tag t="Free radiator" /></>],
  [233.7, <Room key="a" tap from={[960, 640, 1.2]} to={[960, 620, 1.35]}><Folk x={800} y={980} s={1.35} who="lord" expr="smile" pose="shrug" /><Folk x={1160} y={980} s={1.3} who="lady" expr="smile" flip seed={4} /></Room>],
  [236.7, <><CutCastle hl="up" /><Tag t="Private upstairs chambers" /></>],
  [240.7, <><Room tap from={[960, 560, 1]} to={[960, 580, 1.15]}><PosterBed x={960} y={960} open={1} /></Room><Tag t="A bed inside a room" right /></>],
  [244.9, <><Room from={[960, 560, 1.1]} to={[960, 540, 1.12]}><PosterBed x={960} y={960} open={1} /></Room><Point t="Roof" x={300} y={160} tx={620} ty={230} delay={6} /><Point t="Wooden frame" x={300} y={560} tx={480} ty={600} delay={40} /></>],
  [248.9, <><Room from={[640, 600, 1.8]} to={[760, 600, 1.7]}><Curtains x={960} y={960} a={1} b={0.75} /></Room><Tag t="Thick wool or velvet" right /></>],
  [252.5, <Room key="a" from={[960, 580, 1.15]} to={[960, 600, 1.35]}><Curtains x={960} y={960} a={1} b={0} /></Room>],
  [257.2, <Stage key="a" mood="warm" from={[960, 540, 1]} to={[960, 560, 1.15]} glow={[[960, 600, 900, "#FFB058", 0.5]]}><rect width={1920} height={1080} fill="#7A3028" />{Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M ${i * 145} 0 q 30 400 0 1080`} stroke="#5E221C" strokeWidth={20} fill="none" />)}<BedFront x={360} y={660} w={900} heads={[{ who: "lord", expr: "smile" }, { who: "lady", expr: "sleep" }]} hs={1.7} blanket="#3F6E8C" /><Thermo /></Stage>],
  [261.0, <><Room mood="night" from={[1000, 580, 1.1]} to={[960, 580, 1.2]} glow={[[960, 640, 460, "#FFB058", 0.55]]}><PosterBed x={900} y={960} open={0} /><Wind x={1840} y={360} dx={-380} n={4} gap={120} /></Room><Tag t="Draught blocked" /></>],
  [264.2, <><Room from={[960, 600, 1.1]} to={[960, 640, 1.3]} glow={[[960, 640, 560, "#FF8A30", 0.6]]}><Brazier x={960} y={970} s={1.3} /><Folk x={560} y={980} s={1.2} who="lady" pose="hold" expr="smile" /></Room><Tag t="Brazier" sub="a portable fire" /></>],
  [268.0, <><Room mood="dark" from={[960, 620, 1.6]} to={[960, 560, 1.5]} glow={[[960, 620, 560, "#FF8A30", 0.7]]}><Brazier x={960} y={970} s={1.4} fumes /><Folk x={1330} y={990} s={1.2} who="servant" pose="shiver" expr="worry" flip /></Room><Tag t="Careful: deadly fumes" color={T.red} /></>],
  [272.7, <Museum key="a" from={[960, 540, 1]} to={[960, 500, 1.2]} />],
  [277.6, <Stage key="a" mood="warm" from={[800, 620, 1]} to={[1060, 480, 1.25]}><Stone color="#A69C98" /><Tapestry x={420} y={60} w={1080} h={900} /></Stage>],
  [281.6, <TapCut key="a" />],
  [285.4, <TapCut key="a" warm />],
  [288.4, <Room key="a" tap from={[700, 560, 1.2]} to={[560, 520, 1.4]}><Tapestry x={460} y={170} w={330} h={420} color={T.teal} crest /><Folk x={760} y={980} s={1.3} who="lady" expr="smile" pose="point" flip /></Room>],
  [292.5, <Room key="a" from={[800, 560, 1.1]} to={[960, 620, 1.25]}><Folk x={620} y={980} s={1.25} who="servant" pose="up" item={<rect x={-190} y={-40} width={380} height={80} rx={40} fill="#8B3A34" {...out} />} /><Folk x={1280} y={980} s={1.3} who="lord" pose="point" flip talk /></Room>],
  [297.3, <Castle key="a" day road from={[960, 700, 1.4]} to={[960, 800, 1.6]} front={<Slide from={0} to={-160} dur={100}><Wagon x={960} y={1000} s={0.55} /></Slide>} />],
  [300.4, <Room key="a" mood="day" glow={[]} from={[960, 600, 1.15]}><Slide from={-240} to={200}><Folk x={600} y={980} s={1.2} who="servant" pose="walk" item={<rect x={-110} y={-70} width={220} height={120} rx={14} fill="#8A5A32" {...out} />} /><Folk x={960} y={980} s={1.2} who="cook" pose="walk" seed={5} item={<g>{[0, 1].map((i) => <rect key={i} x={-90} y={-20 - i * 46} width={180} height={44} rx={14} fill={i ? "#DCE6EA" : "#F4ECD8"} {...out} />)}</g>} /><Folk x={1300} y={980} s={1.2} who="peasant" pose="walk" seed={9} item={<Candle x={0} y={20} s={1.2} />} /></Slide></Room>],
  [303.5, <Cargo key="a" />],
  [306.7, <Road key="a" from={[960, 620, 1.1]} to={[1000, 660, 1.25]}><Wagon x={590} y={980} s={1} ox /><Folk x={1640} y={990} s={1} who="peasant" pose="walk" /></Road>],
  [310.0, <><Road modern from={[960, 600, 1.05]} to={[960, 680, 1.25]}><Car x={940} y={990} s={1.25} /></Road><Tag t="Packing your wallpaper" /></>],
  [314.4, <><Chamber day bed={false} pitcher={false} win="open" from={[960, 540, 1]} to={[900, 600, 1.2]}><Folk x={760} y={980} s={1.25} who="lord" pose="shrug" expr="worry" /></Chamber><Tag t="Your next house" sub="bare, freezing stone" /></>],
  [318.5, <Checklist key="a" />],
  [323.4, <><Hall mode="sleep" level={0.5} smoke={0.15} mood="dark" from={[960, 600, 1.05]} to={[960, 700, 1.25]} /><Big t={"One *massive* problem"} dim={0.3} /></>],
  [327.0, <><Embers level={1} from={[960, 540, 1]} to={[960, 600, 1.15]} /><Tag t="9:00 p.m." /></>],
  [330.0, <><Embers level={(f) => 0.5 - 0.4 * lin(f, 0, 50)} from={[960, 640, 1.2]} to={[960, 720, 1.5]} /><Tag t="2:00 a.m." color={T.red} /></>],
  [333.1, <><Frost /><Tag t="Castle: winning" right /></>],
  // PART 3
  [336.9, <><Castle snow={160} from={[960, 420, 1.6]} to={[960, 480, 1.3]} /><Big t={"*The 2 a.m. secret*"} size={150} /></>],
  [340.0, <Chamber key="a" expr="ok" wind={false} win="shutter" from={[500, 700, 1.8]} to={[600, 660, 1.5]} />],
  [343.6, <><Library from={[960, 620, 1.1]} to={[960, 560, 1.3]} /><Tag t="Roger Ekirch" sub="historian, Virginia Tech" /></>],
  [348.0, <PaperPile key="a" />],
  [352.8, <Ledger key="a" lines={["first sleep", "second sleep"]} hl={0} from={[1200, 480, 1.2]} to={[1300, 440, 1.5]} />],
  [356.4, <><Hall mode="sleep" level={0.4} smoke={0.1} mood="dark" from={[960, 640, 1.2]} /><Big t={"First sleep.\n*Second sleep.*"} dim={0.45} size={150} /></>],
  [360.1, <><Library pose="stand" from={[960, 560, 1.2]} /><Count to={500} suffix="+" label="references found" x={1480} y={420} size={190} /></>],
  [363.1, <Homer key="a" />],
  [366.1, <><SleepBar step={1} modern /><Stamp t="Not back then" at={75} y={300} size={120} /></>],
  [371.0, <SleepBar key="a" step={1} />],
  [375.4, <SleepBar key="b" step={2} />],
  [379.0, <SleepBar key="c" step={3} />],
  [383.9, <Castle key="a" snow={200} from={[960, 560, 1.2]} to={[960, 480, 1.5]} />],
  [387.0, <><Chamber win="shutter" frost={0.5} expr="cold" from={[480, 720, 1.7]} to={[520, 700, 1.9]} /><Big t={"It was *survival*"} y={300} dim={0.15} delay={66} /></>],
  [391.0, <><Hall mode="sleep" level={0.35} smoke={0.12} mood="dark" from={[960, 540, 1]} to={[960, 600, 1.12]} /><Tag t="2:00 a.m." sub="the great hall" /></>],
  [394.3, <WindowWall key="a" kind="shutter" wind open={0.06} from={[1310, 460, 1.5]} to={[1310, 460, 1.7]} glow={cold} />],
  [397.3, <Embers key="a" level={0.22} from={[960, 700, 1.3]} to={[960, 780, 1.6]} />],
  [400.3, <Stage key="a" mood="dark" from={[900, 640, 1.2]} to={[880, 620, 1.35]} glow={[[1800, 700, 800, "#FF8A30", 0.4]]}><Stone color="#8E8680" line="#746C66" /><Floor y={640} rushes /><Sleeper x={1350} y={880} s={1} who="guard" blanket="#5C6672" seed={3} /><WakeUp /></Stage>],
  [403.4, <Hall key="a" mode="sleep" level={0.3} smoke={0.1} mood="dark" from={[860, 700, 1.3]} to={[960, 720, 1.4]}><Slide from={-260} to={130} dur={95}><Folk x={620} y={960} s={1.05} who="servant" pose="walk" expr="ok" /></Slide></Hall>],
  [406.7, <Embers key="a" hand log={false} level={(f) => 0.25 + 0.35 * lin(f, 30, 60)} from={[1000, 700, 1.2]} to={[1000, 680, 1.35]} />],
  [409.9, <Stage key="a" mood="dark" from={[900, 700, 1.2]} to={[960, 700, 1.35]} glow={[[1750, 700, 900, "#FF8A30", 0.55]]}><Stone color="#8E8680" line="#746C66" /><Floor y={600} rushes /><Shift x={460} y={820} who="cook" b="#7C5A44" /><Shift x={1060} y={800} who="traveller" b="#4E5C44" d={10} /><Shift x={760} y={1000} who="guard" b="#5C6672" d={20} /></Stage>],
  [413.9, <WarmHall key="a" />],
  [416.9, <Embers key="a" log level={(f) => 0.5 + 0.5 * lin(f, 40, 40)} from={[960, 640, 1.1]} to={[960, 680, 1.2]} />],
  [419.9, <><Thermostat off mood="night" to={[960, 500, 1.2]} /><Stamp t="Not in 1300" at={24} y={820} size={110} /></>],
  [423.2, <Hall key="a" mode="sleep" level={0.9} smoke={0.15} mood="dark" from={[960, 760, 1.5]} to={[960, 760, 1.7]}><Folk x={690} y={960} s={1.05} who="servant" pose="poke" item={<g><path d="M 0 0 L 160 60" stroke={T.ink} strokeWidth={22} strokeLinecap="round" /><path d="M 0 0 L 160 60" stroke="#7A808C" strokeWidth={12} strokeLinecap="round" /></g>} /></Hall>],
  // HONESTY
  [426.5, <><Library pose="shrug" expr="flat" talk from={[960, 620, 1.2]} /><Tag t="To be completely honest..." /></>],
  [429.9, <><Library two from={[960, 560, 1]} to={[960, 600, 1.15]} /><Source t="Medievalists.net" /></>],
  [434.2, <><Library two from={[1300, 620, 1.6]} to={[1200, 620, 1.5]} /><Tag t="Still debated" color={T.red} /></>],
  [438.9, <Debate3 key="a" />],
  [443.8, <Toes key="a" />],
  [448.1, <><Embers level={0.7} from={[960, 720, 1.4]} to={[960, 660, 1.15]} /><Tag t="Keep it alive until sunrise" /></>],
  // BRING IT HOME
  [451.7, <Split key="a" a={<Hall mode="sleep" level={0.6} smoke={0.15} mood="dark" from={[960, 700, 1.1]} />} b={<ModernBedroom from={[760, 640, 1.1]} />} />],
  [456.0, <Thermostat key="a" to={[960, 500, 1.2]} />],
  [459.4, <Hall key="a" level={0.4} smoke={0.1} mood="dark" from={[960, 780, 1.5]} to={[900, 760, 1.7]}><Folk x={720} y={980} s={1.2} who="servant" pose="shiver" /></Hall>],
  [463.1, <ModernBedroom key="a" two from={[860, 620, 1.3]} to={[860, 640, 1.5]} />],
  [466.1, <ModernBedroom key="a" from={[800, 680, 1.6]} to={[860, 660, 1.4]} />],
  [470.0, <Room key="a" from={[960, 640, 1.3]} to={[960, 640, 1.15]}><BedFront x={360} y={640} w={1200} heads={ghostly(6)} hs={0.95} patch blanket="#B79A5E" /></Room>],
  [474.0, <ModernBedroom key="a" expr="ok" clock="2:00" mood="night" from={[560, 700, 1.4]} to={[540, 680, 1.7]} />],
  [478.2, <><Library psych talk pose="point" from={[960, 600, 1.15]} /><Tag t="One sleep psychologist" sub="it may simply be normal" /></>],
  [482.9, <SleepWave key="a" />],
  [486.0, <Split key="a" litA={0} litB={40} a={<Chamber mood="sepia" expr="sleep" wind={false} win="shutter" from={[620, 700, 1.4]} />} b={<ModernBedroom expr="ok" mood="night" from={[760, 680, 1.35]} />} />],
  // ENDING
  [490.2, <ModernBedroom key="a" from={[860, 640, 1.35]} to={[960, 560, 1.05]} />],
  [494.3, <><Castle from={[960, 560, 1.2]} to={[960, 540, 1]} /><Tag t="700 years ago" /></>],
  [498.0, <Trio key="a" />],
  [501.0, <Hall key="a" mode="sleep" level={0.9} smoke={0.15} mood="dark" from={[960, 700, 1.25]} to={[960, 660, 1.1]}><Folk x={680} y={960} s={1.05} who="servant" pose="poke" expr="smile" /></Hall>],
  [504.1, <><Split litA={66} litB={150} a={<BedOfStrangers />} b={<AloneFloor />} /><Big t="Would *you* rather..." y={150} dim={0} size={100} /></>],
  [509.1, <><Split litA={0} litB={6} a={<BedOfStrangers />} b={<AloneFloor />} /><Vote /></>],
];

/* ---------- one-off shots ---------- */

function Birds() {
  const f = useCurrentFrame();
  return (
    <g>
      {[0, 1].map((i) => {
        const k = ((f + i * 28) % 56) / 56;
        const x = k < 0.5 ? 400 + k * 1100 : 950 - (k - 0.5) * 900;
        const y = 420 + i * 220 + (k > 0.5 ? (k - 0.5) * 340 : 0);
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${k > 0.5 ? 60 : 0})`}>
            <ellipse rx={62} ry={40} fill={i ? "#7A6A5A" : "#3E3A44"} {...out} />
            <circle cx={58} cy={-22} r={30} fill={i ? "#7A6A5A" : "#3E3A44"} {...out} />
            <path d="M 84 -28 l 40 10 l -38 14 Z" fill={T.gold} {...out} strokeWidth={4} />
            <circle cx={66} cy={-28} r={8} fill="#FFF" stroke={T.ink} strokeWidth={4} />
            <path d={`M -10 -10 q -50 ${-70 + Math.sin(f / 2) * 60} -80 ${-30 + Math.sin(f / 2) * 60} q 30 20 60 50 Z`} fill={i ? "#9A8A78" : "#565060"} {...out} />
          </g>
        );
      })}
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={700 + Math.sin(f / 6 + i * 2) * 160} cy={760 + Math.cos(f / 5 + i * 3) * 70} r={9} fill={T.ink} />)}
    </g>
  );
}
function Tallow() {
  return (
    <g>
      <path d="M 400 1040 Q 380 900 420 880 H 700 Q 740 900 720 1040 Z" fill="#3E4048" {...out} />
      <ellipse cx={560} cy={886} rx={144} ry={30} fill="#E8D890" {...out} />
      <Smoke x={560} y={860} h={260} n={5} size={18} o={0.4} color="#F4ECC8" />
    </g>
  );
}
function OpeningGlass() {
  const f = useCurrentFrame();
  const k = ease(f, 8, 40);
  return (
    <Stage mood="warm" from={[1150, 500, 1.15]} to={[1150, 500, 1.2]}>
      <Stone color="#A69C98" scale={1.25} />
      <Win x={1080} y={110} w={470} h={700} kind="open" day />
      {[0, 1].map((i) => (
        <g key={i} transform={i ? `translate(2630 0) scale(-1 1)` : undefined}>
          <g transform={`translate(1080 0) scale(${1 - 0.62 * k} 1) translate(-1080 0)`}>
            <rect x={1080} y={300} width={235} height={510} fill="#BFE6E8" fillOpacity={0.6} {...out} strokeWidth={12} />
            {[0, 1, 2, 3].map((j) => <path key={j} d={`M 1080 ${330 + j * 120} l 235 120 M 1080 ${450 + j * 120} l 235 -120`} stroke="#3E474D" strokeWidth={5} />)}
          </g>
          <rect x={950} y={270} width={130} height={550} fill="#8A5F38" {...out} />
          <path d="M 1015 270 V 820" stroke="#5E3E22" strokeWidth={5} />
        </g>
      ))}
    </Stage>
  );
}
function ForSale() {
  return (
    <g transform="translate(1190 1000)">
      <rect x={-10} y={-230} width={20} height={230} fill="#7A5230" {...out} />
      <g transform="rotate(-4)">
        <rect x={-150} y={-290} width={300} height={120} rx={12} fill={T.paper} {...out} />
        <Txt x={0} y={-236} size={42} fill={T.red}>PRIME</Txt>
        <Txt x={0} y={-192} size={38}>real estate</Txt>
      </g>
    </g>
  );
}
function HeatWaves({ x, y }: { x: number; y: number }) {
  const f = useCurrentFrame();
  return (
    <g>
      {[-280, 0, 280].map((d, i) => {
        const k = ((f + i * 12) % 50) / 50;
        return <path key={d} d={`M ${x + d} ${y - 60 - k * 110} q 34 -34 0 -68 t 0 -68`} stroke="#FF9A50" strokeWidth={18} fill="none" strokeLinecap="round" opacity={Math.sin(k * Math.PI)} />;
      })}
    </g>
  );
}
function Thermo() {
  const f = useCurrentFrame();
  const k = ease(f, 10, 70);
  return (
    <g>
      <rect x={1520} y={220} width={90} height={520} rx={45} fill={T.cream} {...out} strokeWidth={9} />
      <circle cx={1565} cy={780} r={84} fill={T.red} {...out} strokeWidth={9} />
      <rect x={1545} y={640 - 340 * k} width={40} height={130 + 340 * k} rx={20} fill={T.red} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M 1620 ${300 + i * 90} h 40`} stroke={T.cream} strokeWidth={10} />)}
    </g>
  );
}
function Museum({ from, to }: { from: [number, number, number]; to: [number, number, number] }) {
  return (
    <Stage mood="day" from={from} to={to}>
      <rect width={1920} height={1080} fill="#E9E2D4" />
      <rect y={860} width={1920} height={220} fill="#B08A62" {...out} />
      <rect y={830} width={1920} height={34} fill="#F7F2E8" {...out} />
      <path d="M 640 0 L 560 180 H 1360 L 1280 0 Z" fill="#FFF6DA" opacity={0.8} />
      <Tapestry x={660} y={120} w={600} h={560} />
      <rect x={1330} y={480} width={130} height={90} rx={8} fill="#FFF" {...out} />
      <path d="M 1350 510 h 90 M 1350 535 h 60" stroke={T.ink} strokeWidth={6} />
      <path d="M 480 1040 V 860 M 1440 1040 V 860" stroke="#C9A24A" strokeWidth={22} />
      <path d="M 480 880 Q 960 1000 1440 880" stroke="#8E2A3C" strokeWidth={22} fill="none" />
      <Folk x={330} y={1030} s={1.2} who="scholarW" pose="point" expr="smile" />
      <Folk x={1620} y={1030} s={1.2} who="scholar" expr="smile" flip seed={4} />
    </Stage>
  );
}
function PaperPile() {
  const f = useCurrentFrame();
  return (
    <Stage mood="sepia" from={[960, 540, 1]} to={[960, 560, 1.15]}>
      <rect width={1920} height={1080} fill="#6E4A2C" />
      {["Literature", "Court records", "Diaries", "Medical books"].map((t, i) => {
        const k = ease(f, 4 + i * 26, 14);
        return (
          <g key={t} transform={`translate(${330 + i * 420} ${470 + (i % 2) * 90 - (1 - k) * 700}) rotate(${[-6, 4, -3, 6][i]}) scale(0.92)`}>
            <rect x={-210} y={-270} width={420} height={540} rx={16} fill={["#F4E6C2", "#EAD8AE", "#8B3A34", "#F0E0BA"][i]} {...out} strokeWidth={8} />
            {i === 2 ? <rect x={-150} y={-190} width={300} height={130} rx={10} fill={T.gold} {...out} /> : Array.from({ length: 8 }).map((_, j) => <path key={j} d={`M -150 ${-110 + j * 42} h ${j % 3 === 2 ? 200 : 300}`} stroke="#A68C5E" strokeWidth={9} strokeLinecap="round" />)}
            <Txt x={0} y={i === 2 ? -105 : -180} size={52} fill={T.ink}>{t}</Txt>
          </g>
        );
      })}
      <g>
        <circle cx={960 + Math.sin(f / 18) * 560} cy={640 + Math.cos(f / 13) * 80} r={130} fill="#CFEAF2" fillOpacity={0.28} {...out} strokeWidth={22} />
        <path d={`M ${960 + Math.sin(f / 18) * 560 + 96} ${640 + Math.cos(f / 13) * 80 + 96} l 110 120`} stroke={T.ink} strokeWidth={44} strokeLinecap="round" />
      </g>
    </Stage>
  );
}
function Homer() {
  return (
    <Stage mood="sepia" from={[960, 560, 1.05]} to={[960, 500, 1.25]} glow={[[960, 300, 700, "#FFE2A8", 0.4]]}>
      <rect width={1920} height={1080} fill="#B9C6CE" />
      {[180, 1540].map((x) => (
        <g key={x}>
          <rect x={x} y={120} width={200} height={960} fill="#EFE8DA" {...out} />
          {[40, 90, 140].map((d) => <path key={d} d={`M ${x + d} 160 V 1080`} stroke="#CFC4B0" strokeWidth={14} />)}
          <rect x={x - 30} y={80} width={260} height={70} rx={10} fill="#EFE8DA" {...out} />
        </g>
      ))}
      <rect x={740} y={800} width={440} height={280} fill="#DCD2C0" {...out} />
      <g transform="translate(960 480) scale(3.1)">
        <path d="M -100 104 C -96 70 -50 60 0 60 C 50 60 96 70 100 104 Z" fill="#F1EBDF" {...out} strokeWidth={3} />
        <circle r={62} fill="#F1EBDF" {...out} strokeWidth={3} />
        <path d="M -60 -6 C -70 -84 70 -84 60 -6 C 40 -40 -40 -40 -60 -6 Z" fill="#DED4C0" {...out} strokeWidth={3} />
        <path d="M -54 10 C -60 110 60 110 54 10 C 40 34 20 26 0 28 C -20 26 -40 34 -54 10 Z" fill="#DED4C0" {...out} strokeWidth={3} />
        <path d="M -32 -4 q 12 8 24 0 M 10 -4 q 12 8 24 0 M 0 6 q 10 8 0 14 M -12 40 q 12 8 24 0" fill="none" stroke={T.ink} strokeWidth={3.5} strokeLinecap="round" />
      </g>
      <Txt x={960} y={930} size={84}>HOMER</Txt>
      <Txt x={960} y={1010} size={44} fill={T.red}>The Odyssey</Txt>
    </Stage>
  );
}
function WakeUp() {
  const f = useCurrentFrame();
  const k = ease(f, 26, 26);
  return (
    <g>
      <g transform={`translate(600 ${700 - k * 110}) rotate(${-14 + k * 14}) scale(1.45)`}>
        {k > 0.4 ? <path d="M -70 190 C -76 14 76 14 70 190 Z" fill="#9A7448" {...out} /> : null}
        <Head who="servant" expr={k > 0.3 ? "flat" : "sleep"} />
      </g>
      <path d="M 520 900 C 500 780 600 740 700 760 C 900 740 1000 800 1080 840 Q 1140 870 1130 900 Z" fill="#6E5A44" {...out} />
    </g>
  );
}
function Shift({ x, y, who, b, d = 0 }: { x: number; y: number; who: Who; b: string; d?: number }) {
  const f = useCurrentFrame();
  return <Sleeper x={x} y={y} s={1.15} who={who} blanket={b} move={Math.sin(Math.min(Math.PI, lin(f, 20 + d, 50) * Math.PI))} expr={f < 60 + d ? "cold" : "sleep"} />;
}
function WarmHall() {
  const f = useCurrentFrame();
  return <Hall mode="sleep" level={0.5 + 0.5 * lin(f, 0, 70)} smoke={0.15} mood={f > 45 ? "fire" : "dark"} from={[960, 760, 1.3]} to={[960, 640, 1.05]} />;
}
function Toes() {
  const f = useCurrentFrame();
  const w = Math.sin(f * 1.6) * 5;
  return (
    <Stage mood="night" from={[960, 560, 1.05]} to={[960, 600, 1.25]} glow={cold}>
      <Stone color="#99949C" scale={1.3} />
      <path d="M 0 760 Q 480 640 960 740 T 1920 720 V 1080 H 0 Z" fill="#7E6A8A" {...out} strokeWidth={10} />
      {[-1, 1].map((k) => (
        <g key={k} transform={`translate(${960 + k * 210 + w} 740) scale(${k} 1) rotate(${8})`}>
          <path d="M -120 60 C -150 -160 -110 -300 0 -310 C 120 -310 150 -160 120 60 Z" fill="#B9CBE6" {...out} strokeWidth={10} />
          {[-96, -40, 12, 60, 102].map((t, i) => <ellipse key={t} cx={t} cy={-296 - (i < 2 ? 30 : 8) + Math.abs(t) * 0.18} rx={i === 0 ? 46 : 30} ry={i === 0 ? 54 : 36} fill="#8FB0E0" {...out} strokeWidth={8} />)}
        </g>
      ))}
      <Snow n={40} speed={2} r={6} />
    </Stage>
  );
}
function BedOfStrangers() {
  return (
    <Room from={[960, 640, 1.02]} to={[960, 640, 1.06]}>
      <BedFront x={520} y={640} w={880} heads={[{ who: "guard", expr: "sleep" }, { who: "cook", expr: "smile" }, { who: "modern", expr: "flat" }, { who: "traveller" }, { who: "peasant" }]} hs={0.92} patch />
      <HeatWaves x={960} y={500} />
    </Room>
  );
}
function AloneFloor() {
  return (
    <Chamber bed={false} pitcher={false} from={[960, 620, 1.02]} to={[960, 620, 1.06]}>
      <Sleeper x={860} y={980} s={1.25} who="modern" expr="cold" blanket="#6E7E94" />
    </Chamber>
  );
}
function Vote() {
  return (
    <>
      <Tag t="A: five in a bed" x={150} y={90} delay={2} />
      <Tag t="B: alone, freezing" x={150} y={90} right delay={10} color={T.teal} />
    </>
  );
}

/* ---------- episode ---------- */

export const CUT_STARTS = CUTS.map(([s]) => s);

/** Ambience beds: [from s, to s, sound, volume]. */
const AMB: [number, number, "wind" | "fire", number][] = [
  [3.9, 29.4, "wind", 0.2],
  [69.9, 92, "wind", 0.13],
  [102.8, 112, "wind", 0.13],
  [136.7, 165.9, "fire", 0.16],
  [176.9, 212, "fire", 0.11],
  [264.2, 272.6, "fire", 0.16],
  [314.4, 318.4, "wind", 0.16],
  [327, 333, "fire", 0.18],
  [333, 340, "wind", 0.18],
  [383.9, 397.3, "wind", 0.2],
  [397.3, 419.8, "fire", 0.18],
  [423.2, 426.4, "fire", 0.16],
  [448, 451.6, "fire", 0.16],
  [494.3, 498, "wind", 0.18],
  [501, 504, "fire", 0.14],
  [509.1, 514, "wind", 0.1],
];

export const CastlesEpisode: React.FC = () => (
  <AbsoluteFill style={{ background: T.ink }}>
    {CUTS.map(([s, node], i) => {
      const from = Math.round(s * FPS);
      const end = i + 1 < CUTS.length ? Math.round(CUTS[i + 1][0] * FPS) : CASTLES_DURATION;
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
    <Audio src={staticFile("tt03/voiceover.mp3")} />
    <Captions cues={CUES} />
  </AbsoluteFill>
);
