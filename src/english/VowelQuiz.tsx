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
import data from "./quiz09.json";
import { StateMap } from "./StateQuiz";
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
  kind: "state";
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
  state: string;
  note: string | null;
};
const scenes = data.scenes as unknown as (Round | Part)[];
export const QUIZ09_SECONDS = data.duration;
const NAMES = ["EASY", "MEDIUM", "HARD", "IMPOSSIBLE"];
const isVowel = (c: string) => "AEIOU".includes(c);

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

const Tile: React.FC<{
  size: number;
  bg?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ size, bg = CREAM, style, children }) => (
  <div
    style={{
      width: size,
      height: size * 1.14,
      boxSizing: "border-box",
      flexShrink: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: bg,
      border: `${Math.max(5, size * 0.04)}px solid ${NAVY}`,
      borderRadius: size * 0.18,
      boxShadow: `0 ${size * 0.06}px 0 ${NAVY}`,
      color: NAVY,
      fontFamily: display,
      fontSize: size * 0.72,
      ...style,
    }}
  >
    {children}
  </div>
);

/** Only the consonants first. The vowels push their way in at the answer */
const Name: React.FC<{ r: Round; t: number }> = ({ r, t }) => {
  const letters = r.state.toUpperCase().split("");
  const spaces = letters.filter((c) => c === " ").length;
  const all = letters.length - spaces;
  const some = letters.filter(
    (c, i) => c !== " " && (!isVowel(c) || i === 0),
  ).length;
  const fit = (n: number, max: number) =>
    Math.min(max, 1640 / (n * 1.09 + spaces * 0.4));
  const m = ease(t, r.reveal, r.reveal + 0.35);
  const big = fit(some, 250);
  const size = big + (fit(all, 150) - big) * m;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 490 - 255 * m,
        height: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {letters.map((c, i) => {
        if (c === " ")
          return <div key={i} style={{ width: size * 0.4, flexShrink: 0 }} />;
        const vowel = isVowel(c);
        const at = vowel
          ? i
            ? r.reveal + 0.05 + i * 0.02
            : r.hint
          : r.start + 0.15 + i * 0.03;
        const room = vowel ? ease(t, at, at + 0.25) : 1;
        if (vowel && t < at) return null;
        const hint = i === 0 && t >= r.hint && t < r.reveal;
        return (
          <div
            key={i}
            style={{
              width: size * 1.09 * room,
              flexShrink: 0,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Tile
              size={size}
              bg={vowel || hint ? YELLOW : CREAM}
              style={{
                scale: String(
                  pop(t, at) *
                    (hint && !vowel ? 0.85 + 0.15 * pop(t, r.hint) : 1),
                ),
                translate: `0 ${vowel && i ? -120 * (1 - ease(t, at, at + 0.3)) : 0}px`,
              }}
            >
              {c}
            </Tile>
          </div>
        );
      })}
    </div>
  );
};

const StateScene: React.FC<{ r: Round }> = ({ r }) => {
  const t = useT(r.start);
  const l = LEVELS[r.level - 1];
  const open = t >= r.reveal;
  return (
    <AbsoluteFill>
      <Background t={t} main={l.main} dark={l.dark} />
      <TopBar r={r} />
      {!open ? (
        <>
          <Title
            size={84}
            style={{ position: "absolute", top: 180, left: 0, right: 0 }}
          >
            Which state is this?
          </Title>
          <div
            style={{
              position: "absolute",
              top: 800,
              height: 140,
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ scale: String(pop(t, r.start + 0.4)) }}>
              <Timer t={t} at={r.count} secs={r.secs} />
            </div>
          </div>
        </>
      ) : (
        <>
          <div
            style={{
              position: "absolute",
              top: 372,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "center",
              scale: String(0.7 + 0.3 * pop(t, r.reveal)),
            }}
          >
            <StateMap r={r} t={t} w={1000} h={556} star={false} />
          </div>
          {r.note ? (
            <div
              style={{
                position: "absolute",
                top: 950,
                left: 0,
                right: 0,
                display: "flex",
                justifyContent: "center",
              }}
            >
              <Card
                style={{
                  padding: "10px 52px",
                  fontSize: 54,
                  borderRadius: 30,
                  boxShadow: "none",
                  scale: String(pop(t, r.reveal + 1)),
                }}
              >
                {r.note}
              </Card>
            </div>
          ) : null}
        </>
      )}
      <Name r={r} t={t} />
    </AbsoluteFill>
  );
};

/** When each vowel is said, in seconds after the start of the line */
const SAID = [0.15, 0.85, 1.6, 2.35, 3.4];
const Intro: React.FC<{ s: Part; t: number }> = ({ s, t }) => {
  const at = s.marks.map((m) => s.start + m);
  if (t < at[1] - 0.1)
    return (
      <Center gap={70}>
        <Title size={124} style={{ scale: String(pop(t + 1, 0)) }}>
          50 states, <span style={{ color: YELLOW }}>no vowels</span>
        </Title>
        <div style={{ display: "flex", gap: 20 }}>
          {"STATES".split("").map((c, i) => {
            const gone = isVowel(c) ? ease(t, at[0] + 1.2, at[0] + 1.7) : 0;
            return (
              <Tile
                key={i}
                size={200}
                bg={isVowel(c) ? YELLOW : CREAM}
                style={{
                  translate: `0 ${gone * 900}px`,
                  rotate: `${gone * 70}deg`,
                }}
              >
                {c}
              </Tile>
            );
          })}
        </div>
        <Title size={104} style={{ scale: String(pop(t, at[0] + 3.2)) }}>
          Can you still read them?
        </Title>
      </Center>
    );
  if (t < at[2] - 0.1)
    return (
      <Center gap={80}>
        <div style={{ display: "flex", gap: 30 }}>
          {"AEIOU".split("").map((c, i) => {
            const x = pop(t, at[1] + SAID[i]);
            return (
              <div key={c} style={{ position: "relative" }}>
                <Tile size={250} bg={x > 0.5 ? "#C9CFDD" : YELLOW}>
                  {c}
                </Tile>
                <div
                  style={{
                    position: "absolute",
                    left: -15,
                    top: 124,
                    width: 280,
                    height: 36,
                    boxSizing: "border-box",
                    background: "#FF5A4F",
                    border: `8px solid ${NAVY}`,
                    borderRadius: 20,
                    rotate: "-45deg",
                    scale: `${x} 1`,
                  }}
                />
              </div>
            );
          })}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 50,
            scale: String(pop(t, at[1] + 4.3)),
          }}
        >
          <Tile size={200}>Y</Tile>
          <Title size={150}>stays!</Title>
        </div>
      </Center>
    );
  if (t < at[3] - 0.1)
    return (
      <Center gap={60}>
        <Card
          style={{
            padding: "30px 100px",
            fontSize: 120,
            scale: String(pop(t, at[2] + 0.2)),
          }}
        >
          1 state = 1 point
        </Card>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 50,
            scale: String(pop(t, at[2] + 2.3)),
          }}
        >
          <Emoji size={170}>💡</Emoji>
          <Title size={100}>
            Stuck? The <span style={{ color: YELLOW }}>first letter</span>
            <br />
            comes in the last second
          </Title>
        </div>
      </Center>
    );
  if (t < at[4] - 0.1)
    return (
      <Center gap={70}>
        <Title size={120} style={{ scale: String(pop(t, at[3])) }}>
          The last state…
        </Title>
        <Tile
          size={300}
          bg={YELLOW}
          style={{
            scale: String(pop(t, at[3] + 1.6)),
            rotate: `${Math.sin(t * 4) * 6}deg`,
          }}
        >
          ?
        </Tile>
        <Title size={120} style={{ scale: String(pop(t, at[3] + 1.6)) }}>
          just <span style={{ color: YELLOW }}>1 letter</span> left!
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
  "4 seconds for each state",
  "5 seconds for each state",
  "6 seconds for each state",
  "Even the first letter is gone",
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
          scale: String(pop(t, at + [1.5, 1.9, 1.85, 2.5][s.level! - 1])),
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
  ["35–44", "Excellent!", "🏅"],
  ["45–50", "Who needs vowels?", "🏆"],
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
      <Title size={116} color={YELLOW} style={{ scale: String(pop(t, a)) }}>
        BONUS QUESTION
      </Title>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 14,
          width: 1560,
        }}
      >
        {"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((c, i) => (
          <Tile
            key={c}
            size={104}
            bg={Math.floor(t * 9) % 26 === i && t > a + 4 ? YELLOW : CREAM}
            style={{ scale: String(pop(t, a + 3 + i * 0.03)) }}
          >
            {c}
          </Tile>
        ))}
      </div>
      <Title size={88} style={{ scale: String(pop(t, a + 5.8)) }}>
        Which letter is in <span style={{ color: YELLOW }}>no state name?</span>
      </Title>
      <Card
        style={{
          padding: "20px 64px",
          fontSize: 58,
          scale: String(pop(t, b + 1.5)),
        }}
      >
        Comment the letter + your score + the state that got you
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

export const VowelQuiz: React.FC = () => {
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
            {"state" in s ? <StateScene r={s} /> : <PartScene s={s} />}
          </Sequence>
        );
      })}
      <Audio name="Voice" src={staticFile("quiz09/voice.mp3")} />
      <Audio name="Music and effects" src={staticFile("quiz09/effects.mp3")} />
    </AbsoluteFill>
  );
};
