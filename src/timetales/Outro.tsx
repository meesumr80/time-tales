import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { Sfx } from "../components/sfx";
import { ease } from "../lib/anim";
import { Txt } from "../episodes/castles/sets";
import { T } from "./kit";

const FPS = 30;
/** End-screen length. YouTube end-screen elements need the last 5–20 seconds. */
export const OUTRO_SEC = 20;
export const OUTRO_FRAMES = OUTRO_SEC * FPS;
const SCENE_SEC = 4;

/**
 * 20-second end screen. The left box is where the YouTube "video" element goes,
 * the ring on the right is where the "subscribe" element goes.
 * Behind them, blurred scenes from the episode change every 4 seconds.
 */
export const Outro: React.FC<{ next: [string, string]; scenes: React.ReactNode[] }> = ({ next, scenes }) => {
  const f = useCurrentFrame();
  const a = ease(f, 0, 20);
  const b = ease(f, 10, 24);
  const c = ease(f, 22, 24);
  const pulse = 1 + Math.sin(f / 14) * 0.02;
  const n = Math.ceil(OUTRO_SEC / SCENE_SEC);
  return (
    <AbsoluteFill style={{ background: T.ink }}>
      {Array.from({ length: n }, (_, i) => (
        <Sequence key={i} from={i * SCENE_SEC * FPS} durationInFrames={SCENE_SEC * FPS}>
          <AbsoluteFill style={{ filter: "blur(16px) brightness(0.42) saturate(0.85)", transform: "scale(1.08)" }}>
            {scenes[i % scenes.length]}
          </AbsoluteFill>
        </Sequence>
      ))}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(42,30,20,0.1) 0%, rgba(42,30,20,0.65) 100%)" }} />
      <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        <g opacity={a} transform={`translate(0 ${(1 - a) * -30})`}>
          <Txt x={960} y={120} size={54} fill={T.gold}>Next time</Txt>
          <Txt x={960} y={205} size={78} fill={T.cream}>{next[0]}</Txt>
          <Txt x={960} y={292} size={78} fill={T.cream}>{next[1]}</Txt>
        </g>
        {/* video element slot */}
        <g opacity={b} transform={`translate(${(1 - b) * -60} 0)`}>
          <rect x={170} y={370} width={880} height={495} rx={26} fill="rgba(0,0,0,0.38)" stroke={T.gold} strokeWidth={8} />
          <path d="M 570 560 l 110 57 l -110 57 z" fill={T.gold} opacity={0.85} />
          <Txt x={610} y={935} size={52} fill={T.cream}>Watch this next</Txt>
        </g>
        {/* subscribe element slot */}
        <g opacity={c} transform={`translate(1450 617) scale(${pulse})`}>
          <circle r={200} fill="rgba(0,0,0,0.38)" stroke={T.gold} strokeWidth={8} />
          <circle r={176} fill="none" stroke={T.cream} strokeWidth={3} strokeDasharray="10 14" opacity={0.6} />
        </g>
        <g opacity={c}>
          <Txt x={1450} y={895} size={52} fill={T.cream}>Subscribe</Txt>
          <Txt x={1450} y={950} size={34} fill={T.gold}>a new "before" every week</Txt>
        </g>
        <g opacity={ease(f, 40, 30) * 0.9}>
          <Txt x={960} y={1040} size={34} fill={T.paper}>One everyday thing. How people managed before it existed.</Txt>
        </g>
      </svg>
      <Sfx name="drone" volume={0.08} loop />
    </AbsoluteFill>
  );
};
