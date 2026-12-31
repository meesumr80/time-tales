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
import mapData from "./quiz03-maps.json";
import data from "./quiz03.json";
import {
  CREAM,
  NAVY,
  NEUTRAL,
  YELLOW,
  body,
  display,
  ease,
  pop,
} from "./theme";

type Round = {
  kind: "choice" | "tf" | "size" | "open";
  start: number;
  end: number;
  count: number;
  secs: number;
  reveal: number;
  level: number;
  n: number;
  k: number;
  question: string;
  emoji: string;
  options: string[];
  areas: string[];
  right: number;
  answer: string;
  fact: string;
  map: string;
};
type MapShape = {
  land: string;
  hl: string;
  also: string;
  lakes: string;
  pts: [number, number, string][];
  moon?: string;
  line?: number[][];
};
const scenes = data.scenes as (Round | Part)[];
export const QUIZ03_SECONDS = data.duration;
const MAPS = mapData.maps as unknown as Record<string, MapShape>;
const SIZES = mapData.sizes as { d: string; norm: number }[][];

const ROUNDS = [
  {
    name: "WARM-UP",
    main: "#19B37D",
    dark: "#0B6B55",
    sub: "Pick the right answer",
  },
  {
    name: "TRUE OR FALSE?",
    main: "#1AA7C4",
    dark: "#0B4F70",
    sub: "Trust nothing",
  },
  {
    name: "WHICH IS BIGGER?",
    main: "#F28C28",
    dark: "#A84B12",
    sub: "By total area",
  },
  {
    name: "HARD",
    main: "#E5484D",
    dark: "#8E1D3A",
    sub: "Pick the right answer",
  },
  {
    name: "EXPERT",
    main: "#8B5CF6",
    dark: "#40218F",
    sub: "No options. 5 seconds.",
  },
];
const GREEN = "#2FCB7A";
const RED = "#FF5A4F";

