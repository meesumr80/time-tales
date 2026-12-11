import React, { useId } from "react";
import { AbsoluteFill, Easing, interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/Fredoka";
import { Sfx } from "../components/sfx";
import { ease, pop } from "../lib/anim";
import type { Cue } from "../lib/timeline";

const fredoka = loadFont("normal", { weights: ["500", "600", "700"], subsets: ["latin"] });
export const FREDOKA = fredoka.fontFamily;

/** TimeTales brand palette (Channel Guide). */
export const T = { paper: "#F2E4C6", ink: "#2A1E14", red: "#C8553D", gold: "#E3A857", teal: "#2F6F6A", ice: "#BFE0F2", cream: "#FFF7E6" };
export const out = { stroke: T.ink, strokeWidth: 6, strokeLinejoin: "round", strokeLinecap: "round" } as const;

export const useUid = (p: string) => `${p}-${useId().replace(/:/g, "")}`;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* ---------------- stage + camera ---------------- */

/** Camera key: centre x, centre y, zoom (>= 1). */
export type Key = [number, number, number];
export type Mood = "day" | "warm" | "fire" | "dusk" | "cold" | "night" | "dark" | "sepia" | "none";
const MOODS: Record<Mood, [string, number, number]> = {
  // multiply tint, strength, vignette
  none: ["#FFFFFF", 0, 0.12],
  day: ["#FFE9C4", 0.35, 0.22],
  warm: ["#FFC98A", 0.5, 0.34],
  fire: ["#F0A060", 0.62, 0.5],
  dusk: ["#E79A86", 0.5, 0.4],
  cold: ["#A9C4EA", 0.65, 0.36],
  night: ["#5B74B8", 0.7, 0.5],
  dark: ["#3E4C86", 0.8, 0.6],
  sepia: ["#E2BE84", 0.5, 0.42],
};

export type Glow = [x: number, y: number, r: number, color: string, opacity: number];

/** One shot: an SVG world seen through a moving camera, tinted by a mood. */
export const Stage: React.FC<{ from?: Key; to?: Key; mood?: Mood; glow?: Glow[]; children: React.ReactNode }> = ({ from = [960, 540, 1], to, mood = "day", glow = [], children }) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const b = to ?? [from[0], from[1], from[2] * 1.06];
  const k = interpolate(f, [0, durationInFrames], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const z = from[2] + (b[2] - from[2]) * k;
  const w = 1920 / z;
  const h = 1080 / z;
  const cx = from[0] + (b[0] - from[0]) * k;
  const cy = from[1] + (b[1] - from[1]) * k;
  const x = Math.max(0, Math.min(1920 - w, cx - w / 2));
  const y = Math.max(0, Math.min(1080 - h, cy - h / 2));
  const id = useUid("glow");
  const [tint, amt, vig] = MOODS[mood];
  const flick = 0.92 + 0.08 * Math.sin(f / 4) * Math.sin(f / 9);
  return (
    <AbsoluteFill style={{ background: T.ink }}>
      <svg width={1920} height={1080} viewBox={`${x} ${y} ${w} ${h}`}>
        {children}
        {amt ? <rect x={0} y={0} width={1920} height={1080} fill={tint} opacity={amt} style={{ mixBlendMode: "multiply" }} /> : null}
        {glow.map(([gx, gy, r, color, o], i) => (
          <g key={i} style={{ mixBlendMode: "screen" }}>
            <radialGradient id={`${id}${i}`}>
              <stop offset="0" stopColor={color} stopOpacity={1} />
              <stop offset="0.5" stopColor={color} stopOpacity={0.35} />
              <stop offset="1" stopColor={color} stopOpacity={0} />
            </radialGradient>
            <circle cx={gx} cy={gy} r={r} fill={`url(#${id}${i})`} opacity={o * flick} />
          </g>
        ))}
      </svg>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 55%, rgba(12,8,16,${vig}) 100%)` }} />
    </AbsoluteFill>
  );
};

/* ---------------- effects ---------------- */

export const Snow: React.FC<{ n?: number; speed?: number; x?: number; y?: number; w?: number; h?: number; wind?: number; r?: number }> = ({ n = 90, speed = 3, x = 0, y = 0, w = 1920, h = 1080, wind = 2, r = 4 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const d = 0.5 + random(`d${i}`);
        const px = (((random(`x${i}`) * w + f * wind * d + Math.sin(f / 20 + i) * 10) % w) + w) % w;
        const py = (random(`y${i}`) * h + f * speed * d) % h;
        return <circle key={i} cx={x + px} cy={y + py} r={r * d} fill="#FFFFFF" opacity={0.85} />;
      })}
    </g>
  );
};

/** Cartoon wind swooshes travelling by `dx` per loop. */
export const Wind: React.FC<{ x: number; y: number; dx?: number; n?: number; color?: string; gap?: number }> = ({ x, y, dx = -500, n = 3, color = "#E8F5FF", gap = 80 }) => {
  const f = useCurrentFrame();
  const s = Math.sign(dx);
  return (
    <g fill="none" stroke={color} strokeWidth={8} strokeLinecap="round">
      {Array.from({ length: n }).map((_, i) => {
        const k = ((f + i * 19) % 48) / 48;
        const px = x + dx * k;
        const py = y + i * gap;
        return <path key={i} d={`M ${px} ${py} q ${s * 60} -24 ${s * 120} 0 t ${s * 110} 0 q ${s * 40} -6 ${s * 34} -34 q ${s * -16} -22 ${s * -34} -4`} opacity={Math.sin(k * Math.PI) * 0.85} />;
      })}
    </g>
  );
};

export const Smoke: React.FC<{ x: number; y: number; h?: number; n?: number; size?: number; color?: string; o?: number; drift?: number }> = ({ x, y, h = 500, n = 7, size = 30, color = "#8F8880", o = 0.5, drift = 40 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const k = ((f * 1.4 + (i * 120) / n) % 120) / 120;
        return <circle key={i} cx={x + Math.sin(k * 5 + i) * drift * k} cy={y - h * k} r={size * (0.6 + k * 1.4)} fill={color} opacity={o * Math.sin(k * Math.PI)} />;
      })}
    </g>
  );
};

/** Log fire; level 0 = grey ash, 0.3 = embers, 1 = roaring. Base centre at (x, y). */
export const Fire: React.FC<{ x: number; y: number; s?: number; level?: number; logs?: boolean }> = ({ x, y, s = 1, level = 1, logs = true }) => {
  const f = useCurrentFrame();
  const w = (a: number) => Math.sin(f / 4 + a) * 10;
  const H = 210 * Math.max(0, (level - 0.25) / 0.75);
  const fl = (cw: number, h: number, color: string, a: number) => (
    <path d={`M ${-cw} 0 C ${-cw * 1.2} ${-h * 0.4} ${-cw * 0.3 + w(a)} ${-h * 0.5} ${w(a + 1) * 1.4} ${-h} C ${cw * 0.5 + w(a + 2)} ${-h * 0.6} ${cw * 1.2} ${-h * 0.4} ${cw} 0 Z`} fill={color} />
  );
  const ash = level < 0.25;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={140} ry={26} fill="#4A4542" {...out} strokeWidth={4} />
      {logs ? (
        <g>
          <rect x={-115} y={-34} width={220} height={34} rx={17} fill={ash ? "#8C8782" : "#6B4426"} {...out} transform="rotate(-7)" />
          <rect x={-105} y={-30} width={215} height={34} rx={17} fill={ash ? "#A09A94" : "#80552F"} {...out} transform="rotate(8)" />
        </g>
      ) : null}
      {level > 0.1 ? <ellipse cx={0} cy={-8} rx={84} ry={16} fill="#FF6A2B" opacity={0.6 + 0.3 * Math.sin(f / 7)} /> : null}
      {H > 4 ? (
        <g transform="translate(0 -8)">
          {fl(78, H, "#E8622C", 0)}
          {fl(54, H * 0.75, "#FFA033", 2)}
          {fl(30, H * 0.48, "#FFE07A", 4)}
        </g>
      ) : null}
      {level > 0.2
        ? [0, 1, 2, 3, 4].map((i) => {
            const k = ((f * 1.6 + i * 22) % 100) / 100;
            return <circle key={i} cx={Math.sin(i * 9 + k * 6) * 60} cy={-40 - k * 260} r={4} fill="#FFC860" opacity={(1 - k) * level} />;
          })
        : null}
    </g>
  );
};

/** Stone block wall as a pattern fill. */
export const Stone: React.FC<{ x?: number; y?: number; w?: number; h?: number; color?: string; line?: string; scale?: number }> = ({ x = 0, y = 0, w = 1920, h = 1080, color = "#8D8A93", line = "#6C6973", scale = 1 }) => {
  const id = useUid("stone");
  return (
    <>
      <pattern id={id} width={320} height={200} patternUnits="userSpaceOnUse" patternTransform={`scale(${scale})`}>
        <rect width={320} height={200} fill={color} />
        <g fill="#FFFFFF" opacity={0.07}>
          <rect x={8} y={8} width={144} height={84} rx={8} />
          <rect x={248} y={108} width={60} height={84} rx={8} />
        </g>
        <g fill="#000" opacity={0.07}>
          <rect x={168} y={8} width={144} height={84} rx={8} />
        </g>
        <path d="M0 0H320M0 100H320M0 0V100M160 0V100M80 100V200M240 100V200" stroke={line} strokeWidth={6} fill="none" />
        <path d="M30 30l26 10M200 60l30 -8M120 150l24 10M270 140l20 14" stroke={line} strokeWidth={3} opacity={0.6} />
      </pattern>
      <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} />
    </>
  );
};

export const Floor: React.FC<{ y?: number; color?: string; rushes?: boolean; line?: string }> = ({ y = 820, color = "#6E6870", rushes, line = "#55505A" }) => (
  <g>
    <rect x={0} y={y} width={1920} height={1080 - y} fill={color} />
    <path d={`M0 ${y}H1920`} stroke={T.ink} strokeWidth={6} />
    {[0.25, 0.58].map((k) => (
      <path key={k} d={`M0 ${y + (1080 - y) * k}H1920`} stroke={line} strokeWidth={5} />
    ))}
    {Array.from({ length: 9 }).map((_, i) => (
      <path key={i} d={`M ${960 + (i - 4) * 250} ${y} L ${960 + (i - 4) * 380} 1080`} stroke={line} strokeWidth={5} />
    ))}
    {rushes
      ? Array.from({ length: 110 }).map((_, i) => {
          const a = (random(`ra${i}`) - 0.5) * 1.2;
          const rx = random(`rx${i}`) * 1920;
          const ry = y + 16 + random(`ry${i}`) * (1060 - y);
          return <line key={i} x1={rx} y1={ry} x2={rx + Math.cos(a) * 60} y2={ry + Math.sin(a) * 30} stroke={i % 3 ? "#D2B26A" : "#A98C4E"} strokeWidth={6} strokeLinecap="round" />;
        })
      : null}
  </g>
);

/* ---------------- text ---------------- */

const font = (size: number, color: string = T.ink, weight = 700): React.CSSProperties => ({ fontFamily: FREDOKA, fontSize: size, fontWeight: weight, color, lineHeight: 1.1 });

/** Parchment label, top-left by default. */
export const Tag: React.FC<{ t: string; sub?: string; x?: number; y?: number; delay?: number; right?: boolean; size?: number; color?: string }> = ({ t, sub, x = 90, y = 80, delay = 4, right, size = 60, color = T.paper }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = pop(f, fps, delay, 13);
  return (
    <>
      <Sfx name="pop" at={delay} volume={0.25} />
      <div style={{ position: "absolute", [right ? "right" : "left"]: x, top: y, scale: String(p), rotate: right ? "1.2deg" : "-1.2deg", transformOrigin: right ? "right top" : "left top", background: color, border: `6px solid ${T.ink}`, borderRadius: 22, padding: "14px 34px 18px", boxShadow: `8px 8px 0 rgba(42,30,20,0.55)`, maxWidth: 1100 }}>
        <div style={font(size, color === T.paper ? T.ink : T.cream)}>{t}</div>
        {sub ? <div style={font(size * 0.56, color === T.paper ? T.red : T.paper, 600)}>{sub}</div> : null}
      </div>
    </>
  );
};

const stroke = (n: number) => ({ WebkitTextStroke: `${n}px ${T.ink}`, paintOrder: "stroke fill" }) as React.CSSProperties;

/** Huge centred words with ink outline. *starred* words go gold. */
export const Big: React.FC<{ t: string; y?: number; size?: number; delay?: number; dim?: number; color?: string; sfx?: boolean }> = ({ t, y = 440, size = 130, delay = 2, dim = 0.45, color = T.cream, sfx = true }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = pop(f, fps, delay, 14);
  return (
    <AbsoluteFill>
      {sfx ? <Sfx name="thud" at={delay} volume={0.3} /> : null}
      <AbsoluteFill style={{ background: `rgba(20,12,16,${dim * ease(f, 0, 10)})` }} />
      <div style={{ position: "absolute", left: 120, right: 120, top: y, translate: "0 -50%", textAlign: "center", scale: String(0.6 + 0.4 * p), opacity: Math.min(1, p * 1.5), whiteSpace: "pre-line", ...font(size, color), ...stroke(size * 0.14) }}>
        {t.split(/(\*[^*]+\*)/).map((s, i) => (s.startsWith("*") ? <span key={i} style={{ color: T.gold }}>{s.slice(1, -1)}</span> : <span key={i}>{s}</span>))}
      </div>
    </AbsoluteFill>
  );
};

export const Stamp: React.FC<{ t: string; at?: number; x?: number; y?: number; size?: number; color?: string }> = ({ t, at = 8, x = 960, y = 460, size = 150, color = T.red }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = pop(f, fps, at, 13);
  return (
    <>
      <Sfx name="stamp" at={at} volume={0.6} />
      <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", rotate: "-9deg", scale: String(f < at ? 0 : 2 - Math.min(1, p)), opacity: Math.min(1, p * 2), border: `14px solid ${color}`, borderRadius: 26, padding: "4px 50px 12px", background: "rgba(255,247,230,0.92)", whiteSpace: "nowrap", ...font(size, color) }}>{t}</div>
    </>
  );
};

/** Count-up number. */
export const Count: React.FC<{ to: number; suffix?: string; label?: string; x?: number; y?: number; size?: number; delay?: number; dur?: number }> = ({ to, suffix = "", label, x = 960, y = 420, size = 240, delay = 6, dur = 36 }) => {
  const f = useCurrentFrame();
  const v = Math.round(to * ease(f, delay, dur));
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", textAlign: "center", opacity: ease(f, delay, 6), whiteSpace: "nowrap" }}>
      <Sfx name="counter" at={delay} volume={0.25} duration={dur} />
      <div style={{ ...font(size, T.gold), ...stroke(size * 0.12), lineHeight: 1 }}>
        {v}
        {suffix}
      </div>
      {label ? <div style={{ ...font(58, T.cream), ...stroke(10) }}>{label}</div> : null}
    </div>
  );
};

/** Label + arrow, in screen space. */
export const Point: React.FC<{ t: string; x: number; y: number; tx: number; ty: number; delay?: number }> = ({ t, x, y, tx, ty, delay = 8 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = pop(f, fps, delay, 13);
  const k = ease(f, delay + 4, 12);
  const a = Math.atan2(ty - y, tx - x);
  const ex = x + (tx - x) * k;
  const ey = y + (ty - y) * k;
  const tip = (d: number) => `${ex - Math.cos(a + d) * 34} ${ey - Math.sin(a + d) * 34}`;
  return (
    <>
      <Sfx name="pop" at={delay} volume={0.25} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }} opacity={k}>
        {[T.ink, T.gold].map((c, i) => (
          <path key={c} d={`M ${x} ${y} L ${ex} ${ey} M ${tip(0.5)} L ${ex} ${ey} L ${tip(-0.5)}`} stroke={c} strokeWidth={i ? 9 : 19} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        ))}
      </svg>
      <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", scale: String(p), background: T.paper, border: `6px solid ${T.ink}`, borderRadius: 18, padding: "8px 26px 12px", whiteSpace: "nowrap", ...font(46) }}>{t}</div>
    </>
  );
};

export const Source: React.FC<{ t: string }> = ({ t }) => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", right: 50, top: 40, background: "rgba(42,30,20,0.75)", borderRadius: 12, padding: "8px 18px", opacity: ease(f, 8, 12), ...font(28, T.paper, 500) }}>Source: {t}</div>;
};

export const Captions: React.FC<{ cues: Cue[] }> = ({ cues }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ms = (f / fps) * 1000;
  let i = -1;
  cues.forEach((c, n) => {
    if (c.startMs <= ms) i = n;
  });
  const cue = cues[i];
  if (!cue || ms > cue.endMs + 200) return null;
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 52 }}>
      <div style={{ maxWidth: 1560, padding: "10px 32px 14px", borderRadius: 18, background: "rgba(42,30,20,0.82)", textAlign: "center", ...font(46, T.cream, 600) }}>{cue.text}</div>
    </AbsoluteFill>
  );
};
