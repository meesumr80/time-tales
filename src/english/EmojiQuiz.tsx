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
import data from "./quiz07.json";
import { HintTiles } from "./StateQuiz";
import { CREAM, LEVELS, NAVY, NEUTRAL, YELLOW, display, pop } from "./theme";

type Round = {
  kind: "word";
  start: number;
  end: number;
  count: number;
  secs: number;
  hint: number;
  reveal: number;
  level: number;
  n: number;
  k: number;
  of: number;
  word: string;
  emojis: string[];
  parts: string[];
  note: string | null;
};
const scenes = data.scenes as unknown as (Round | Part)[];
export const QUIZ07_SECONDS = data.duration;
const NAMES = ["EASY", "MEDIUM", "HARD", "IMPOSSIBLE"];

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
    <Pill bg={CREAM}>{r.n} / 35</Pill>
  </div>
);

/** Emoji cards with a plus between them. The spoken part shows at `openAt` */
const EmojiRow: React.FC<{
  t: number;
  at: number;
  emojis: string[];
  size: number;
  parts?: string[];
  openAt?: number;
}> = ({ t, at, emojis, size, parts, openAt = Infinity }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: size * 0.08,
    }}
  >
    {emojis.map((e, i) => (
      <React.Fragment key={i}>
        {i ? (
          <Title
            size={size * 0.36}
            color={YELLOW}
            style={{ scale: String(pop(t, at + i * 0.3)) }}
          >
            +
          </Title>
        ) : null}
        <Card
          style={{
            width: size,
            height: size,
            boxSizing: "border-box",
            position: "relative",
            borderRadius: 50,
            scale: String(pop(t, at + i * 0.3)),
          }}
        >
          <Emoji
            size={size * 0.62}
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              translate: `0 ${-size * 0.085 * (parts ? pop(t, openAt) : 0)}px`,
              rotate: `${Math.sin(t * 2.6 + i * 2) * 3}deg`,
            }}
          >
            {e}
          </Emoji>
          {parts && t >= openAt ? (
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: size * 0.02,
                fontFamily: display,
                fontSize: size * 0.16,
                scale: String(pop(t, openAt)),
              }}
            >
              {parts[i]}
            </div>
          ) : null}
        </Card>
      </React.Fragment>
    ))}
  </div>
);

const WordScene: React.FC<{ r: Round }> = ({ r }) => {
  const t = useT(r.start);
  const l = LEVELS[r.level - 1];
  const open = t >= r.reveal;
  return (
    <AbsoluteFill>
      <Background t={t} main={l.main} dark={l.dark} />
      <TopBar r={r} />
      <div style={{ position: "absolute", top: 152, left: 0, right: 0 }}>
        <EmojiRow
          t={t}
          at={r.start + 0.2}
          emojis={r.emojis}
          size={530}
          parts={r.parts}
          openAt={r.reveal}
        />
      </div>
      <div style={{ position: "absolute", top: 740, left: 0, right: 0 }}>
        <HintTiles
          t={t}
          word={r.word.toUpperCase()}
          at={r.start + 0.6}
          hintAt={r.hint}
          openAt={r.reveal}
        />
      </div>
      <div
        style={{
          position: "absolute",
          top: 922,
          height: 130,
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {!open ? (
          <div style={{ scale: String(0.9 * pop(t, r.start + 0.6)) }}>
            <Timer t={t} at={r.count} secs={r.secs} />
          </div>
        ) : r.note ? (
          <Card
            style={{
              padding: "10px 52px",
              fontSize: 54,
              borderRadius: 30,
              boxShadow: "none",
              scale: String(pop(t, r.reveal + 1.1)),
            }}
          >
            {r.note}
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
        <Title size={150} style={{ scale: String(pop(t + 1, 0)) }}>
          2 emojis = <span style={{ color: YELLOW }}>1 word</span>
        </Title>
        <EmojiRow t={t} at={at[0] + 0.1} emojis={["🍎", "🥧"]} size={440} />
        <Title size={110} style={{ scale: String(pop(t, at[0] + 2.1)) }}>
          Can you read them?
        </Title>
      </Center>
    );
  if (t < at[2] - 0.1)
    return (
      <Center gap={50}>
        <Title size={230} style={{ scale: String(pop(t, at[1] + 0.1)) }}>
          35 <span style={{ color: YELLOW }}>puzzles</span>
        </Title>
        <Card
          style={{
            padding: "24px 90px",
            fontSize: 100,
            scale: String(pop(t, at[1] + 1.8)),
          }}
        >
          1 word = 1 point
        </Card>
      </Center>
    );
  if (t < at[3] - 0.1)
    return (
      <Center gap={50}>
        <Title size={140} style={{ scale: String(pop(t, at[2])) }}>
          It starts easy…
        </Title>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 50,
            scale: String(pop(t, at[2] + 2.6)),
          }}
        >
          <Emoji size={260}>👁️</Emoji>
          <div style={{ position: "relative" }}>
            <Title size={260}>=</Title>
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                width: 230,
                height: 34,
                boxSizing: "border-box",
                background: "#FF5A4F",
                border: `8px solid ${NAVY}`,
                borderRadius: 20,
                translate: "-50% -50%",
                rotate: "-58deg",
              }}
            />
          </div>
          <Emoji size={260}>👄</Emoji>
        </div>
        <Title size={92} style={{ scale: String(pop(t, at[2] + 2.8)) }}>
          What you see is <span style={{ color: "#FF8A7A" }}>not</span> what you
          say!
        </Title>
      </Center>
    );
  return (
    <Center>
      <Title size={230} style={{ scale: String(pop(t, at[3] - 0.1)) }}>
        {t < at[3] + 0.85 ? "READY?" : "LET’S GO!"}
      </Title>
    </Center>
  );
};

const SUBS = [
  "Put the two emojis together",
  "6 seconds for each word",
  "Say the emojis out loud!",
  "Only the sound counts",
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
          scale: String(pop(t, at + [2.1, 1.2, 2.2, 2.6][s.level! - 1])),
        }}
      >
        {SUBS[s.level! - 1]}
      </Card>
    </Center>
  );
};

const ROWS = [
  ["0–14", "Good start. Try again!", "🌱"],
  ["15–24", "Better than you think", "👍"],
  ["25–31", "Excellent!", "🏅"],
  ["32–35", "You speak fluent emoji!", "🏆"],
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
      <Title size={120} color={YELLOW} style={{ scale: String(pop(t, a)) }}>
        BONUS PUZZLE
      </Title>
      <EmojiRow t={t} at={a + 2.9} emojis={["🐱", "🅰️", "🪵"]} size={400} />
      <Title size={92} style={{ scale: String(pop(t, a + 4.6)) }}>
        3 emojis = 1 word
      </Title>
      <Card
        style={{
          padding: "20px 64px",
          fontSize: 58,
          scale: String(pop(t, b + 1.2)),
        }}
      >
        Comment the word + your score + the puzzle that got you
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

export const EmojiQuiz: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      {scenes.map((s) => {
        const from = Math.round(s.start * fps);
        return (
          <Sequence
            key={s.start}
            name={"word" in s ? `${s.n} ${s.word}` : s.kind}
            from={from}
            durationInFrames={Math.round(s.end * fps) - from}
            premountFor={fps}
          >
            {"word" in s ? <WordScene r={s} /> : <PartScene s={s} />}
          </Sequence>
        );
      })}
      <Audio name="Voice" src={staticFile("quiz07/voice.mp3")} />
      <Audio name="Music and effects" src={staticFile("quiz07/effects.mp3")} />
    </AbsoluteFill>
  );
};
