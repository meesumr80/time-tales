import { Audio } from "@remotion/media";
import React from "react";
import {
  AbsoluteFill,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  Background,
  Card,
  Emoji,
  FlagPic,
  MapPic,
  Tiles,
  Timer,
  Title,
} from "./parts";
import data from "./quiz01.json";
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

type Answer = { code: string; name: string; at: number };
type Round = {
  kind: "round";
  start: number;
  end: number;
  level: number;
  n: number;
  letters: string;
  clue: string;
  emoji: string;
  clueAt: number;
  count: number;
  secs: number;
  reveal: number;
  fact: string;
  factAt: number;
  answers: Answer[];
};
export type Part = {
  kind: string;
  start: number;
  end: number;
  marks: number[];
  level?: number;
  text?: string;
  sub?: string;
  emoji?: string;
  pct?: number;
};
const scenes = data.scenes as (Round | Part)[];
export const QUIZ01_SECONDS = data.duration;

export const Center: React.FC<{
  gap?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ gap = 40, style, children }) => (
  <AbsoluteFill
    style={{ alignItems: "center", justifyContent: "center", gap, ...style }}
  >
    {children}
  </AbsoluteFill>
);

export const Pill: React.FC<{
  bg: string;
  color?: string;
  children: React.ReactNode;
}> = ({ bg, color = NAVY, children }) => (
  <div
    style={{
      background: bg,
      color,
      border: `7px solid ${NAVY}`,
      borderRadius: 50,
      padding: "8px 36px",
      fontFamily: display,
      fontSize: 42,
    }}
  >
    {children}
  </div>
);