const TopBar: React.FC<{ r: Round }> = ({ r }) => {
  const l = ROUNDS[r.level - 1];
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
        {l.name}
      </Pill>
      <div style={{ display: "flex", gap: 12 }}>
        {Array.from({ length: 10 }, (_, i) => (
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

/** Answer map with highlighted places and labelled stars */
const AnswerMap: React.FC<{
  id: string;
  color: string;
  t: number;
  at: number;
}> = ({ id, color, t, at }) => {
  const m = MAPS[id];
  return (
    <svg viewBox="0 0 800 560" width="100%" height="100%">
      <path d={m.land} fill="#F3E8CB" stroke="#F3E8CB" strokeWidth={1.5} />
      <path
        d={m.also}
        fill="#F6BE5B"
        stroke={NAVY}
        strokeWidth={
          id === "germany" || id === "reno" || id === "maine" ? 3 : 1.5
        }
        strokeLinejoin="round"
      />
      <path
        d={m.hl}
        fill={color}
        stroke={id === "africa" ? color : NAVY}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      <path d={m.lakes} fill="#9BD4F5" />
      {m.moon ? (
        <path
          d={m.moon}
          fill="#ffffffb0"
          stroke={NAVY}
          strokeWidth={5}
          strokeDasharray="16 12"
          opacity={ease(t, at + 0.5, at + 1)}
        />
      ) : null}
      {m.line ? (
        <line
          x1={m.line[0][0]}
          y1={m.line[0][1]}
          x2={m.line[1][0]}
          y2={m.line[1][1]}
          stroke="#E5254A"
          strokeWidth={5}
          strokeDasharray="14 12"
        />
      ) : null}
      {m.pts.map(([x, y, label], i) => {
        const water = label.endsWith("Sea") || /(Ocean|Gulf)$/.test(label);
        const w = label.length * 19 + 36;
        const lx = Math.min(790 - w / 2, Math.max(10 + w / 2, x));
        const ly = y > 460 ? y - 58 : y + 56;
        const s = pop(t, at + 0.35 + i * 0.25);
        return (
          <g key={label} opacity={Math.min(1, s * 2)}>
            {water && label !== "Dead Sea" ? null : (
              <path
                transform={`translate(${x} ${y}) scale(${1.25 * s})`}
                d="M0,-20L5.9,-8.1L19,-6.2L9.5,3.1L11.8,16.2L0,10L-11.8,16.2L-9.5,3.1L-19,-6.2L-5.9,-8.1Z"
                fill={YELLOW}
                stroke={NAVY}
                strokeWidth={6}
                strokeLinejoin="round"
                paintOrder="stroke"
              />
            )}
            <rect
              x={lx - w / 2}
              y={(water && label !== "Dead Sea" ? y : ly) - 25}
              width={w}
              height={50}
              rx={16}
              fill={CREAM}
              stroke={NAVY}
              strokeWidth={4}
            />
            <text
              x={lx}
              y={(water && label !== "Dead Sea" ? y : ly) + 11}
              textAnchor="middle"
              fontFamily={body}
              fontWeight={600}
              fontSize={32}
              fill={NAVY}
            >
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

const Picture: React.FC<{ r: Round; t: number }> = ({ r, t }) => {
  const open = t >= r.reveal;
  return (
    <div
      style={{
        position: "absolute",
        left: 990,
        top: 340,
        width: 860,
        height: 602,
        boxSizing: "border-box",
        borderRadius: 34,
        border: `8px solid ${NAVY}`,
        boxShadow: `0 12px 0 ${NAVY}`,
        overflow: "hidden",
        background: open ? "#9BD4F5" : "#ffffff2e",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        scale: String(
          open
            ? 0.94 + 0.06 * pop(t, r.reveal, 0.3)
            : 0.9 + 0.1 * pop(t, r.start + 0.05),
        ),
      }}
    >
      {open ? (
        <AnswerMap
          id={r.map}
          color={ROUNDS[r.level - 1].main}
          t={t}
          at={r.reveal}
        />
      ) : (
        <Emoji
          size={330}
          style={{
            scale: String(pop(t, r.start + 0.2)),
            rotate: `${Math.sin(t * 2.4) * 5}deg`,
          }}
        >
          {r.emoji}
        </Emoji>
      )}
    </div>
  );
};

const Options: React.FC<{ r: Round; t: number }> = ({ r, t }) => {
  const tf = r.kind === "tf";
  const open = t >= r.reveal;
  const h = tf ? 286 : r.options.length === 3 ? 182 : 131;
  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        top: 340,
        width: 870,
        height: 602,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {r.options.map((o, i) => {
        const ok = i === r.right;
        const bg = tf ? (i ? RED : GREEN) : open && ok ? GREEN : CREAM;
        const on = pop(t, r.start + 0.5 + i * 0.14);
        return (
          <div
            key={o}
            style={{
              height: h,
              boxSizing: "border-box",
              display: "flex",
              alignItems: "center",
              gap: 34,
              padding: "0 34px",
              background: bg,
              border: `8px solid ${NAVY}`,
              borderRadius: 34,
              boxShadow: `0 10px 0 ${NAVY}`,
              opacity: open && !ok ? 0.32 : 1,
              scale: String(
                on * (open && ok ? 1 + 0.04 * pop(t, r.reveal, 0.3) : 1),
              ),
              justifyContent: tf ? "center" : "flex-start",
            }}
          >
            {tf ? null : (
              <div
                style={{
                  width: 82,
                  height: 82,
                  borderRadius: 24,
                  background: open && ok ? CREAM : YELLOW,
                  border: `6px solid ${NAVY}`,
                  boxSizing: "border-box",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: display,
                  fontSize: 50,
                  color: NAVY,
                }}
              >
                {open && ok ? "✓" : "ABCD"[i]}
              </div>
            )}
            <div
              style={{
                fontFamily: tf ? display : body,
                fontWeight: tf ? 400 : 600,
                fontSize: tf ? 150 : 74,
                color: NAVY,
              }}
            >
              {o}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const OpenAnswer: React.FC<{ r: Round; t: number }> = ({ r, t }) => {
  const open = t >= r.reveal;
  const lines = r.answer.split(" & ");
  const longest = Math.max(
    ...lines.flatMap((x) => x.split(" ")).map((w) => w.length),
  );
  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        top: 340,
        width: 870,
        height: 602,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 20,
      }}
    >
      {open ? (
        <Title
          size={Math.min(190, 850 / (longest * 0.7))}
          color={YELLOW}
          style={{ scale: String(pop(t, r.reveal)) }}
        >
          {lines.map((x, i) => (
            <div key={x}>
              {i ? "& " : ""}
              {x}
            </div>
          ))}
        </Title>
      ) : (
        <>
          <Title
            size={330}
            color={YELLOW}
            style={{
              scale: String(pop(t, r.start + 0.3)),
              rotate: `${Math.sin(t * 3) * 4}deg`,
            }}
          >
            ?
          </Title>
          <Title size={76} style={{ scale: String(pop(t, r.start + 0.5)) }}>
            Say your answer!
          </Title>
        </>
      )}
    </div>
  );
};

/** Both places start at the same size, then change to their real proportions */
const SizeRound: React.FC<{ r: Round; t: number }> = ({ r, t }) => {
  const open = t >= r.reveal;
  const z = ease(t, r.reveal, r.reveal + 0.8);
  return (
    <>
      {r.options.map((o, i) => {
        const s = SIZES[r.k][i];
        const ok = open && i === r.right;
        const k = Math.pow(s.norm, 1 - z);
        return (
          <div
            key={o}
            style={{
              position: "absolute",
              left: i ? 985 : 70,
              top: 262,
              width: 865,
              height: 680,
              boxSizing: "border-box",
              borderRadius: 34,
              border: `8px solid ${ok ? YELLOW : NAVY}`,
              boxShadow: `0 12px 0 ${NAVY}`,
              background: ok ? "#ffffff55" : "#ffffff2e",
              scale: String(pop(t, r.start + 0.2 + i * 0.35)),
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "14px 0 16px",
            }}
          >
            <Title size={92}>{o}</Title>
            <svg viewBox="-410 -215 820 430" width={820} height={430}>
              {/* outline behind, fill on top, so Africa shows no inner borders */}
              <path
                d={s.d}
                transform={`scale(${k})`}
                fill={NAVY}
                stroke={NAVY}
                strokeWidth={9 / k}
                strokeLinejoin="round"
              />
              <path
                d={s.d}
                transform={`scale(${k})`}
                fill={ok ? YELLOW : CREAM}
                stroke={ok ? YELLOW : CREAM}
                strokeWidth={1.2 / k}
                strokeLinejoin="round"
              />
            </svg>
            <div
              style={{
                height: 70,
                fontFamily: display,
                fontSize: 54,
                color: NAVY,
                scale: String(pop(t, r.reveal + 0.5)),
              }}
            >
              {r.areas[i]} sq mi
            </div>
          </div>
        );
      })}
      <div
        style={{
          position: "absolute",
          left: 960 - 65,
          top: 540,
          width: 130,
          height: 130,
          borderRadius: 70,
          background: YELLOW,
          border: `8px solid ${NAVY}`,
          boxSizing: "border-box",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: display,
          fontSize: 56,
          color: NAVY,
          scale: String(pop(t, r.start + 0.5)),
        }}
      >
        VS
      </div>
    </>
  );
};

const RoundScene: React.FC<{ r: Round }> = ({ r }) => {
  const t = useT(r.start);
  const l = ROUNDS[r.level - 1];
  const open = t >= r.reveal;
  const size = r.kind === "size";
  const note = size
    ? [
        r.fact,
        "Shown at the same scale",
        r.k === 0 ? "France incl. overseas" : "",
      ]
        .filter(Boolean)
        .join(" · ")
    : r.fact;
  return (
    <AbsoluteFill>
      <Background t={t} main={l.main} dark={l.dark} />
      <TopBar r={r} />
      <div
        style={{
          position: "absolute",
          top: size ? 130 : 128,
          left: 60,
          right: 60,
          height: size ? 120 : 195,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          scale: String(0.85 + 0.15 * pop(t, r.start + 0.05)),
        }}
      >
        <Title
          size={
            size
              ? 92
              : r.question.length > 58
                ? 74
                : r.question.length > 38
                  ? 78
                  : 92
          }
          style={{ textWrap: "balance" }}
        >
          {size ? "Which is bigger?" : r.question}
        </Title>
      </div>
      {size ? (
        <SizeRound r={r} t={t} />
      ) : (
        <>
          {r.kind === "open" ? (
            <OpenAnswer r={r} t={t} />
          ) : (
            <Options r={r} t={t} />
          )}
          <Picture r={r} t={t} />
        </>
      )}
      <div
        style={{
          position: "absolute",
          top: 968,
          height: 104,
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {!open ? (
          <div style={{ scale: String(0.76 * pop(t, r.start + 0.3)) }}>
            <Timer t={t} at={r.count} secs={r.secs} />
          </div>
        ) : note ? (
          <Card
            style={{
              padding: "8px 48px",
              fontSize: 46,
              borderRadius: 30,
              boxShadow: "none",
              scale: String(pop(t, r.reveal + 0.7)),
            }}
          >
            {note}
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
        <div style={{ display: "flex", gap: 60 }}>
          {[
            ["50", "questions", -1],
            ["5", "rounds", 1.4],
            ["35", "to pass", 2.9],
          ].map(([n, w, d], i) => (
            <Card
              key={w}
              style={{
                width: 500,
                padding: "30px 0 44px",
                fontSize: 76,
                background: i === 2 ? YELLOW : CREAM,
                scale: String(pop(t, i ? at[0] + Number(d) : -1)),
              }}
            >
              <div
                style={{ fontFamily: display, fontSize: 260, lineHeight: 1.1 }}
              >
                {n}
              </div>
              {w}
            </Card>
          ))}
        </div>
      </Center>
    );
  if (t < at[2] - 0.1) {
    const lost = t >= at[1] + 3.2;
    return (
      <Center gap={40}>
        <Emoji
          size={330}
          style={{ scale: String(pop(t, lost ? at[1] + 3.2 : at[1] - 0.05)) }}
        >
          {lost ? "😱" : "😎"}
        </Emoji>
        <Title size={130} style={{ scale: String(pop(t, at[1] + 0.1)) }}>
          “I’m completely sure!”
        </Title>
        <Title
          size={130}
          color="#FF8A7A"
          style={{ scale: String(pop(t, at[1] + 3.2)) }}
        >
          Wrong!
        </Title>
      </Center>
    );
  }
  if (t < at[3] - 0.1)
    return (
      <Center gap={50}>
        <Title
          size={210}
          color={YELLOW}
          style={{ scale: String(pop(t, at[2])) }}
        >
          1 POINT
        </Title>
        <Title size={110} style={{ scale: String(pop(t, at[2] + 0.6)) }}>
          for every correct answer
        </Title>
        <Card
          style={{
            padding: "22px 64px",
            fontSize: 72,
            scale: String(pop(t, at[2] + 2.5)),
          }}
        >
          Keep count!
        </Card>
      </Center>
    );
  return (
    <Center>
      <Title size={230} style={{ scale: String(pop(t, at[3] - 0.1)) }}>
        {t < at[3] + 0.7 ? "READY?" : "LET’S GO!"}
      </Title>
    </Center>
  );
};

const LevelCard: React.FC<{ s: Part; t: number }> = ({ s, t }) => {
  const at = s.start + s.marks[0];
  const l = ROUNDS[s.level! - 1];
  return (
    <Center gap={34}>
      <Title size={110} style={{ scale: String(pop(t, s.start + 0.1)) }}>
        ROUND {s.level}
      </Title>
      <Title
        size={l.name.length > 10 ? 170 : 250}
        color={YELLOW}
        style={{ scale: String(pop(t, at + 0.9)) }}
      >
        {l.name}
      </Title>
      <Card
        style={{
          padding: "18px 60px",
          fontSize: 64,
          scale: String(pop(t, at + (s.level === 1 ? 2.2 : 1.5))),
        }}
      >
        {l.sub}
      </Card>
    </Center>
  );
};

const ROWS = [
  ["0–19", "Good start. Try again!", "🌱"],
  ["20–34", "So close!", "🤏"],
  ["35–44", "You passed!", "🎓"],
  ["45–50", "Geography genius!", "🏆"],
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
            width: 1400,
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
      <Emoji size={200} style={{ scale: String(pop(t, a + 2.5)) }}>
        🗺️ ⭕
      </Emoji>
      <Title size={100} style={{ scale: String(pop(t, a + 2.6)) }}>
        <span style={{ color: YELLOW }}>3 countries</span> are surrounded
        <br />
        by just 1 other country
      </Title>
      <Card
        style={{
          padding: "20px 60px",
          fontSize: 56,
          scale: String(pop(t, b + 0.6)),
        }}
      >
        Comment all 3 + your score + the question that got you
      </Card>
    </Center>
  );
};

const PartScene: React.FC<{ s: Part }> = ({ s }) => {
  const t = useT(s.start);
  const c = s.level ? ROUNDS[s.level - 1] : NEUTRAL;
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

export const GeoTest: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      {scenes.map((s) => {
        const from = Math.round(s.start * fps);
        return (
          <Sequence
            key={s.start}
            name={"question" in s ? `${s.n} ${s.answer}` : s.kind}
            from={from}
            durationInFrames={Math.round(s.end * fps) - from}
            premountFor={fps}
          >
            {"question" in s ? <RoundScene r={s} /> : <PartScene s={s} />}
          </Sequence>
        );
      })}
      <Audio name="Voice" src={staticFile("quiz03/voice.mp3")} />
      <Audio name="Music and effects" src={staticFile("quiz03/effects.mp3")} />
    </AbsoluteFill>
  );
};
