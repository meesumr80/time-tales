import { Audio } from "@remotion/media";
import React from "react";
import {
  AbsoluteFill,
  Img,
  Sequence,
  staticFile,
  useVideoConfig,
} from "remotion";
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
import data from "./quiz08.json";
import { HintTiles } from "./StateQuiz";
import {
  CREAM,
  LEVELS,
  NAVY,
  NEUTRAL,
  YELLOW,
  display,
  ease,
  pop,
} from "./theme";

type Round = {
  kind: "flag";
  start: number;
  end: number;
  count: number;
  secs: number;
  hint: number;
  reveal: number;
  nameAt: number;
  level: number;
  n: number;
  k: number;
  of: number;
  code: string;
  name: string;
  letter: string;
  x: number;
  y: number;
  size: number;
  turn: number;
  color: string;
  gold: boolean;
  stars: number;
};
const scenes = data.scenes as unknown as (Round | Part)[];
export const QUIZ08_SECONDS = data.duration;
const NAMES = ["EASY", "MEDIUM", "HARD", "IMPOSSIBLE"];
const GOLD = "#FFC400";
/** Width divided by height */
const SHAPE: Record<string, number> = {
  ar: 1.6,
  bt: 1.5,
  ca: 2.0,
  cl: 1.5,
  co: 1.5,
  de: 1.6663,
  fi: 1.6362,
  fr: 1.5,
  gr: 1.5,
  it: 1.5,
  jm: 2.0,
  jp: 1.5,
  ke: 1.5,
  ki: 2.0,
  kz: 2.0,
  lk: 2.0,
  mn: 2.0,
  my: 2.0,
  pk: 1.5,
  pt: 1.5,
  sc: 2.0,
  se: 1.6,
  tr: 1.5,
  ua: 1.5,
  vn: 1.5,
  za: 1.5,
};

const TopBar: React.FC<{ r: Round }> = ({ r }) => (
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
    <Pill bg={LEVELS[r.level - 1].dark} color={CREAM}>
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
    <Pill bg={CREAM}>{r.n} / 26</Pill>
  </div>
);

/** Six places for the gold letters. The letters are not shown, viewers write them down */
const Stars: React.FC<{ r: Round; t: number }> = ({ r, t }) => (
  <div
    style={{
      position: "absolute",
      right: 62,
      top: 146,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 12,
    }}
  >
    {Array.from({ length: 6 }, (_, i) => {
      const fresh = r.gold && i === r.stars && t >= r.reveal;
      const on = i < r.stars || fresh;
      return (
        <div
          key={i}
          style={{
            width: 90,
            height: 90,
            boxSizing: "border-box",
            borderRadius: 24,
            border: `6px solid ${NAVY}`,
            background: on ? GOLD : "#00000033",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: on ? CREAM : "#ffffff66",
            fontFamily: display,
            fontSize: 54,
            scale: String(fresh ? 0.5 + 0.5 * pop(t, r.reveal + 0.3) : 1),
          }}
        >
          <svg viewBox="-12 -12 24 24" width={62} height={62}>
            <path
              d="M0-10 2.9-3.6 9.8-2.9 4.6 1.7 6.1 8.5 0 5-6.1 8.5-4.6 1.7-9.8-2.9-2.9-3.6Z"
              fill={on ? CREAM : "#ffffff40"}
              stroke={on ? NAVY : "none"}
              strokeWidth={1.6}
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    })}
  </div>
);

/** The flag with its letter: nearly invisible first, then bright with a ring */
const SecretFlag: React.FC<{ r: Round; t: number }> = ({ r, t }) => {
  const h = 600;
  const w = Math.round(h * SHAPE[r.code]);
  const open = t >= r.reveal;
  const p = pop(t, r.reveal, 0.45);
  const small = r.size * h;
  const big = Math.max(small * 1.15, 150);
  const ring = ((t - r.reveal) % 1.1) / 1.1;
  const color = r.gold ? GOLD : CREAM;
  // The bright letter stays inside the flag
  const edge = (v: number, max: number) =>
    Math.min(max - big * 0.72, Math.max(big * 0.72, v));
  const m = ease(t, r.reveal, r.reveal + 0.3);
  const x = r.x * w + (edge(r.x * w, w) - r.x * w) * m;
  const y = r.y * h + (edge(r.y * h, h) - r.y * h) * m;
  return (
    <div
      style={{
        width: w,
        height: h,
        position: "relative",
        boxSizing: "content-box",
        border: `8px solid ${NAVY}`,
        borderRadius: 14,
        boxShadow: `0 12px 0 ${NAVY}`,
        overflow: "hidden",
        scale: String(0.7 + 0.3 * pop(t, r.start + 0.1)),
      }}
    >
      <Img
        src={staticFile(`quiz08/flags/${r.code}.svg`)}
        style={{ width: w, height: h, display: "block" }}
      />
      {open ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "#000",
            opacity: 0.35 * m,
          }}
        />
      ) : null}
      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          translate: "-50% -50%",
          rotate: `${r.turn * (1 - m)}deg`,
          fontFamily: display,
          lineHeight: 1,
        }}
      >
        {open ? (
          <Title size={small + (big - small) * p} color={color}>
            {r.letter}
          </Title>
        ) : (
          <div style={{ fontSize: small, lineHeight: 1.1, color: r.color }}>
            {r.letter}
          </div>
        )}
      </div>
      {open ? (
        <svg
          width={w}
          height={h}
          style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}
        >
          <circle
            cx={x}
            cy={y}
            r={big * 0.66 * p}
            fill="none"
            stroke={color}
            strokeWidth={10}
          />
          <circle
            cx={x}
            cy={y}
            r={big * (0.66 + 0.5 * ring)}
            fill="none"
            stroke={color}
            strokeWidth={6}
            opacity={1 - ring}
          />
        </svg>
      ) : null}
    </div>
  );
};

