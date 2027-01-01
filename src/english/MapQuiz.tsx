import { Audio } from "@remotion/media";
import React from "react";
import { AbsoluteFill, Sequence, staticFile, useVideoConfig } from "remotion";
import {
  Center,
  End,
  Message,
  Part as BasePart,
  Pill,
  Subscribe,
  useT,
} from "./LetterQuiz";
import { Background, Card, Emoji, FlagPic, Timer, Title } from "./parts";
import data from "./quiz05.json";
import regions from "./quiz05-countries.json";
import mapData from "./quiz05-maps.json";
import { HintTiles } from "./StateQuiz";
import { CREAM, NAVY, NEUTRAL, YELLOW, display, pop } from "./theme";

type Part = BasePart & { count?: number };
type Round = {
  kind: "map";
  start: number;
  end: number;
  count: number;
  reveal: number;
  part: number;
  region: string;
  n: number;
  k: number;
  of: number;
  code: string;
  name: string;
  fact: string;
};
type Info = {
  box: number[];
  ring?: number[];
  zoom?: { land: string; shape?: string; ring?: number[]; dot?: boolean };
};
const scenes = data.scenes as (Round | Part)[];
export const QUIZ05_SECONDS = data.duration;
const MAPS = mapData as unknown as Record<
  string,
  { shapes: Record<string, string>; info: Record<string, Info> }
>;
const PARTS = [
  { main: "#19B37D", dark: "#0B6B55" },
  { main: "#F28C28", dark: "#A84B12" },
  { main: "#2F6FED", dark: "#15307F" },
  { main: "#E5484D", dark: "#8E1D3A" },
  { main: "#8B5CF6", dark: "#40218F" },
  { main: "#0EA5B7", dark: "#0A4F66" },
];
const SEA = "#A9DBF7";
const LAND = "#FBF3DC";
const DONE = "#CFE3B4";
const BORDER = "#A3946B";
const HOT = "#FF3B30";

/** All countries of a continent. Countries that were already asked are green */
const BaseMap = React.memo<{ region: string; k: number }>(({ region, k }) => {
  const { shapes } = MAPS[region];
  const list = regions.find((r) => r.region === region)!.countries;
  const done = new Set(list.slice(0, k).map((c) => c[0]));
  const here = new Set(list.map((c) => c[0]));
  return (
    <>
      {Object.entries(shapes).map(([code, d]) => (
        <path
          key={code}
          d={d}
          fill={done.has(code) ? DONE : here.has(code) ? LAND : "#E3DCC8"}
          stroke={BORDER}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
      ))}
    </>
  );
});
BaseMap.displayName = "BaseMap";

const Ring: React.FC<{ c: number[]; p: number }> = ({ c, p }) => (
  <>
    <circle
      cx={c[0]}
      cy={c[1]}
      r={c[2]}
      fill="none"
      stroke={HOT}
      strokeWidth={7}
    />
    <circle
      cx={c[0]}
      cy={c[1]}
      r={c[2] + p * 26}
      fill="none"
      stroke={HOT}
      strokeWidth={4}
      opacity={1 - p}
    />
  </>
);

const frame: React.CSSProperties = {
  boxSizing: "border-box",
  border: `8px solid ${NAVY}`,
  overflow: "hidden",
  background: SEA,
};