const TopBar: React.FC<{ r: Round }> = ({ r }) => {
  const l = LEVELS[r.level - 1];
  return (
    <div
      style={{
        position: "absolute",
        top: 42,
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
      <div style={{ display: "flex", gap: 13 }}>
        {Array.from({ length: 10 }, (_, i) => {
          const k = (r.n - 1) % 10;
          return (
            <div
              key={i}
              style={{
                width: 36,
                height: 36,
                borderRadius: 20,
                border: `6px solid ${NAVY}`,
                background: i < k ? CREAM : i === k ? YELLOW : "#00000033",
                boxSizing: "border-box",
              }}
            />
          );
        })}
      </div>
      <div style={{ display: "flex", gap: 20 }}>
        <Pill bg={YELLOW}>{l.points}</Pill>
        <Pill bg={CREAM}>{r.n} / 40</Pill>
      </div>
    </div>
  );
};

/** Global time in seconds. Sequences reset the frame, so the start is added back */
export const useT = (start: number) => {
  const { fps } = useVideoConfig();
  return useCurrentFrame() / fps + Math.round(start * fps) / fps;
};

const RoundScene: React.FC<{ r: Round }> = ({ r }) => {
  const t = useT(r.start);
  const l = LEVELS[r.level - 1];
  const open = t >= r.reveal;
  const two = r.answers.length === 2;
  const wobble = Math.sin(t * 3) * 1.2;
  return (
    <AbsoluteFill>
      <Background t={t} main={l.main} dark={l.dark} />
      <TopBar r={r} />
      {!open ? (
        <>
          <div
            style={{
              position: "absolute",
              top: two ? 200 : 165,
              left: 0,
              right: 0,
              rotate: `${wobble}deg`,
            }}
          >
            <Tiles
              t={t}
              word={r.letters}
              size={two ? 330 : 310}
              at={r.start + 0.1}
              openAt={0}
            />
          </div>
          {two ? (
            <div
              style={{
                position: "absolute",
                top: 650,
                width: "100%",
                display: "flex",
                justifyContent: "center",
                scale: String(pop(t, r.start + 0.4)),
              }}
            >
              <Title size={92}>
                Name <span style={{ color: YELLOW }}>BOTH</span> countries!
              </Title>
            </div>
          ) : (
            <div
              style={{
                position: "absolute",
                top: 560,
                width: "100%",
                display: "flex",
                justifyContent: "center",
                scale: String(pop(t, r.clueAt - 0.05)),
              }}
            >
              <Card
                style={{
                  width: 1330,
                  minHeight: 250,
                  boxSizing: "border-box",
                  padding: "14px 50px 20px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Emoji size={92}>{r.emoji}</Emoji>
                <div
                  style={{
                    fontSize: r.clue.length > 52 ? 46 : 54,
                    lineHeight: 1.2,
                    textWrap: "balance",
                  }}
                >
                  {r.clue}
                </div>
              </Card>
            </div>
          )}
          <div
            style={{
              position: "absolute",
              top: 885,
              width: "100%",
              display: "flex",
              justifyContent: "center",
              scale: String(pop(t, r.start + 0.3)),
            }}
          >
            <Timer t={t} at={r.count} secs={r.secs} />
          </div>
        </>
      ) : two ? (
        <div
          style={{
            position: "absolute",
            top: 170,
            left: 60,
            right: 60,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          {r.answers.map((a, i) => {
            const letters = a.name.replace(" ", "").length;
            const size = Math.min(96, 860 / (letters * 1.1 + 0.4));
            return (
              <div
                key={a.code}
                style={{
                  width: 870,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 34,
                }}
              >
                <div style={{ height: 118 }}>
                  <Tiles
                    t={t}
                    word={a.name.toUpperCase()}
                    size={size}
                    at={i ? a.at : r.reveal - 1}
                    openAt={a.at}
                  />
                </div>
                <div
                  style={{
                    scale: String(pop(t, a.at + 0.1)),
                    rotate: `${wobble * (i ? -1 : 1)}deg`,
                  }}
                >
                  <FlagPic code={a.code} w={400} h={240} />
                </div>
                <div style={{ scale: String(pop(t, a.at + 0.22)) }}>
                  <MapPic
                    code={a.code}
                    w={530}
                    color={l.main}
                    t={t}
                    at={a.at}
                  />
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <>
          <div style={{ position: "absolute", top: 175, left: 0, right: 0 }}>
            <Tiles
              t={t}
              word={r.answers[0].name.toUpperCase()}
              size={Math.min(175, 1640 / (r.answers[0].name.length * 1.1))}
              at={r.reveal - 1}
              openAt={r.reveal}
            />
          </div>
          <div
            style={{
              position: "absolute",
              top: 425,
              left: 150,
              right: 150,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div
              style={{
                scale: String(pop(t, r.reveal + 0.08)),
                rotate: `${wobble}deg`,
              }}
            >
              <FlagPic code={r.answers[0].code} w={760} h={440} />
            </div>
            <div style={{ scale: String(pop(t, r.reveal + 0.2)) }}>
              <MapPic
                code={r.answers[0].code}
                w={680}
                color={l.main}
                t={t}
                at={r.reveal}
              />
            </div>
          </div>
        </>
      )}
      {open && r.fact ? (
        <div
          style={{
            position: "absolute",
            bottom: two ? 30 : 42,
            width: "100%",
            display: "flex",
            justifyContent: "center",
            scale: String(pop(t, r.factAt)),
          }}
        >
          <Card
            style={{ padding: "12px 52px", fontSize: two ? 42 : 50, zIndex: 2 }}
          >
            {r.fact}
          </Card>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const Intro: React.FC<{ s: Part; t: number }> = ({ s, t }) => {
  const at = s.marks.map((m) => s.start + m);
  if (t < at[1] - 0.1)
    return (
      <Center gap={60}>
        <Tiles t={t + 1} word="??" size={400} at={0} openAt={0} />
        <Title size={96} style={{ scale: String(pop(t, 1.15)) }}>
          That’s all you get.
        </Title>
      </Center>
    );
  if (t < at[2] - 0.1)
    return (
      <Center gap={50}>
        <Tiles
          t={t}
          word="COUNTRY"
          size={190}
          at={at[1] - 0.1}
          openAt={at[1]}
        />
        <Title size={104} style={{ scale: String(pop(t, at[1] + 0.2)) }}>
          Guess it by its first <span style={{ color: YELLOW }}>2 letters</span>
        </Title>
      </Center>
    );
  if (t < at[4] - 0.1)
    return (
      <Center gap={70}>
        <div style={{ display: "flex", gap: 60 }}>
          {[
            ["40", "rounds", 0],
            ["4", "levels", 0.95],
            ["50", "points", 1.75],
          ].map(([n, w, d]) => (
            <Card
              key={w}
              style={{
                width: 420,
                padding: "30px 0 40px",
                fontSize: 64,
                scale: String(pop(t, at[2] + Number(d))),
              }}
            >
              <div
                style={{ fontFamily: display, fontSize: 200, lineHeight: 1.1 }}
              >
                {n}
              </div>
              {w}
            </Card>
          ))}
        </div>
        <Title size={84} style={{ scale: String(pop(t, at[3])) }}>
          1 clue, then <span style={{ color: YELLOW }}>3 seconds</span>
        </Title>
      </Center>
    );
  if (t < at[5] - 0.1)
    return (
      <Center gap={56}>
        <Title
          size={150}
          color="#D9C6FF"
          style={{ scale: String(pop(t, at[4] - 0.1)) }}
        >
          LAST LEVEL
        </Title>
        <Card
          style={{
            padding: "24px 70px",
            fontSize: 80,
            scale: String(pop(t, at[4] + 1.4)),
          }}
        >
          No clues
        </Card>
        <Card
          style={{
            padding: "24px 70px",
            fontSize: 80,
            background: YELLOW,
            scale: String(pop(t, at[4] + 3.2)),
          }}
        >
          Every pair has 2 correct answers
        </Card>
      </Center>
    );
  return (
    <Center>
      <Title size={230} style={{ scale: String(pop(t, at[5] - 0.1)) }}>
        {t < at[5] + 0.75 ? "READY?" : "LET’S GO!"}
      </Title>
    </Center>
  );
};

const LevelCard: React.FC<{ s: Part; t: number }> = ({ s, t }) => {
  const l = LEVELS[s.level! - 1];
  const at = s.start + s.marks[0];
  return (
    <Center gap={30}>
      <Title size={110} style={{ scale: String(pop(t, s.start + 0.1)) }}>
        LEVEL {s.level}
      </Title>
      <Title
        size={s.level === 4 ? 220 : 270}
        color={YELLOW}
        style={{ scale: String(pop(t, at + 0.7)) }}
      >
        {l.name}
      </Title>
      <Card
        style={{
          padding: "18px 60px",
          fontSize: 60,
          scale: String(pop(t, at + 1.5)),
        }}
      >
        {s.level === 4
          ? "No clues. 5 seconds. Name both: 2 points per round"
          : "1 point each"}
      </Card>
    </Center>
  );
};

export const Message: React.FC<{ s: Part; t: number }> = ({ s, t }) => (
  <Center gap={24}>
    <Emoji
      size={230}
      style={{
        scale: String(pop(t, s.start + 0.1)),
        rotate: `${Math.sin(t * 6) * 7}deg`,
      }}
    >
      {s.emoji}
    </Emoji>
    <Title size={150} style={{ scale: String(pop(t, s.start + 0.2)) }}>
      {s.text}
    </Title>
    <Card
      style={{
        padding: "18px 60px",
        fontSize: 62,
        scale: String(pop(t, s.start + 1.4)),
      }}
    >
      {s.sub}
    </Card>
  </Center>
);

export const Subscribe: React.FC<{ s: Part; t: number }> = ({ s, t }) => {
  const press = s.start + 2.9;
  const done = t >= press + 0.1;
  return (
    <Center gap={56}>
      <Title size={150} style={{ scale: String(pop(t, s.start + 0.1)) }}>
        {s.text ?? "Halfway there!"}
      </Title>
      <div
        style={{
          width: 1100,
          height: 74,
          borderRadius: 40,
          border: `8px solid ${NAVY}`,
          background: "#ffffff55",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${(s.pct ?? 50) * ease(t, s.start + 0.3, s.start + 1.3)}%`,
            height: "100%",
            background: YELLOW,
          }}
        />
      </div>
      <div
        style={{
          background: done ? "#5C6785" : "#FF3B30",
          color: "#fff",
          border: `9px solid ${NAVY}`,
          borderRadius: 90,
          padding: "26px 90px",
          fontFamily: display,
          fontSize: 100,
          scale: String(
            pop(t, s.start + 1.5) *
              (1 - 0.12 * Math.max(0, 1 - Math.abs(t - press - 0.08) * 9)),
          ),
        }}
      >
        {done ? "SUBSCRIBED" : "SUBSCRIBE"}
      </div>
    </Center>
  );
};

const Scores: React.FC<{ s: Part; t: number }> = ({ s, t }) => {
  const rows = [
    ["0–19", "Good start. Try again!", "🌱"],
    ["20–34", "You know your map", "🗺️"],
    ["35–44", "Excellent!", "🏅"],
    ["45–50", "Geography genius!", "🏆"],
  ];
  return (
    <Center gap={30}>
      <Title size={120} style={{ scale: String(pop(t, s.start + 0.2)) }}>
        Count your points!
      </Title>
      {rows.map(([a, b, e], i) => {
        const at = s.start + s.marks[i + 1];
        const next = i < 3 ? s.start + s.marks[i + 2] : s.end + 1;
        return (
          <Card
            key={a}
            style={{
              width: 1350,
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
};

const Bonus: React.FC<{ s: Part; t: number }> = ({ s, t }) => {
  const at = s.marks.map((m) => s.start + m);
  return (
    <Center gap={34}>
      <Title size={110} color={YELLOW} style={{ scale: String(pop(t, at[0])) }}>
        BONUS QUESTION
      </Title>
      <Tiles t={t} word="IR" size={290} at={at[1]} openAt={0} />
      <Title size={96} style={{ scale: String(pop(t, at[2])) }}>
        3 countries. Which ones?
      </Title>
      <Card
        style={{
          padding: "20px 64px",
          fontSize: 60,
          scale: String(pop(t, at[3])),
        }}
      >
        Comment all 3 + your score + the country that got you
      </Card>
    </Center>
  );
};

/** Two empty frames for YouTube's own end screen videos */
export const End: React.FC<{ s: Part; t: number }> = ({ s, t }) => (
  <Center gap={60}>
    <Title size={130} style={{ scale: String(pop(t, s.start + 0.2)) }}>
      Thanks for playing!
    </Title>
    <div style={{ display: "flex", gap: 90 }}>
      {["Next quiz", "Try this one"].map((x, i) => (
        <div
          key={x}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 26,
            scale: String(pop(t, s.start + 1.6 + i * 0.2)),
          }}
        >
          <div
            style={{
              width: 740,
              height: 416,
              borderRadius: 34,
              border: `10px solid ${NAVY}`,
              background: "#ffffff30",
              boxSizing: "border-box",
            }}
          />
          <div style={{ fontFamily: body, fontSize: 60, color: CREAM }}>
            {x}
          </div>
        </div>
      ))}
    </div>
  </Center>
);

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

export const LetterQuiz: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      {scenes.map((s) => {
        const from = Math.round(s.start * fps);
        return (
          <Sequence
            key={s.start}
            name={"letters" in s ? `${s.n} ${s.letters}` : s.kind}
            from={from}
            durationInFrames={Math.round(s.end * fps) - from}
            premountFor={fps}
          >
            {"letters" in s ? <RoundScene r={s} /> : <PartScene s={s} />}
          </Sequence>
        );
      })}
      <Audio name="Voice" src={staticFile("quiz01/voice.mp3")} />
      <Audio name="Music and effects" src={staticFile("quiz01/effects.mp3")} />
    </AbsoluteFill>
  );
};
