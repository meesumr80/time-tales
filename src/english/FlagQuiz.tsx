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
import {
  Background,
  Card,
  Emoji,
  FlagPic,
  Locator,
  MapPic,
  Timer,
  Title,
} from "./parts";
import data from "./quiz04.json";
import mapData from "./quiz04-maps.json";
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
  reveal: number;
  secs: number;
  level: number;
  n: number;
  k: number;
  code: string;
  name: string;
  fact: string;
  like: string[][];
};
const scenes = data.scenes as (Round | Part)[];
export const QUIZ04_SECONDS = data.duration;
const MAPS = mapData as unknown as Record<string, Locator>;
const NAMES = ["EASY", "MEDIUM", "LOOKALIKES", "IMPOSSIBLE"];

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
      <div style={{ display: "flex", gap: 11 }}>
        {Array.from({ length: 15 }, (_, i) => (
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
      <Pill bg={CREAM}>{r.n} / 60</Pill>
    </div>
  );
};

/** The flags people mix it up with, or the place on the map */
const Side: React.FC<{ r: Round; t: number }> = ({ r, t }) => {
  if (!r.like.length)
    return (
      <div style={{ scale: String(pop(t, r.reveal + 0.35)) }}>
        <MapPic
          code={r.code}
          from={MAPS}
          w={740}
          color={LEVELS[r.level - 1].main}
          t={t}
          at={r.reveal}
        />
      </div>
    );
  const two = r.like.length > 1;
  return (
    <Card
      style={{
        width: 700,
        height: 560,
        boxSizing: "border-box",
        padding: "22px 30px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        fontSize: 50,
        scale: String(pop(t, r.reveal + 0.35)),
      }}
    >
      <div style={{ color: LEVELS[2].main }}>Don’t mix it up with</div>
      {r.like.map(([code, name]) => (
        <div
          key={code}
          style={{
            display: "flex",
            flexDirection: two ? "row" : "column",
            alignItems: "center",
            gap: two ? 36 : 22,
            fontSize: two ? 52 : 64,
            lineHeight: 1.1,
          }}
        >
          <FlagPic
            code={code}
            folder="quiz04"
            w={two ? 300 : 540}
            h={two ? 180 : 310}
          />
          <div style={{ width: two ? 280 : undefined }}>{name}</div>
        </div>
      ))}
    </Card>
  );
};

const RoundScene: React.FC<{ r: Round }> = ({ r }) => {
  const t = useT(r.start);
  const l = LEVELS[r.level - 1];
  const open = t >= r.reveal;
  // The flag starts big in the middle and moves to the left for the answer
  const z = ease(t, r.reveal, r.reveal + 0.45);
  const w = 1160 - 220 * z;
  return (
    <AbsoluteFill>
      <Background t={t} main={l.main} dark={l.dark} />
      <TopBar r={r} />
      <div
        style={{
          position: "absolute",
          top: 148,
          left: 380 - 300 * z,
          scale: String(pop(t, r.start + 0.05)),
          rotate: `${Math.sin(t * 2.4) * 0.8}deg`,
        }}
      >
        <FlagPic code={r.code} folder="quiz04" w={w} h={600} />
      </div>
      {open ? (
        <div
          style={{
            position: "absolute",
            top: 148,
            left: 1080,
            width: 780,
            height: 600,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Side r={r} t={t} />
        </div>
      ) : null}
      <div style={{ position: "absolute", top: 804, left: 0, right: 0 }}>
        <HintTiles
          t={t}
          word={r.name.toUpperCase()}
          at={r.start + 0.15}
          hintAt={r.reveal - 1}
          openAt={r.reveal}
        />
      </div>
      <div
        style={{
          position: "absolute",
          top: 970,
          height: 100,
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {!open ? (
          <div style={{ scale: String(0.76 * pop(t, r.start + 0.15)) }}>
            <Timer t={t} at={r.count} secs={r.secs} />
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
      <Center gap={54}>
        <div style={{ display: "flex", gap: 50 }}>
          {["br", "jp", "za", "bt"].map((c, i) => (
            <div key={c} style={{ scale: String(pop(t + 1, i * 0.1)) }}>
              <FlagPic code={c} folder="quiz04" w={380} h={260} />
            </div>
          ))}
        </div>
        <Title size={230} color={YELLOW}>
          60 FLAGS
        </Title>
        <Title size={88} style={{ scale: String(pop(t, at[0] + 2.5)) }}>
          Number 60 beats almost everyone
        </Title>
      </Center>
    );
  if (t < at[2] - 0.1)
    return (
      <Center gap={50}>
        <Title size={130} style={{ scale: String(pop(t, at[1] - 0.1)) }}>
          Level 3 is a <span style={{ color: YELLOW }}>trap</span>
        </Title>
        <div style={{ display: "flex", gap: 110 }}>
          {[
            ["no", 1.3],
            ["is", 1.6],
          ].map(([c, d]) => (
            <div key={c} style={{ scale: String(pop(t, at[1] + Number(d))) }}>
              <FlagPic code={String(c)} folder="quiz04" w={600} h={430} />
            </div>
          ))}
        </div>
        <Card
          style={{
            padding: "18px 60px",
            fontSize: 66,
            scale: String(pop(t, at[1] + 2.6)),
          }}
        >
          Those flags look almost the same
        </Card>
      </Center>
    );
  if (t < at[3] - 0.1)
    return (
      <Center gap={54}>
        <div style={{ scale: String(pop(t, at[2])) }}>
          <FlagPic code="ca" folder="quiz04" w={700} h={350} />
        </div>
        <HintTiles
          t={t}
          word="CANADA"
          at={at[2] + 0.9}
          hintAt={at[2] + 2}
          openAt={at[2] + 3}
        />
        <Card
          style={{
            padding: "18px 60px",
            fontSize: 62,
            scale: String(pop(t, at[2] + 2)),
          }}
        >
          Stuck? The first letter appears at the end
        </Card>
        <Title size={96} style={{ scale: String(pop(t, at[2] + 4.2)) }}>
          <span style={{ color: YELLOW }}>1 point</span> each
        </Title>
      </Center>
    );
  return (
    <Center>
      <Title size={230} style={{ scale: String(pop(t, at[3] - 0.1)) }}>
        {t < at[3] + 0.75 ? "READY?" : "LET’S GO!"}
      </Title>
    </Center>
  );
};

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
        style={{ scale: String(pop(t, at + 0.8)) }}
      >
        {name}
      </Title>
      <Card
        style={{
          padding: "18px 60px",
          fontSize: 64,
          scale: String(pop(t, at + (s.level === 2 ? 1 : 1.8))),
        }}
      >
        {
          [
            "15 flags, 3 seconds",
            "15 flags, 3 seconds",
            "Look very closely: 4 seconds",
            "You get 5 seconds",
          ][s.level! - 1]
        }
      </Card>
    </Center>
  );
};

const ROWS = [
  ["0–24", "Good start. Try again!", "🌱"],
  ["25–39", "Better than most people", "👍"],
  ["40–54", "Excellent!", "🏅"],
  ["55–60", "You’re a flag genius!", "🏆"],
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
    <Center gap={40}>
      <Title size={110} color={YELLOW} style={{ scale: String(pop(t, a)) }}>
        BONUS QUESTION
      </Title>
      <div style={{ display: "flex", gap: 70 }}>
        {["Front", "Back"].map((x, i) => (
          <Card
            key={x}
            style={{
              width: 420,
              padding: "14px 0 20px",
              fontSize: 60,
              scale: String(pop(t, a + 4.6 + i * 1.1)),
            }}
          >
            <div
              style={{ fontFamily: display, fontSize: 150, lineHeight: 1.1 }}
            >
              ?
            </div>
            {x}
          </Card>
        ))}
      </div>
      <Title size={88} style={{ scale: String(pop(t, a + 2.3)) }}>
        Which flag has a different picture
        <br />
        on the front and back?
      </Title>
      <Card
        style={{
          padding: "16px 54px",
          fontSize: 58,
          background: YELLOW,
          scale: String(pop(t, a + 6.8)),
        }}
      >
        Hint: it’s in South America
      </Card>
      <Card
        style={{
          padding: "16px 54px",
          fontSize: 54,
          scale: String(pop(t, b + 1.3)),
        }}
      >
        Comment the country + your score + the flag that got you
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

export const FlagQuiz: React.FC = () => {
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
      <Audio name="Voice" src={staticFile("quiz04/voice.mp3")} />
      <Audio name="Music and effects" src={staticFile("quiz04/effects.mp3")} />
    </AbsoluteFill>
  );
};