const MapPanel: React.FC<{ r: Round; t: number }> = ({ r, t }) => {
  const info = MAPS[r.region].info[r.code];
  const shape = MAPS[r.region].shapes[r.code];
  const p = ((t - r.start) % 1.1) / 1.1;
  // The country blinks for a moment, so the eye finds it
  const blink = t < r.start + 0.7 && Math.floor((t - r.start) / 0.12) % 2 === 1;
  const z = info.zoom;
  return (
    <div
      style={{
        position: "absolute",
        top: 112,
        left: 62,
        width: 1796,
        height: 676,
      }}
    >
      <div
        style={{
          ...frame,
          width: 1796,
          height: 676,
          borderRadius: 34,
          boxShadow: `0 10px 0 ${NAVY}`,
        }}
      >
        <svg viewBox="0 0 1780 660" width="100%" height="100%">
          <BaseMap region={r.region} k={r.k} />
          {shape ? (
            <path
              d={shape}
              fill={blink ? YELLOW : HOT}
              stroke={info.ring ? (blink ? YELLOW : HOT) : NAVY}
              strokeWidth={info.ring ? 5 : 2}
              strokeLinejoin="round"
            />
          ) : null}
          {info.ring ? <Ring c={info.ring} p={p} /> : null}
        </svg>
      </div>
      {z ? (
        <div
          style={{
            ...frame,
            position: "absolute",
            right: 26,
            top: 22,
            width: 520,
            height: 388,
            borderRadius: 28,
            boxShadow: `0 8px 0 ${NAVY}88`,
            scale: String(pop(t, r.start + 0.15, 0.25)),
          }}
        >
          <svg viewBox="0 0 540 400" width="100%" height="100%">
            <path
              d={z.land}
              fill={LAND}
              stroke={BORDER}
              strokeWidth={2}
              strokeLinejoin="round"
            />
            {z.shape ? (
              <path
                d={z.shape}
                fill={HOT}
                stroke={z.ring || r.code === "bs" ? HOT : NAVY}
                strokeWidth={z.ring ? 5 : 2.5}
                strokeLinejoin="round"
              />
            ) : null}
            {z.dot && z.ring ? (
              <circle
                cx={z.ring[0]}
                cy={z.ring[1]}
                r={6}
                fill={HOT}
                stroke={NAVY}
                strokeWidth={2}
              />
            ) : null}
            {z.ring ? <Ring c={z.ring} p={p} /> : null}
          </svg>
        </div>
      ) : null}
      {t >= r.reveal ? (
        <div
          style={{
            position: "absolute",
            right: 26,
            bottom: z ? 20 : 30,
            width: 520,
            height: z ? 220 : 320,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            scale: String(pop(t, r.reveal + 0.05, 0.3)),
          }}
        >
          <FlagPic code={r.code} folder="quiz05" w={500} h={z ? 212 : 310} />
        </div>
      ) : null}
    </div>
  );
};

const TopBar: React.FC<{ r: Round }> = ({ r }) => (
  <div
    style={{
      position: "absolute",
      top: 20,
      left: 62,
      right: 62,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    }}
  >
    <Pill bg={PARTS[r.part - 1].dark} color={CREAM}>
      {r.region.toUpperCase()}
    </Pill>
    <div
      style={{
        width: 620,
        height: 34,
        boxSizing: "border-box",
        border: `6px solid ${NAVY}`,
        borderRadius: 20,
        background: "#00000033",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: `${((r.k + 1) / r.of) * 100}%`,
          height: "100%",
          background: YELLOW,
        }}
      />
    </div>
    <Pill bg={CREAM}>{r.n} / 197</Pill>
  </div>
);

