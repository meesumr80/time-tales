import { Audio } from "@remotion/media";
import React from "react";
import { AbsoluteFill, Sequence, staticFile, useVideoConfig } from "remotion";
import {
  Center,
  End,
  Message,
  Part,
  Pill,
  Subscribe,
  useT,
} from "./LetterQuiz";
import { Background, Card, Emoji, Timer, Title } from "./parts";
import data from "./quiz02.json";
import {
  CREAM,
  LEVELS,
  NAVY,
  NEUTRAL,
  YELLOW,
  body,
  display,
  ease,
  pop,
} from "./theme";
import usMap from "./us-map.json";

type Round = {
  kind: "state";
  start: number;
  end: number;
  count: number;
  reveal: number;
  level: number;
  n: number;
  k: number;
  of: number;
  state: string;
  capital: string;
  fact: string;
};
const scenes = data.scenes as (Round | Part)[];
export const QUIZ02_SECONDS = data.duration;

const NAMES = ["EASY", "MEDIUM", "TRAP LEVEL", "IMPOSSIBLE"];
const US = usMap as unknown as Record<
  string,
  { d: string; box: number[]; cap: number[] | null }
>;

const TopBar: React.FC<{ r: Round }> = ({ r }) => {
  const l = LEVELS[r.level - 1];
  return (
    <div
      style={{
        position: "absolute",
        top: 36,
        left: 70,
        right: 70,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <Pill bg={l.dark} color={CREAM}>
        {NAMES[r.level - 1]}
      </Pill>
      <div style={{ display: "flex", gap: 12 }}>
        {Array.from({ length: r.of }, (_, i) => (
          <div
            key={i}
            style={{
              width: 34,
              height: 34,
              borderRadius: 20,
              border: `6px solid ${NAVY}`,
              background: i < r.k ? CREAM : i === r.k ? YELLOW : "#00000033",
              boxSizing: "border-box",
            }}
          />
        ))}
      </div>
      <Pill bg={CREAM}>{r.n} / 50</Pill>
    </div>
  );
};

/** One tile per letter: empty first, then the first letter, then the whole name */
export const HintTiles: React.FC<{
  t: number;
  word: string;
  at: number;
  hintAt: number;
  openAt: number;
}> = ({ t, word, at, hintAt, openAt }) => {
  const size = Math.min(132, 1700 / (word.length * 1.09));
  return (
    <div
      style={{ display: "flex", justifyContent: "center", gap: size * 0.09 }}
    >
      {word.split("").map((c, i) => {
        if (c === " ") return <div key={i} style={{ width: size * 0.4 }} />;
        const from = i ? openAt + (i - 1) * 0.03 : hintAt;
        const shown = t >= from;
        return (
          <div
            key={i}
            style={{
              width: size,
              height: size * 1.14,
              boxSizing: "border-box",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: !shown ? "#ffffff40" : i ? CREAM : YELLOW,
              border: `6px solid ${NAVY}`,
              borderRadius: size * 0.18,
              boxShadow: `0 ${size * 0.06}px 0 ${NAVY}`,
              color: NAVY,
              fontFamily: display,
              fontSize: size * 0.72,
              scale: String(
                pop(t, at + i * 0.02, 0.25) *
                  (shown ? 0.75 + 0.25 * pop(t, from, 0.25) : 1),
              ),
            }}
          >
            {shown ? c : ""}
          </div>
        );
      })}
    </div>
  );
};

/** Whole country first, then a zoom to the state and its capital */
export const StateMap: React.FC<{
  r: { state: string; start: number; reveal: number; level: number };
  t: number;
  w?: number;
  h?: number;
  star?: boolean;
}> = ({ r, t, w: W = 1090, h: H = 650, star: capital = true }) => {
  const s = US[r.state];
  const [x0, y0, x1, y1] = s.box;
  const full = 1045;
  const near = Math.max(170, (x1 - x0) * 1.7, (y1 - y0) * 1.5 * (W / H));
  const z = ease(t, r.reveal + 0.05, r.reveal + 0.75);
  const w = full * Math.pow(Math.min(near, full) / full, z);
  const p = near >= full ? 0 : (full - w) / (full - near);
  const cx = 487 + ((x0 + x1) / 2 - 487) * p;
  const cy = 305 + ((y0 + y1) / 2 - 305) * p;
  const h = (w * H) / W;
  const u = w / W;
  const inset = (name: string) => name === "Alaska" || name === "Hawaii";
  const small = r.state === "Hawaii" || Math.max(x1 - x0, y1 - y0) < 62;
  const pulse = ((t - r.start) % 1.1) / 1.1;
  const color = LEVELS[r.level - 1].main;
  const star = pop(t, r.reveal + 0.55);
  return (
    <div
      style={{
        width: W,
        height: H,
        boxSizing: "border-box",
        borderRadius: 34,
        border: `8px solid ${NAVY}`,
        boxShadow: `0 12px 0 ${NAVY}`,
        overflow: "hidden",
        background: "#B7C6DE",
      }}
    >
      <svg
        viewBox={`${cx - w / 2} ${cy - h / 2} ${w} ${h}`}
        width="100%"
        height="100%"
      >
        {Object.entries(US).map(([name, v]) => (
          <path
            key={name}
            d={v.d}
            fill="#F3E8CB"
            stroke="#9C8F6E"
            strokeWidth={2.5 * u}
            // Alaska and Hawaii are drawn as insets, so they fade out in a zoom
            opacity={inset(name) || inset(r.state) ? 1 - z : 1}
            strokeLinejoin="round"
          />
        ))}
        <path
          d={s.d}
          fill={color}
          stroke={NAVY}
          strokeWidth={5 * u}
          strokeLinejoin="round"
        />
        {small ? (
          <circle
            cx={(x0 + x1) / 2}
            cy={(y0 + y1) / 2}
            r={40 + pulse * 16}
            fill="none"
            stroke="#E5254A"
            strokeWidth={8 * u}
            opacity={(1 - z) * (1 - pulse * 0.7)}
          />
        ) : null}
        {capital && s.cap && star > 0 ? (
          <g
            transform={`translate(${s.cap[0]} ${s.cap[1]}) scale(${u * 1.7 * star})`}
          >
            <path
              d="M0,-20L5.9,-8.1L19,-6.2L9.5,3.1L11.8,16.2L0,10L-11.8,16.2L-9.5,3.1L-19,-6.2L-5.9,-8.1Z"
              fill={YELLOW}
              stroke={NAVY}
              strokeWidth={5}
              strokeLinejoin="round"
              paintOrder="stroke"
            />
          </g>
        ) : null}
      </svg>
    </div>
  );
};

const RoundScene: React.FC<{ r: Round }> = ({ r }) => {
  const t = useT(r.start);
  const l = LEVELS[r.level - 1];
  const open = t >= r.reveal;
  const longest = Math.max(...r.state.split(" ").map((w) => w.length));
  return (
    <AbsoluteFill>
      <Background t={t} main={l.main} dark={l.dark} />
      <TopBar r={r} />
      <div
        style={{
          position: "absolute",
          top: 130,
          left: 70,
          scale: String(0.9 + 0.1 * pop(t, r.start + 0.05)),
        }}
      >
        <StateMap r={r} t={t} />
      </div>
      <div
        style={{
          position: "absolute",
          top: 130,
          left: 1190,
          width: 670,
          height: 650,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 30,
        }}
      >
        <Title size={58} color={YELLOW}>
          CAPITAL OF
        </Title>
        <Title
          size={Math.min(150, 660 / (longest * 0.69))}
          style={{ scale: String(pop(t, r.start + 0.25)) }}
        >
          {r.state}
        </Title>
      </div>
      <div style={{ position: "absolute", top: 812, left: 0, right: 0 }}>
        <HintTiles
          t={t}
          word={r.capital.toUpperCase()}
          at={r.start + 0.3}
          hintAt={r.count + 2}
          openAt={r.reveal}
        />
      </div>
      <div
        style={{
          position: "absolute",
          top: 972,
          height: 100,
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {!open ? (
          <div style={{ scale: String(0.76 * pop(t, r.start + 0.3)) }}>
            <Timer t={t} at={r.count} secs={3} />
          </div>
        ) : r.fact ? (
          <Card
            style={{
              padding: "8px 48px",
              fontSize: 46,
              borderRadius: 30,
              boxShadow: "none",
              scale: String(pop(t, r.reveal + 0.8)),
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
          {["states", "capitals"].map((w, i) => (
            <Card
              key={w}
              style={{
                width: 560,
                padding: "30px 0 44px",
                fontSize: 84,
                scale: String(i ? pop(t, at[0] + 1.1) : pop(t + 1, 0)),
              }}
            >
              <div
                style={{ fontFamily: display, fontSize: 290, lineHeight: 1.1 }}
              >
                50
              </div>
              {w}
            </Card>
          ))}
        </div>
      </Center>
    );
  if (t < at[2] - 0.1)
    return (
      <Center gap={30}>
        <Emoji size={260} style={{ scale: String(pop(t, at[1] - 0.05)) }}>
          🏙️
        </Emoji>
        <Title size={130} style={{ scale: String(pop(t, at[1])) }}>
          The biggest city?
        </Title>
        <Title
          size={130}
          color="#FF8A7A"
          style={{ scale: String(pop(t, at[1] + 1.5)) }}
        >
          Usually wrong!
        </Title>
      </Center>
    );
  if (t < at[3] - 0.1)
    return (
      <Center gap={54}>
        <Title size={120} style={{ scale: String(pop(t, at[2])) }}>
          You have <span style={{ color: YELLOW }}>3 seconds</span>
        </Title>
        <HintTiles
          t={t}
          word="CAPITAL"
          at={at[2] + 1}
          hintAt={at[2] + 2.6}
          openAt={9999}
        />
        <Card
          style={{
            padding: "22px 64px",
            fontSize: 66,
            scale: String(pop(t, at[2] + 2.4)),
          }}
        >
          Stuck? The first letter appears at the end
        </Card>
        <Title size={84} style={{ scale: String(pop(t, at[2] + 3.7)) }}>
          1 point each
        </Title>
      </Center>
    );
  if (t < at[4] - 0.1)
    return (
      <Center gap={30}>
        <Emoji size={230} style={{ scale: String(pop(t, at[3] - 0.05)) }}>
          🏆
        </Emoji>
        <Title
          size={230}
          color={YELLOW}
          style={{ scale: String(pop(t, at[3])) }}
        >
          40+
        </Title>
        <Title size={104} style={{ scale: String(pop(t, at[3] + 1.2)) }}>
          You really know America
        </Title>
      </Center>
    );
  return (
    <Center>
      <Title size={230} style={{ scale: String(pop(t, at[4] - 0.1)) }}>
        {t < at[4] + 0.75 ? "READY?" : "LET’S GO!"}
      </Title>
    </Center>
  );
};

const SUBS = [
  "12 states",
  "13 states",
  "Your first idea is probably wrong",
  "The capitals almost everyone forgets",
];
const LevelCard: React.FC<{ s: Part; t: number }> = ({ s, t }) => {
  const at = s.start + s.marks[0];
  const name = NAMES[s.level! - 1];
  return (
    <Center gap={30}>
      <Title size={110} style={{ scale: String(pop(t, s.start + 0.1)) }}>
        LEVEL {s.level}
      </Title>
      <Title
        size={name.length > 8 ? 220 : 270}
        color={YELLOW}
        style={{ scale: String(pop(t, at + 0.9)) }}
      >
        {name}
      </Title>
      <Card
        style={{
          padding: "18px 60px",
          fontSize: 64,
          scale: String(pop(t, at + (s.level! > 2 ? 2.2 : 1.2))),
        }}
      >
        {SUBS[s.level! - 1]}
      </Card>
    </Center>
  );
};

const ROWS = [
  ["0–19", "Good start. Try again!", "🌱"],
  ["20–34", "Better than you think", "🗺️"],
  ["35–44", "Excellent!", "🏅"],
  ["45–50", "You should be teaching this!", "🏆"],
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
              width: 330,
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
      <Emoji size={210} style={{ scale: String(pop(t, a + 2.3)) }}>
        🏛️ 🎩
      </Emoji>
      <Title size={104} style={{ scale: String(pop(t, a + 2.4)) }}>
        4 capitals are named
        <br />
        after <span style={{ color: YELLOW }}>US presidents</span>
      </Title>
      <Card
        style={{
          padding: "20px 64px",
          fontSize: 60,
          fontFamily: body,
          scale: String(pop(t, b + 1.2)),
        }}
      >
        Comment all 4 + your score + the state that got you
      </Card>
    </Center>
  );
};

const PartScene: React.FC<{ s: Part }> = ({ s }) => {
  const t = useT(s.start);
  const c = s.level ? LEVELS[s.level - 1] : NEUTRAL;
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

export const StateQuiz: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      {scenes.map((s) => {
        const from = Math.round(s.start * fps);
        return (
          <Sequence
            key={s.start}
            name={"state" in s ? `${s.n} ${s.state}` : s.kind}
            from={from}
            durationInFrames={Math.round(s.end * fps) - from}
            premountFor={fps}
          >
            {"state" in s ? <RoundScene r={s} /> : <PartScene s={s} />}
          </Sequence>
        );
      })}
      <Audio name="Voice" src={staticFile("quiz02/voice.mp3")} />
      <Audio name="Music and effects" src={staticFile("quiz02/effects.mp3")} />
    </AbsoluteFill>
  );
};
