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
import data from "./quiz06.json";
import { HintTiles, StateMap } from "./StateQuiz";
import {
  CREAM,
  LEVELS,
  NAVY,
  NEUTRAL,
  YELLOW,
  body,
  display,
  pop,
} from "./theme";

type Clue = [text: string, from: number, to: number, emoji: string];
type Round = {
  kind: "clue";
  start: number;
  end: number;
  count: number;
  reveal: number;
  level: number;
  n: number;
  k: number;
  of: number;
  state: string;
  clues: Clue[];
};
const scenes = data.scenes as unknown as (Round | Part)[];
export const QUIZ06_SECONDS = data.duration;
const NAMES = ["EASY", "MEDIUM", "HARD", "IMPOSSIBLE"];
const points = (p: number) => `${p} POINT${p > 1 ? "S" : ""}`;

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
    <Pill bg={CREAM}>{r.n} / 50</Pill>
  </div>
);

/** One clue. Empty until it is read, yellow while it is the newest one */
const ClueCard: React.FC<{ c: Clue; i: number; r: Round; t: number }> = ({
  c: [text, from, , emoji],
  i,
  r,
  t,
}) => {
  const open = t >= from - 0.12;
  const next = i < 2 ? r.clues[i + 1][1] - 0.12 : r.reveal;
  const now = open && t < next;
  if (!open)
    return (
      <div
        style={{
          width: 1010,
          height: 196,
          boxSizing: "border-box",
          border: `8px dashed ${NAVY}88`,
          borderRadius: 36,
          background: "#ffffff22",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: display,
          fontSize: 58,
          color: `${NAVY}99`,
        }}
      >
        CLUE {i + 1}
      </div>
    );
  return (
    <Card
      style={{
        width: 1010,
        height: 196,
        boxSizing: "border-box",
        padding: "0 30px 0 26px",
        display: "flex",
        alignItems: "center",
        gap: 26,
        position: "relative",
        overflow: "hidden",
        background: now ? YELLOW : CREAM,
        scale: String(0.8 + 0.2 * pop(t, from - 0.12)),
      }}
    >
      <Emoji
        size={96}
        style={{
          width: 142,
          height: 142,
          lineHeight: "138px",
          flexShrink: 0,
          background: now ? CREAM : "#00000010",
          borderRadius: 28,
        }}
      >
        {emoji}
      </Emoji>
      <div
        style={{
          flex: 1,
          textAlign: "left",
          fontSize: text.length > 52 ? 50 : 56,
          lineHeight: 1.12,
        }}
      >
        {text}
      </div>
    </Card>
  );
};

/** What the answer is worth right now */
const Worth: React.FC<{ r: Round; t: number }> = ({ r, t }) => {
  const i = r.clues.filter((c) => t >= c[1] - 0.12).length;
  const p = 4 - Math.max(1, i);
  const at = i ? r.clues[i - 1][1] - 0.12 : r.start;
  return (
    <div
      style={{
        width: 760,
        height: 636,
        boxSizing: "border-box",
        borderRadius: 34,
        border: `8px solid ${NAVY}`,
        boxShadow: `0 12px 0 ${NAVY}`,
        background: LEVELS[r.level - 1].dark,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 18,
      }}
    >
      <Title size={330} style={{ rotate: `${Math.sin(t * 3) * 5}deg` }}>
        ?
      </Title>
      <Title
        size={120}
        color={YELLOW}
        style={{ scale: String(0.6 + 0.4 * pop(t, at)) }}
      >
        {points(p)}
      </Title>
    </div>
  );
};

