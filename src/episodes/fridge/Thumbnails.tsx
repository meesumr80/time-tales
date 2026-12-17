import React from "react";
import { AbsoluteFill } from "remotion";
import { loadFont } from "@remotion/google-fonts/Anton";
import { T } from "../../timetales/kit";
import { Folk } from "../../timetales/Folk";

import { Barrel, Camp, Farmyard, FarmKitchen, IceBlock, OpenSea } from "./sets";

/*
 * TT10 YouTube thumbnails, drawn with the episode's own sets.
 * Style: huge yellow condensed caps with a black outline across the top,
 * bright saturated scene, big expressive characters, bottom-right clear
 * for YouTube's timestamp. Drawn at 1920×1080, output at 1280×720.
 */

const { fontFamily: ANTON } = loadFont("normal", { weights: ["400"], subsets: ["latin"] });
const YELLOW = "#FFE11A";

const Frame: React.FC<{ children: React.ReactNode; grade?: string }> = ({ children, grade = "saturate(1.35) brightness(1.12) contrast(1.06)" }) => (
  <AbsoluteFill style={{ background: T.ink, overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: "scale(0.6667)", transformOrigin: "0 0" }}>
      <div style={{ position: "absolute", inset: 0, filter: grade }}>{children}</div>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 60%, rgba(0,0,0,0) 65%, rgba(10,6,4,0.35) 100%)" }} />
    </div>
  </AbsoluteFill>
);

/** One line of huge outlined caps across the top. *word* stays white. */
const Headline: React.FC<{ t: string; size?: number; y?: number }> = ({ t, size = 210, y = 18 }) => (
  <div
    style={{
      position: "absolute",
      left: 0,
      right: 0,
      top: y,
      textAlign: "center",
      fontFamily: ANTON,
      fontSize: size,
      lineHeight: 1.05,
      letterSpacing: 2,
      color: YELLOW,
      WebkitTextStroke: `${Math.round(size * 0.12)}px #000`,
      paintOrder: "stroke fill",
      filter: "drop-shadow(0 10px 0 rgba(0,0,0,0.55))",
      whiteSpace: "nowrap",
    }}
  >
    {t.split(/(\*[^*]+\*)/).map((p, j) => (p.startsWith("*") ? <span key={j} style={{ color: "#FFFFFF" }}>{p.slice(1, -1)}</span> : <span key={j}>{p}</span>))}
  </div>
);

/** Shows a 1920×1080 scene inside one half of the frame, shifted by dx. */
const Half: React.FC<{ side: "left" | "right"; dx?: number; children: React.ReactNode }> = ({ side, dx = 0, children }) => (
  <div style={{ position: "absolute", top: 0, height: 1080, width: 954, left: side === "left" ? 0 : 966, overflow: "hidden" }}>
    <div style={{ position: "absolute", left: -483 + dx, top: 0, width: 1920, height: 1080 }}>{children}</div>
  </div>
);

/** A: a soldier hammering a chisel into a giant tin can. */
export const ThumbCan: React.FC = () => (
  <Frame>
    <Camp tool="chisel" expr="shock" from={[1060, 700, 1.45]} mood="warm" />
    <Headline t="NO OPENER?!" size={230} />
  </Frame>
);

/** B: a sailing ship full of ice under a blazing tropical sun. */
export const ThumbShip: React.FC = () => (
  <Frame>
    <OpenSea hot from={[960, 640, 1.3]}>
      <IceBlock x={700} y={690} s={0.75} glow />
      <IceBlock x={860} y={680} s={0.9} glow />
      <IceBlock x={1040} y={685} s={0.85} glow />
      <IceBlock x={1200} y={690} s={0.7} glow />
    </OpenSea>
    <Headline t="ICE TO *INDIA*?" size={220} />
  </Frame>
);

/** C: one pig vs. a whole winter of hams and salt barrels. */
export const ThumbPig: React.FC = () => (
  <Frame>
    <Half side="left" dx={-120}>
      <Farmyard family={false} leaves={false} from={[1100, 700, 1.35]} mood="warm">
        <Folk x={1490} y={1030} s={1.2} who="farmer" pose="point" expr="shock" flip />
      </Farmyard>
    </Half>
    <Half side="right" dx={0}>
      <FarmKitchen hams={6} barrels={false} from={[700, 500, 1.2]} mood="fire">
        <Barrel x={1100} y={1000} s={1} kind="salt" />
      </FarmKitchen>
    </Half>
    <div style={{ position: "absolute", left: 954, top: 0, width: 12, height: 1080, background: "#FFF" }} />
    <Headline t="ONE PIG. *ALL WINTER.*" size={190} />
  </Frame>
);
