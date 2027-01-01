import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import maps from "./maps.json";
import { CREAM, NAVY, YELLOW, body, display, emojiFont, pop } from "./theme";

export type Locator = { land: string; shape: string; ring: number[] | null };
const MAPS = maps as unknown as Record<string, Locator>;

/** Moving stripes and dots in the level colour */
export const Background: React.FC<{
  t: number;
  main: string;
  dark: string;
}> = ({ t, main, dark }) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(circle at 50% 40%, ${main}, ${dark})`,
    }}
  >
    <div
      style={{
        position: "absolute",
        inset: -300,
        backgroundImage: "radial-gradient(#ffffff1c 9px, transparent 10px)",
        backgroundSize: "90px 90px",
        translate: `${(t * 16) % 90}px ${(t * 10) % 90}px`,
      }}
    />
  </AbsoluteFill>
);

export const Title: React.FC<{
  size: number;
  color?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ size, color = CREAM, style, children }) => (
  <div
    style={{
      fontFamily: display,
      fontSize: size,
      lineHeight: 1.1,
      color,
      textAlign: "center",
      WebkitTextStroke: `${size * 0.14}px ${NAVY}`,
      paintOrder: "stroke fill",
      filter: `drop-shadow(0 ${size * 0.06}px 0 ${NAVY}88)`,
      ...style,
    }}
  >
    {children}
  </div>
);

export const Emoji: React.FC<{
  size: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ size, style, children }) => (
  <div
    style={{
      fontFamily: emojiFont,
      fontSize: size,
      lineHeight: 1.25,
      whiteSpace: "pre",
      ...style,
    }}
  >
    {children}
  </div>
);

export const Card: React.FC<{
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ style, children }) => (
  <div
    style={{
      background: CREAM,
      border: `8px solid ${NAVY}`,
      borderRadius: 36,
      boxShadow: `0 12px 0 ${NAVY}`,
      color: NAVY,
      fontFamily: body,
      fontWeight: 600,
      textAlign: "center",
      ...style,
    }}
  >
    {children}
  </div>
);

/** Letter tiles. The first two are yellow, the rest appear from `openAt` */
export const Tiles: React.FC<{
  t: number;
  word: string;
  size: number;
  at: number;
  openAt: number;
}> = ({ t, word, size, at, openAt }) => (
  <div style={{ display: "flex", justifyContent: "center", gap: size * 0.09 }}>
    {word.split("").map((c, i) => {
      if (c === " ") return <div key={i} style={{ width: size * 0.3 }} />;
      const s =
        i < 2 ? pop(t, at + i * 0.15) : pop(t, openAt + (i - 2) * 0.035, 0.28);
      return (
        <div
          key={i}
          style={{
            width: size,
            height: size * 1.14,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: i < 2 ? YELLOW : CREAM,
            border: `${Math.max(5, size * 0.035)}px solid ${NAVY}`,
            borderRadius: size * 0.18,
            boxShadow: `0 ${size * 0.06}px 0 ${NAVY}`,
            color: NAVY,
            fontFamily: display,
            fontSize: size * 0.74,
            scale: String(s),
          }}
        >
          {c}
        </div>
      );
    })}
  </div>
);

export const FlagPic: React.FC<{
  code: string;
  w: number;
  h: number;
  folder?: string;
}> = ({ code, w, h, folder = "quiz01" }) => (
  <div
    style={{
      width: w,
      height: h,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <Img
      src={staticFile(`${folder}/flags/${code}.svg`)}
      style={{
        maxWidth: "100%",
        maxHeight: "100%",
        // SVGs without a fixed size fill the box in their own proportions
        width: "100%",
        height: "100%",
        objectFit: "contain",
        filter: [
          `drop-shadow(5px 0 0 ${NAVY})`,
          `drop-shadow(-5px 0 0 ${NAVY})`,
          `drop-shadow(0 5px 0 ${NAVY})`,
          `drop-shadow(0 -5px 0 ${NAVY})`,
        ].join(" "),
      }}
    />
  </div>
);

/** Where the country is. Neighbours have no borders, so no disputed lines are shown */
export const MapPic: React.FC<{
  code: string;
  w: number;
  color: string;
  t: number;
  at: number;
  from?: Record<string, Locator>;
}> = ({ code, w, color, t, at, from = MAPS }) => {
  const m = from[code];
  const p = (t - at) % 1.2;
  return (
    <div
      style={{
        width: w,
        height: w * 0.7,
        borderRadius: 30,
        border: `8px solid ${NAVY}`,
        boxShadow: `0 10px 0 ${NAVY}`,
        overflow: "hidden",
        background: "#9BD4F5",
        boxSizing: "border-box",
      }}
    >
      <svg viewBox="0 0 800 560" width="100%" height="100%">
        <path
          d={m.land}
          fill="#F3E8CB"
          stroke="#F3E8CB"
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <path
          d={m.shape}
          fill={color}
          stroke={NAVY}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        {m.ring ? (
          <>
            <circle
              cx={m.ring[0]}
              cy={m.ring[1]}
              r={m.ring[2]}
              fill="none"
              stroke={color}
              strokeWidth={10}
            />
            <circle
              cx={m.ring[0]}
              cy={m.ring[1]}
              r={m.ring[2] + Math.max(0, p) * 45}
              fill="none"
              stroke={color}
              strokeWidth={6}
              opacity={Math.max(0, 1 - p / 1.2)}
            />
          </>
        ) : null}
      </svg>
    </div>
  );
};

/** Bar plus number, counting down from `at` */
export const Timer: React.FC<{ t: number; at: number; secs: number }> = ({
  t,
  at,
  secs,
}) => {
  const left = Math.min(secs, Math.max(0, at + secs - t));
  const n = Math.max(1, Math.ceil(left));
  const beat = t >= at ? 1 + 0.22 * Math.max(0, 1 - (n - left) * 4) : 1;
  const hot = left <= secs * 0.4;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
      <div
        style={{
          width: 1050,
          height: 50,
          borderRadius: 30,
          border: `8px solid ${NAVY}`,
          background: "#ffffff66",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${(left / secs) * 100}%`,
            height: "100%",
            background: hot ? "#FF5A4F" : YELLOW,
          }}
        />
      </div>
      <div
        style={{
          width: 124,
          height: 124,
          borderRadius: 70,
          background: hot ? "#FF5A4F" : YELLOW,
          border: `8px solid ${NAVY}`,
          color: NAVY,
          fontFamily: display,
          fontSize: 74,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          scale: String(beat),
        }}
      >
        {n}
      </div>
    </div>
  );
};