const RoundScene: React.FC<{ r: Round }> = ({ r }) => {
  const t = useT(r.start);
  const l = LEVELS[r.level - 1];
  const open = t >= r.reveal;
  const last = t >= r.clues[2][1];
  // The clue that is running now: its bar empties until the next clue
  const now = r.clues.filter((c) => t >= c[1]).length - 1;
  return (
    <AbsoluteFill>
      <Background t={t} main={l.main} dark={l.dark} />
      <TopBar r={r} />
      <div
        style={{
          position: "absolute",
          top: 136,
          left: 60,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {r.clues.map((c, i) => (
          <ClueCard key={i} c={c} i={i} r={r} t={t} />
        ))}
      </div>
      <div style={{ position: "absolute", top: 136, left: 1100 }}>
        {open ? (
          <div style={{ scale: String(0.85 + 0.15 * pop(t, r.reveal)) }}>
            <StateMap r={r} t={t} w={760} h={636} star={false} />
          </div>
        ) : (
          <Worth r={r} t={t} />
        )}
      </div>
      {last ? (
        <div style={{ position: "absolute", top: 812, left: 0, right: 0 }}>
          <HintTiles
            t={t}
            word={r.state.toUpperCase()}
            at={r.clues[2][1]}
            hintAt={r.reveal - 1}
            openAt={r.reveal}
          />
        </div>
      ) : null}
      {now >= 0 && now < 2 ? (
        <div
          style={{
            position: "absolute",
            top: 812,
            height: 240,
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
          }}
        >
          <Title size={64}>Next clue in</Title>
          <div style={{ scale: "0.8" }}>
            <Timer
              t={t}
              at={r.clues[now][2]}
              secs={r.clues[now + 1][1] - r.clues[now][2]}
            />
          </div>
        </div>
      ) : null}
      {last && !open ? (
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
          <div style={{ scale: String(0.76 * pop(t, r.clues[2][1])) }}>
            <Timer t={t} at={r.count} secs={3} />
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const Intro: React.FC<{ s: Part; t: number }> = ({ s, t }) => {
  const at = s.marks.map((m) => s.start + m);
  if (t < at[1] - 0.1)
    return (
      <Center gap={56}>
        <Title size={130} style={{ scale: String(pop(t + 1, 0)) }}>
          I’m thinking of <span style={{ color: YELLOW }}>a state</span>
        </Title>
        <div style={{ display: "flex", gap: 50 }}>
          {[1, 2, 3].map((n, i) => (
            <Card
              key={n}
              style={{
                width: 420,
                padding: "26px 0 36px",
                fontSize: 72,
                scale: String(pop(t, at[0] + 1.5 + i * 0.25)),
              }}
            >
              <div
                style={{ fontFamily: display, fontSize: 210, lineHeight: 1.1 }}
              >
                ?
              </div>
              Clue {n}
            </Card>
          ))}
        </div>
        <Title size={92} style={{ scale: String(pop(t, at[0] + 3.1)) }}>
          How fast can you name it?
        </Title>
      </Center>
    );
  if (t < at[2] - 0.1)
    return (
      <Center gap={40}>
        {[0.2, 3.1, 5.3].map((d, i) => (
          <Card
            key={d}
            style={{
              width: 1350,
              height: 220,
              boxSizing: "border-box",
              padding: "0 70px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: 92,
              scale: String(pop(t, at[1] + d)),
            }}
          >
            After clue {i + 1}
            <div
              style={{
                fontFamily: display,
                fontSize: 100,
                background: YELLOW,
                border: `7px solid ${NAVY}`,
                borderRadius: 30,
                width: 560,
              }}
            >
              {points(3 - i)}
            </div>
          </Card>
        ))}
      </Center>
    );
  if (t < at[3] - 0.1)
    return (
      <Center gap={36}>
        <Title size={106} style={{ scale: String(pop(t, at[2])) }}>
          Clue 1 is always <span style={{ color: "#FF8A7A" }}>the hardest</span>
        </Title>
        <Title size={110} style={{ scale: String(pop(t, at[2] + 2.1)) }}>
          50 states
        </Title>
        <Card
          style={{
            padding: "20px 90px 34px",
            fontSize: 76,
            scale: String(pop(t, at[2] + 4)),
          }}
        >
          <div style={{ fontFamily: display, fontSize: 260, lineHeight: 1.1 }}>
            150
          </div>
          points is the top score
        </Card>
      </Center>
    );
  return (
    <Center>
      <Title size={230} style={{ scale: String(pop(t, at[3] - 0.1)) }}>
        {t < at[3] + 0.9 ? "READY?" : "LET’S GO!"}
      </Title>
    </Center>
  );
};

const SUBS = [
  "12 states",
  "13 states",
  "13 states",
  "3 points here are really worth something",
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
          scale: String(pop(t, at + (s.level! > 3 ? 2.9 : 1.2))),
        }}
      >
        {SUBS[s.level! - 1]}
      </Card>
    </Center>
  );
};

const ROWS = [
  ["0–49", "Good start. Try again!", "🌱"],
  ["50–89", "Better than you think", "👍"],
  ["90–119", "Excellent!", "🏅"],
  ["120–150", "Nobody knows it better!", "🏆"],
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
    <Center gap={36}>
      <Title size={110} color={YELLOW} style={{ scale: String(pop(t, a)) }}>
        BONUS QUESTION
      </Title>
      <div
        style={{
          position: "relative",
          width: 620,
          height: 400,
          border: `8px solid ${NAVY}`,
          borderRadius: 30,
          overflow: "hidden",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          scale: String(pop(t, a + 2.2)),
        }}
      >
        {LEVELS.map((l) => (
          <div
            key={l.name}
            style={{
              background: l.main,
              border: `4px solid ${NAVY}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Title size={130}>?</Title>
          </div>
        ))}
        <div
          style={{
            position: "absolute",
            left: 302 - 26,
            top: 192 - 26,
            width: 52,
            height: 52,
            boxSizing: "border-box",
            borderRadius: 30,
            background: YELLOW,
            border: `8px solid ${NAVY}`,
            scale: String(1 + 0.15 * Math.sin(t * 6)),
          }}
        />
      </div>
      <Title size={86} style={{ scale: String(pop(t, a + 2.4)) }}>
        Which <span style={{ color: YELLOW }}>4 states</span> meet at one point?
      </Title>
      <Card
        style={{
          padding: "20px 64px",
          fontSize: 60,
          fontFamily: body,
          scale: String(pop(t, b + 1.5)),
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

export const ClueQuiz: React.FC = () => {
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
      <Audio name="Voice" src={staticFile("quiz06/voice.mp3")} />
      <Audio name="Music and effects" src={staticFile("quiz06/effects.mp3")} />
    </AbsoluteFill>
  );
};