const FlagScene: React.FC<{ r: Round }> = ({ r }) => {
  const t = useT(r.start);
  const l = LEVELS[r.level - 1];
  const open = t >= r.reveal;
  const gold = open && r.gold;
  return (
    <AbsoluteFill>
      <Background t={t} main={l.main} dark={l.dark} />
      <TopBar r={r} />
      <Stars r={r} t={t} />
      <div
        style={{
          position: "absolute",
          top: 138,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <SecretFlag r={r} t={t} />
      </div>
      <div
        style={{
          position: "absolute",
          top: 796,
          left: 0,
          right: 0,
          height: 150,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 60,
          scale: "0.86",
        }}
      >
        <div
          style={{
            width: 150,
            height: 150,
            boxSizing: "border-box",
            flexShrink: 0,
            borderRadius: 80,
            border: `8px solid ${NAVY}`,
            boxShadow: `0 8px 0 ${NAVY}`,
            background: gold ? GOLD : open ? CREAM : "#ffffff40",
            color: open ? NAVY : CREAM,
            fontFamily: display,
            fontSize: 100,
            lineHeight: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            scale: String(
              pop(t, r.start + 0.4) * (open ? 0.6 + 0.4 * pop(t, r.reveal) : 1),
            ),
          }}
        >
          {open ? r.letter : "?"}
        </div>
        <HintTiles
          t={t}
          word={r.name.toUpperCase()}
          at={r.start + 0.5}
          hintAt={r.hint}
          openAt={r.nameAt}
        />
      </div>
      <div
        style={{
          position: "absolute",
          top: 956,
          height: 110,
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {!open ? (
          <div style={{ scale: String(0.78 * pop(t, r.start + 0.5)) }}>
            <Timer t={t} at={r.count} secs={r.secs} />
          </div>
        ) : gold ? (
          <Title
            size={70}
            color={GOLD}
            style={{ scale: String(pop(t, r.reveal + 0.2)) }}
          >
            GOLD LETTER! Write it down
          </Title>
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
        <Title size={124} style={{ scale: String(pop(t + 1, 0)) }}>
          Every flag hides
          <br />a <span style={{ color: YELLOW }}>secret letter</span>
        </Title>
        <div style={{ display: "flex", gap: 50 }}>
          {["jp", "fr", "de"].map((c, i) => (
            <div
              key={c}
              style={{
                position: "relative",
                border: `8px solid ${NAVY}`,
                borderRadius: 14,
                overflow: "hidden",
                height: 300,
                scale: String(pop(t + 0.3, s.start + i * 0.15)),
              }}
            >
              <Img
                src={staticFile(`quiz08/flags/${c}.svg`)}
                style={{ height: 300, width: 300 * SHAPE[c], display: "block" }}
              />
              <Title
                size={190}
                style={{
                  position: "absolute",
                  inset: 0,
                  top: 40,
                  rotate: `${Math.sin(t * 4 + i) * 8}deg`,
                }}
              >
                ?
              </Title>
            </div>
          ))}
        </div>
      </Center>
    );
  if (t < at[2] - 0.1)
    return (
      <Center gap={50}>
        <Title size={220} style={{ scale: String(pop(t, at[1] + 0.1)) }}>
          26 <span style={{ color: YELLOW }}>flags</span>
        </Title>
        <Title size={170} style={{ scale: String(pop(t, at[1] + 2.1)) }}>
          A to Z
        </Title>
        <Card
          style={{
            padding: "22px 80px",
            fontSize: 76,
            scale: String(pop(t, at[1] + 3.4)),
          }}
        >
          Every letter is used exactly once
        </Card>
      </Center>
    );
  if (t < at[3] - 0.1)
    return (
      <Center gap={40}>
        {[
          ["🔍", "Find the letter", "1 POINT", 0.1],
          ["🌍", "Name the country", "+1 POINT", 2.3],
          ["🏆", "Top score", "52", 4.8],
        ].map(([e, a, b, d]) => (
          <Card
            key={String(a)}
            style={{
              width: 1640,
              height: 220,
              boxSizing: "border-box",
              padding: "0 60px",
              display: "flex",
              alignItems: "center",
              gap: 50,
              fontSize: 88,
              scale: String(pop(t, at[2] + Number(d))),
            }}
          >
            <Emoji size={120}>{e}</Emoji>
            <div style={{ flex: 1, textAlign: "left" }}>{a}</div>
            <div
              style={{
                fontFamily: display,
                fontSize: 84,
                background: YELLOW,
                border: `7px solid ${NAVY}`,
                borderRadius: 30,
                width: 490,
              }}
            >
              {b}
            </div>
          </Card>
        ))}
      </Center>
    );
  if (t < at[4] - 0.1)
    return (
      <Center gap={60}>
        <Title size={130} style={{ scale: String(pop(t, at[3])) }}>
          Watch for <span style={{ color: GOLD }}>gold letters!</span>
        </Title>
        <GoldTiles t={t} at={at[3] + 2.1} />
        <Title size={100} style={{ scale: String(pop(t, at[3] + 4.6)) }}>
          They spell a <span style={{ color: GOLD }}>secret word</span>
        </Title>
      </Center>
    );
  return (
    <Center>
      <Title size={230} style={{ scale: String(pop(t, at[4] - 0.1)) }}>
        {t < at[4] + 0.6 ? "READY?" : "LET’S GO!"}
      </Title>
    </Center>
  );
};

const GoldTiles: React.FC<{ t: number; at: number }> = ({ t, at }) => (
  <div style={{ display: "flex", gap: 28 }}>
    {Array.from({ length: 6 }, (_, i) => (
      <div
        key={i}
        style={{
          width: 190,
          height: 216,
          boxSizing: "border-box",
          borderRadius: 36,
          border: `9px solid ${NAVY}`,
          boxShadow: `0 12px 0 ${NAVY}`,
          background: GOLD,
          color: NAVY,
          fontFamily: display,
          fontSize: 140,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          scale: String(pop(t, at + i * 0.15)),
          rotate: `${Math.sin(t * 3 + i) * 3}deg`,
        }}
      >
        ?
      </div>
    ))}
  </div>
);

const SUBS = [
  "Find the letter and the country",
  "The letters are getting smaller",
  "Almost the same color as the flag",
  "Get closer to your screen",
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
          scale: String(pop(t, at + [1.3, 1.9, 2.0, 2.4][s.level! - 1])),
        }}
      >
        {SUBS[s.level! - 1]}
      </Card>
    </Center>
  );
};

const ROWS = [
  ["0–19", "Good start. Try again!", "🌱"],
  ["20–34", "Better than you think", "👍"],
  ["35–46", "Excellent!", "🏅"],
  ["47–52", "The eyes of an eagle!", "🦅"],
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
    <Center gap={54}>
      <Title size={130} color={GOLD} style={{ scale: String(pop(t, a)) }}>
        THE 6 GOLD LETTERS
      </Title>
      <GoldTiles t={t} at={a + 0.9} />
      <Title size={100} style={{ scale: String(pop(t, a + 2.8)) }}>
        Which word do they spell?
      </Title>
      <Card
        style={{
          padding: "20px 64px",
          fontSize: 58,
          scale: String(pop(t, b + 1.2)),
        }}
      >
        Comment the word + your score + the flag that got you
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

export const SecretQuiz: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      {scenes.map((s) => {
        const from = Math.round(s.start * fps);
        return (
          <Sequence
            key={s.start}
            name={"letter" in s ? `${s.n} ${s.name}` : s.kind}
            from={from}
            durationInFrames={Math.round(s.end * fps) - from}
            premountFor={fps}
          >
            {"letter" in s ? <FlagScene r={s} /> : <PartScene s={s} />}
          </Sequence>
        );
      })}
      <Audio name="Voice" src={staticFile("quiz08/voice.mp3")} />
      <Audio name="Music and effects" src={staticFile("quiz08/effects.mp3")} />
    </AbsoluteFill>
  );
};