const RoundScene: React.FC<{ r: Round }> = ({ r }) => {
  const t = useT(r.start);
  const c = PARTS[r.part - 1];
  const open = t >= r.reveal;
  return (
    <AbsoluteFill>
      <Background t={t} main={c.main} dark={c.dark} />
      <TopBar r={r} />
      <MapPanel r={r} t={t} />
      <div
        style={{
          position: "absolute",
          top: 812,
          height: 150,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <HintTiles
          t={t}
          word={r.name.replace("-", " ").toUpperCase()}
          at={r.start + 0.05}
          hintAt={r.reveal - 1}
          openAt={r.reveal}
        />
      </div>
      <div
        style={{
          position: "absolute",
          top: 974,
          height: 98,
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {!open ? (
          <div style={{ scale: "0.74" }}>
            <Timer t={t} at={r.count} secs={3} />
          </div>
        ) : r.fact ? (
          <Card
            style={{
              padding: "8px 48px",
              fontSize: 44,
              borderRadius: 30,
              boxShadow: "none",
              scale: String(pop(t, r.reveal + 0.7)),
            }}
          >
            {r.fact}
          </Card>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

const Intro: React.FC<{ s: Part; t: number }> = ({ s, t }) => {
  const at = s.marks.map((m) => s.start + m);
  if (t < at[1] - 0.1)
    return (
      <Center gap={60}>
        <div style={{ display: "flex", gap: 80 }}>
          {[
            { a: "197", b: "countries", w: 700 },
            { a: "1", b: "map", w: 420 },
          ].map(({ a, b, w }, i) => (
            <Card
              key={b}
              style={{
                width: w,
                padding: "24px 0 40px",
                fontSize: 84,
                scale: String(i ? pop(t, at[0] + 2.4) : pop(t + 1, 0)),
              }}
            >
              <div
                style={{ fontFamily: display, fontSize: 290, lineHeight: 1.1 }}
              >
                {a}
              </div>
              {b}
            </Card>
          ))}
        </div>
        <Title size={100} style={{ scale: String(pop(t, at[0] + 3.9)) }}>
          Can you name <span style={{ color: YELLOW }}>every single one?</span>
        </Title>
      </Center>
    );
  if (t < at[2] - 0.1)
    return (
      <Center gap={20}>
        <Emoji size={250} style={{ scale: String(pop(t, at[1] - 0.05)) }}>
          😏
        </Emoji>
        <Title size={110} style={{ scale: String(pop(t, at[1] + 0.5)) }}>
          Most people don’t even get to
        </Title>
        <Title
          size={290}
          color={YELLOW}
          style={{ scale: String(pop(t, at[1] + 1.8)) }}
        >
          100
        </Title>
      </Center>
    );
  if (t < at[3] - 0.1)
    return (
      <Center gap={44}>
        <div
          style={{
            ...frame,
            width: 1000,
            height: 470,
            borderRadius: 34,
            scale: String(pop(t, at[2] - 0.05)),
          }}
        >
          <svg viewBox="130 20 1000 620" width="100%" height="100%">
            <BaseMap region="South America" k={0} />
            {t > at[2] + 0.6 ? (
              <path
                d={MAPS["South America"].shapes.br}
                fill={HOT}
                stroke={NAVY}
                strokeWidth={5}
              />
            ) : null}
          </svg>
        </div>
        <Title size={104} style={{ scale: String(pop(t, at[2] + 1.9)) }}>
          <span style={{ color: YELLOW }}>3 seconds</span> to name it
        </Title>
        <Card
          style={{
            padding: "16px 56px",
            fontSize: 58,
            scale: String(pop(t, at[2] + 3.9)),
          }}
        >
          1 point each. Stuck? The first letter appears at the end
        </Card>
      </Center>
    );
  return (
    <Center>
      <Title size={230} style={{ scale: String(pop(t, at[3] - 0.1)) }}>
        {t < at[3] + 0.6 ? "READY?" : "LET’S GO!"}
      </Title>
    </Center>
  );
};

const LevelCard: React.FC<{ s: Part; t: number }> = ({ s, t }) => {
  const at = s.start + s.marks[0];
  return (
    <Center gap={34}>
      <Title size={100} style={{ scale: String(pop(t, s.start + 0.1)) }}>
        {s.level === 6 ? "LAST PART" : `PART ${s.level}`}
      </Title>
      <Title
        size={s.text!.length > 8 ? 190 : 290}
        color={YELLOW}
        style={{ scale: String(pop(t, at + 0.9)) }}
      >
        {s.text!.toUpperCase()}
      </Title>
      <Card
        style={{
          padding: "18px 60px",
          fontSize: 68,
          scale: String(pop(t, at + 1.8)),
        }}
      >
        {s.count} countries
      </Card>
    </Center>
  );
};

const ROWS = [
  ["0–49", "Good start. Try again!", "🌱"],
  ["50–99", "Better than you think", "👍"],
  ["100–149", "Excellent!", "🏅"],
  ["150–197", "You could draw this map!", "🏆"],
];
const Scores: React.FC<{ s: Part; t: number }> = ({ s, t }) => (
  <Center gap={30}>
    <Title size={120} style={{ scale: String(pop(t, s.start + 0.2)) }}>
      Count your points!
    </Title>
    {ROWS.map(([a, b, e], i) => {
      const at = s.start + s.marks[i + 1];
      const next = i < 3 ? s.start + s.marks[i + 2] : s.end + 1;
      return (
        <Card
          key={a}
          style={{
            width: 1500,
            height: 148,
            boxSizing: "border-box",
            padding: "0 50px",
            display: "flex",
            alignItems: "center",
            gap: 46,
            fontSize: 66,
            background: t >= at && t < next ? YELLOW : CREAM,
            scale: String(pop(t, at)),
          }}
        >
          <div
            style={{
              fontFamily: display,
              fontSize: 84,
              width: 440,
              textAlign: "left",
            }}
          >
            {a}
          </div>
          <div style={{ flex: 1, textAlign: "left" }}>{b}</div>
          <Emoji size={92}>{e}</Emoji>
        </Card>
      );
    })}
  </Center>
);

const Bonus: React.FC<{ s: Part; t: number }> = ({ s, t }) => {
  const [a, b] = s.marks.map((m) => s.start + m);
  return (
    <Center gap={44}>
      <Title size={110} color={YELLOW} style={{ scale: String(pop(t, a)) }}>
        BONUS QUESTION
      </Title>
      <Title size={96} style={{ scale: String(pop(t, a + 2.2)) }}>
        Only one country lies in
        <br />
        <span style={{ color: YELLOW }}>all four hemispheres</span>
      </Title>
      <div style={{ display: "flex", gap: 34 }}>
        {["North", "South", "East", "West"].map((x, i) => (
          <Card
            key={x}
            style={{
              width: 320,
              padding: "20px 0",
              fontSize: 72,
              scale: String(pop(t, a + 6.2 + i * 0.42)),
            }}
          >
            {x}
          </Card>
        ))}
      </div>
      <Card
        style={{
          padding: "18px 56px",
          fontSize: 56,
          background: YELLOW,
          scale: String(pop(t, b + 1.2)),
        }}
      >
        Comment the country + your score + the one that got you
      </Card>
    </Center>
  );
};

const PartScene: React.FC<{ s: Part }> = ({ s }) => {
  const t = useT(s.start);
  const c = s.level ? PARTS[s.level - 1] : NEUTRAL;
  const View = {
    intro: Intro,
    level: LevelCard,
    message: Message,
    subscribe: Subscribe,
    scores: Scores,
    bonus: Bonus,
    end: End,
  }[s.kind]!;
  return (
    <AbsoluteFill>
      <Background t={t} main={c.main} dark={c.dark} />
      <View s={s} t={t} />
    </AbsoluteFill>
  );
};

export const MapQuiz: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      {scenes.map((s) => {
        const from = Math.round(s.start * fps);
        return (
          <Sequence
            key={s.start}
            name={"code" in s ? `${s.n} ${s.name}` : s.kind}
            from={from}
            durationInFrames={Math.round(s.end * fps) - from}
            premountFor={fps}
          >
            {"code" in s ? <RoundScene r={s} /> : <PartScene s={s} />}
          </Sequence>
        );
      })}
      <Audio name="Voice" src={staticFile("quiz05/voice.mp3")} />
      <Audio name="Music and effects" src={staticFile("quiz05/effects.mp3")} />
    </AbsoluteFill>
  );
};
