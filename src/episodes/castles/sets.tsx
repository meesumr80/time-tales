import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ease, lin } from "../../lib/anim";
import { Fire, Floor, FREDOKA, Glow, Key, Mood, out, Smoke, Snow, Stage, Stone, T, useUid, Wind } from "../../timetales/kit";
import { Expr, Folk, Head, Sleeper, Who } from "../../timetales/Folk";

/* Castle sets for TimeTales 03. All drawn in 1920 x 1080 space. */

export type View = { from?: Key; to?: Key; mood?: Mood };
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const Txt: React.FC<{ x: number; y: number; size?: number; fill?: string; anchor?: "start" | "middle" | "end"; children: React.ReactNode; o?: number }> = ({ x, y, size = 40, fill = T.ink, anchor = "middle", children, o = 1 }) => (
  <text x={x} y={y} fontFamily={FREDOKA} fontWeight={700} fontSize={size} fill={fill} textAnchor={anchor} opacity={o}>
    {children}
  </text>
);

/* ------------------------- props ------------------------- */

export type WinKind = "open" | "shutter" | "linen" | "lattice" | "glass" | "parchment" | "panel";

/** Arched castle window. (x, y) = top-left of the opening. */
export const Win: React.FC<{ x: number; y: number; w: number; h: number; kind?: WinKind; day?: boolean; open?: number; snow?: boolean }> = ({ x, y, w, h, kind = "open", day, open = 0, snow = true }) => {
  const f = useCurrentFrame();
  const id = useUid("win");
  const arch = (p: number) => `M ${x - p} ${y + h + p} V ${y + w / 2} A ${w / 2 + p} ${w / 2 + p} 0 0 1 ${x + w + p} ${y + w / 2} V ${y + h + p} Z`;
  const rattle = Math.sin(f * 1.1) * 3;
  const shW = (w / 2) * (1 - open);
  return (
    <g>
      <path d={arch(w * 0.13)} fill="#B4AFB5" {...out} />
      <clipPath id={id}>
        <path d={arch(0)} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={x} y={y} width={w} height={h} fill={day ? "#A9CBE0" : "#22345F"} />
        {day ? null : <circle cx={x + w * 0.7} cy={y + h * 0.28} r={w * 0.13} fill="#F3EFD8" />}
        <path d={`M ${x} ${y + h * 0.78} q ${w * 0.25} ${-h * 0.2} ${w * 0.5} ${-h * 0.05} t ${w * 0.5} ${-h * 0.03} V ${y + h} H ${x} Z`} fill={day ? "#E4EEF5" : "#5B6FA0"} />
        {snow ? <Snow n={Math.round(w / 8)} x={x} y={y} w={w} h={h} speed={4} wind={-3} r={w / 70} /> : null}
        {kind === "linen" || kind === "parchment" ? (
          <g>
            <rect x={x} y={y} width={w} height={h} fill={kind === "linen" ? "#D9CFA6" : "#D6B27A"} opacity={0.93} />
            {Array.from({ length: 9 }).map((_, i) => (
              <path key={i} d={`M ${x} ${y + (i * h) / 8} h ${w} M ${x + (i * w) / 8} ${y} v ${h}`} stroke="#A99C6C" strokeWidth={3} opacity={kind === "linen" ? 0.45 : 0.12} />
            ))}
            <path d={`M ${x + w * 0.2} ${y} q ${w * 0.1 + rattle * 2} ${h * 0.5} 0 ${h} M ${x + w * 0.75} ${y} q ${-w * 0.08 + rattle * 2} ${h * 0.5} 0 ${h}`} stroke="#9C8C58" strokeWidth={6} fill="none" opacity={0.5} />
            <ellipse cx={x + w * 0.6} cy={y + h * 0.62} rx={w * 0.16} ry={h * 0.08} fill="#BBA868" opacity={0.5} />
          </g>
        ) : null}
        {kind === "lattice"
          ? Array.from({ length: 16 }).map((_, i) => (
              <path key={i} d={`M ${x - h + (i * (w + h)) / 8} ${y + h} l ${h} ${-h} M ${x - h + (i * (w + h)) / 8} ${y} l ${h} ${h}`} stroke={i % 2 ? "#8A6238" : "#A67A48"} strokeWidth={w * 0.045} />
            ))
          : null}
        {kind === "glass" ? (
          <g>
            <rect x={x} y={y} width={w} height={h} fill="#BFE6E8" opacity={0.35} />
            {Array.from({ length: 14 }).map((_, i) => (
              <path key={i} d={`M ${x - h + (i * (w + h)) / 7} ${y + h} l ${h} ${-h} M ${x - h + (i * (w + h)) / 7} ${y} l ${h} ${h}`} stroke="#3E474D" strokeWidth={w * 0.014} />
            ))}
            <path d={`M ${x + w / 2} ${y} v ${h}`} stroke="#3E474D" strokeWidth={w * 0.045} />
            <path d={`M ${x + ((f * 9) % (w * 3)) - w} ${y + h} l ${h * 0.5} ${-h} h ${w * 0.16} l ${-h * 0.5} ${h} Z`} fill="#FFF" opacity={0.5} />
          </g>
        ) : null}
        {kind === "panel" ? (
          <g>
            <rect x={x} y={y} width={w} height={h} fill="#8A5F38" />
            {[0.25, 0.5, 0.75].map((k) => (
              <path key={k} d={`M ${x + w * k} ${y} v ${h}`} stroke={T.ink} strokeWidth={5} />
            ))}
          </g>
        ) : null}
        {kind === "shutter"
          ? [0, 1].map((k) => (
              <g key={k} transform={`translate(${k ? x + w - shW + rattle : x - rattle * 0.4} 0)`}>
                <rect x={0} y={y - 10} width={shW} height={h + 20} fill="#8A5F38" {...out} />
                {[0.33, 0.66].map((c) => (
                  <path key={c} d={`M ${shW * c} ${y} v ${h}`} stroke="#5E3E22" strokeWidth={4} />
                ))}
                {[0.36, 0.78].map((c) => (
                  <rect key={c} x={4} y={y + h * c} width={Math.max(0, shW - 8)} height={h * 0.05} fill="#4A4E58" />
                ))}
              </g>
            ))
          : null}
      </g>
      <path d={arch(0)} fill="none" {...out} />
      <rect x={x - w * 0.2} y={y + h} width={w * 1.4} height={h * 0.07} rx={6} fill="#C6C1C6" {...out} />
      {snow && !day ? <path d={`M ${x - w * 0.15} ${y + h} q ${w * 0.3} ${-h * 0.07} ${w * 0.65} ${-h * 0.02} t ${w * 0.65} ${h * 0.02} Z`} fill="#F4FAFF" /> : null}
    </g>
  );
};

/** Bed seen from the front: heads in a row above a blanket. */
export const BedFront: React.FC<{ x: number; y: number; w: number; heads: { who: Who; expr?: Expr }[]; blanket?: string; hs?: number; frame?: string; shown?: number; patch?: boolean }> = ({ x, y, w, heads, blanket = T.red, hs = 0.9, frame = "#7A5230", shown, patch }) => {
  const f = useCurrentFrame();
  const n = heads.length;
  return (
    <g>
      <rect x={x - 20} y={y - 190} width={w + 40} height={330} rx={26} fill={frame} {...out} />
      <rect x={x + 14} y={y - 156} width={w - 28} height={200} rx={16} fill="#5E3D22" />
      <rect x={x} y={y - 60} width={w} height={150} rx={40} fill="#EFE6D2" {...out} />
      {heads.map((h, i) => {
        const vis = shown === undefined ? 1 : lin(f, shown + i * 12, 8);
        const hx = x + (w / n) * (i + 0.5);
        return (
          <g key={i} transform={`translate(${hx} ${y - 20 + (1 - vis) * 130 + Math.sin(f / 16 + i * 2) * 3}) scale(${hs})`} opacity={vis}>
            <Head who={h.who} expr={h.expr ?? "sleep"} seed={i + 2} look={i % 2 ? -6 : 6} tilt={i % 2 ? 9 : -9} />
          </g>
        );
      })}
      <path d={`M ${x - 34} ${y + 330} V ${y + 80} ${Array.from({ length: n }).map((_, i) => `q ${(w + 68) / n / 2} ${-58 - Math.sin(f / 16 + i * 2) * 5} ${(w + 68) / n} 0`).join(" ")} V ${y + 330} Z`} fill={blanket} {...out} />
      {patch
        ? Array.from({ length: 5 }).map((_, i) => <rect key={i} x={x + (w / 5) * i + 20} y={y + 130 + (i % 2) * 70} width={90} height={80} rx={8} fill={["#8B6A44", "#B79A5E", "#6B7A58", "#9A5A44", "#7E6A86"][i]} stroke={T.ink} strokeWidth={4} strokeDasharray="12 8" />)
        : <path d={`M ${x - 34} ${y + 250} H ${x + w + 34}`} stroke="#FFF" strokeWidth={10} opacity={0.3} />}
      <rect x={x - 40} y={y + 310} width={w + 80} height={60} rx={14} fill={frame} {...out} />
    </g>
  );
};

/** Bed seen from the side, one sleeper, head at left. */
export const BedSide: React.FC<{ x: number; y: number; who: Who; expr?: Expr; blanket?: string; frame?: string; pillow?: string; pull?: number; tall?: boolean }> = ({ x, y, who, expr = "sleep", blanket = "#8497AE", frame = "#7A5230", pillow = "#F3ECDD", pull = 1 }) => {
  const f = useCurrentFrame();
  const b = Math.sin(f / 18) * 5;
  const j = expr === "cold" ? Math.sin(f * 1.7) * 3 : 0;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-30} y={-290} width={46} height={290} rx={14} fill={frame} {...out} />
      <rect x={690} y={-190} width={40} height={190} rx={14} fill={frame} {...out} />
      <rect x={0} y={-130} width={700} height={72} rx={12} fill={frame} {...out} />
      <rect x={10} y={-176} width={686} height={62} rx={26} fill="#E9DEC4" {...out} />
      <ellipse cx={96} cy={-190} rx={88} ry={38} fill={pillow} {...out} />
      <g transform={`translate(${116 + j} -226) rotate(-58)`}>
        <Head who={who} expr={expr} look={6} />
      </g>
      <path d={`M ${330 - 160 * pull} -160 C ${330 - 170 * pull} ${-262 - b} 320 ${-282 - b} 420 ${-260 - b} C 520 -262 600 -230 690 -196 L 694 -128 H ${330 - 160 * pull} Z`} fill={blanket} {...out} />
      <path d={`M 330 ${-250 - b} q 24 60 4 118 M 480 ${-246 - b} q 24 60 4 110 M 610 -216 q 12 40 0 82`} stroke={T.ink} strokeWidth={4} fill="none" opacity={0.35} />
    </g>
  );
};

/** Four-poster. open 1 = curtains tied back, 0 = shut. Centre x, floor y. */
export const PosterBed: React.FC<{ x: number; y: number; open?: number; heads?: { who: Who; expr?: Expr }[]; color?: string; warm?: number }> = ({ x, y, open = 1, heads = [{ who: "lord" }, { who: "lady" }], color = "#A5402F", warm = 0.6 }) => {
  const f = useCurrentFrame();
  const L = x - 430;
  const W = 860;
  const top = y - 700;
  const cw = interpolate(open, [0, 1], [W / 2 + 4, 120]);
  const sway = Math.sin(f / 26) * 5;
  return (
    <g>
      <rect x={L} y={top + 40} width={W} height={600} fill="#5C2A24" />
      <rect x={L} y={top + 40} width={W} height={600} fill="#FFB35C" opacity={warm * 0.4} />
      <BedFront x={L + 50} y={y - 370} w={W - 100} heads={heads} hs={1} blanket="#3F6E8C" />
      {[0, 1].map((k) => (
        <g key={k} transform={k ? `translate(${2 * x} 0) scale(-1 1)` : undefined}>
          <path d={`M ${L} ${top + 40} H ${L + cw} C ${L + cw + sway} ${top + 260} ${L + cw * (0.6 + 0.4 * (1 - open))} ${top + 360} ${L + cw + sway * open} ${y - 10} H ${L} Z`} fill={color} {...out} />
          {Array.from({ length: Math.max(2, Math.round(cw / 62)) }).map((_, i) => (
            <path key={i} d={`M ${L + 34 + i * 60} ${top + 50} q 14 300 0 ${y - top - 70}`} stroke="#6E241A" strokeWidth={7} fill="none" opacity={0.6} />
          ))}
        </g>
      ))}
      {[L - 20, L + W - 20].map((px) => (
        <rect key={px} x={px} y={top} width={40} height={700} rx={10} fill="#6B4526" {...out} />
      ))}
      <rect x={L - 50} y={top - 30} width={W + 100} height={80} rx={14} fill="#7A5230" {...out} />
      <path d={`M ${L - 30} ${top + 50} ${Array.from({ length: 10 }).map(() => `q ${(W + 60) / 20} 56 ${(W + 60) / 10} 0`).join(" ")} Z`} fill={T.gold} {...out} strokeWidth={5} />
    </g>
  );
};

/** Tapestry with a stag hunt. */
export const Tapestry: React.FC<{ x: number; y: number; w?: number; h?: number; color?: string; crest?: boolean }> = ({ x, y, w = 420, h = 480, color = "#8B3A34", crest }) => {
  const f = useCurrentFrame();
  const sw = Math.sin(f / 30) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${w / 420} ${h / 480}) skewX(${sw * 0.15})`}>
      <rect x={-30} y={-16} width={480} height={20} rx={10} fill="#5E3E22" {...out} />
      <path d="M 0 0 H 420 V 470 l -30 22 -30 -22 -30 22 -30 -22 -30 22 -30 -22 -30 22 -30 -22 -30 22 -30 -22 -30 22 -30 -22 -30 22 -30 -22 Z" fill={color} {...out} />
      <rect x={26} y={26} width={368} height={410} fill="none" stroke={T.gold} strokeWidth={9} />
      {crest ? (
        <g>
          <path d="M 110 100 H 310 V 250 Q 310 340 210 390 Q 110 340 110 250 Z" fill={T.gold} {...out} />
          <path d="M 210 100 V 390 M 110 220 H 310" stroke={color} strokeWidth={34} />
        </g>
      ) : (
        <g>
          <path d="M 35 360 q 90 -70 180 -20 t 170 -20 V 427 H 35 Z" fill="#4E6B45" />
          {[70, 340].map((tx) => (
            <g key={tx}>
              <rect x={tx - 7} y={210} width={14} height={140} fill="#5E3E22" />
              <circle cx={tx} cy={180} r={48} fill="#5F7F50" stroke={T.ink} strokeWidth={4} />
            </g>
          ))}
          <path d="M 150 350 v -60 q -2 -34 40 -34 h 50 q 14 -36 34 -44 l 14 14 l 26 14 l -28 14 q -4 50 -30 60 v 36 M 170 350 v -50 M 226 350 v -46" fill="#E5C48A" stroke={T.ink} strokeWidth={6} strokeLinejoin="round" />
          <path d="M 276 212 q -24 -30 -10 -60 M 262 182 l -24 -8 M 286 212 q 26 -26 16 -58 M 304 182 l 24 -6" fill="none" stroke={T.ink} strokeWidth={6} strokeLinecap="round" />
          <circle cx={276} cy={222} r={4} fill={T.ink} />
        </g>
      )}
    </g>
  );
};

export const Pitcher: React.FC<{ x: number; y: number; s?: number; ice?: number }> = ({ x, y, s = 1, ice = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -44 0 C -86 -60 -60 -116 -40 -140 H 40 C 60 -116 86 -60 44 0 Z" fill="#B5744A" {...out} />
    <path d="M 46 -118 q 60 6 44 60 q -8 26 -32 26" fill="none" stroke={T.ink} strokeWidth={26} />
    <path d="M 46 -118 q 60 6 44 60 q -8 26 -32 26" fill="none" stroke="#B5744A" strokeWidth={14} />
    <ellipse cx={0} cy={-140} rx={46} ry={14} fill="#33546E" {...out} />
    <ellipse cx={0} cy={-140} rx={46 * ice} ry={14 * ice} fill="#E2F4FF" stroke="#FFF" strokeWidth={3} />
    <path d="M -24 -140 l 16 -5 l 10 8 l 22 -6" fill="none" stroke="#9CC8E2" strokeWidth={3} opacity={ice} />
  </g>
);

export const Candle: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={34} ry={10} fill="#8A6A34" {...out} strokeWidth={4} />
      <rect x={-13} y={-74} width={26} height={74} rx={4} fill="#F3E6C4" {...out} strokeWidth={4} />
      <path d={`M -9 -80 Q ${Math.sin(f / 3) * 4} ${-128 - Math.sin(f / 5) * 6} 9 -80 Z`} fill="#FFC04A" stroke={T.red} strokeWidth={3} />
    </g>
  );
};

const Hearth: React.FC<{ x: number; y: number; s?: number; level?: number }> = ({ x, y, s = 1, level = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-90} y={-900} width={180} height={420} fill="#A7A1A8" {...out} />
    <path d="M -130 -560 H 130 L 250 -330 H -250 Z" fill="#B8B2B8" {...out} />
    <rect x={-250} y={-340} width={500} height={340} fill="#9A949C" {...out} />
    <rect x={-270} y={-356} width={540} height={40} rx={8} fill="#C6C1C6" {...out} />
    <path d="M -180 0 V -190 Q -180 -280 0 -280 Q 180 -280 180 -190 V 0 Z" fill="#241A1A" {...out} />
    <Fire x={0} y={-14} s={1} level={level} />
  </g>
);

/* ------------------------- sets ------------------------- */

export const ModernBedroom: React.FC<View & { expr?: Expr; pull?: number; clock?: string; two?: boolean; draft?: boolean; children?: React.ReactNode }> = ({ expr = "sleep", pull = 1, clock, two, draft, children, ...v }) => {
  const f = useCurrentFrame();
  return (
    <Stage mood={v.mood ?? "warm"} from={v.from} to={v.to} glow={[[300, 480, 480, "#FFC873", v.mood === "night" ? 0.1 : 0.55]]}>
      <rect width={1920} height={1080} fill="#D8B99A" />
      {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={i * 150} y={0} width={70} height={800} fill="#E2C6A8" />)}
      <rect y={800} width={1920} height={280} fill="#9A6A44" />
      <path d="M0 800H1920" stroke={T.ink} strokeWidth={6} />
      <ellipse cx={1000} cy={960} rx={720} ry={90} fill={T.teal} opacity={0.7} />
      {/* window */}
      <rect x={1290} y={150} width={420} height={380} rx={14} fill="#26375F" {...out} strokeWidth={16} stroke="#F7EFE2" />
      <Snow n={30} x={1300} y={160} w={400} h={360} speed={2} />
      <path d="M 1500 150 V 530 M 1290 340 H 1710" stroke="#F7EFE2" strokeWidth={14} />
      <path d="M 1230 120 H 1770 V 160 H 1230 Z M 1240 160 h 90 q 20 200 -20 430 h -80 Z M 1760 160 h -90 q -20 200 20 430 h 80 Z" fill={T.red} {...out} />
      {draft ? <Wind x={1450} y={470} dx={-420} n={3} gap={50} /> : null}
      {/* radiator */}
      <rect x={1300} y={620} width={400} height={170} rx={20} fill="#F4EEE4" {...out} />
      {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={1322 + i * 46} y={642} width={28} height={126} rx={12} fill="#DDD3C4" stroke={T.ink} strokeWidth={4} />)}
      {[0, 1, 2].map((i) => <path key={i} d={`M ${1400 + i * 100} ${600 - ((f + i * 14) % 44)} q 20 -24 0 -48 t 0 -48`} stroke="#F09A4A" strokeWidth={9} fill="none" strokeLinecap="round" opacity={1 - ((f + i * 14) % 44) / 44} />)}
      {/* table + lamp */}
      <rect x={200} y={650} width={200} height={190} rx={12} fill="#7E5232" {...out} />
      <rect x={288} y={560} width={24} height={90} fill="#E9DEC8" {...out} strokeWidth={4} />
      <path d="M 250 440 H 350 L 390 570 H 210 Z" fill="#FFDF9A" {...out} />
      {clock ? (
        <g>
          <rect x={196} y={690} width={208} height={90} rx={14} fill="#1C1A22" {...out} />
          <Txt x={300} y={754} size={58} fill="#FF7A5A">{clock}</Txt>
        </g>
      ) : null}
      {two ? <g transform="translate(20 0)"><BedFront x={520} y={560} w={680} heads={[{ who: "modern", expr }, { who: "modernW", expr }]} blanket="#6E9CC4" frame="#8A5C38" hs={1.1} /></g> : <BedSide x={500} y={860} who="modern" expr={expr} blanket={T.red} frame="#8A5C38" pull={pull} />}
      {children}
    </Stage>
  );
};

/** Castle outside. */
export const Castle: React.FC<View & { day?: boolean; snow?: number; lit?: boolean; road?: boolean; children?: React.ReactNode; front?: React.ReactNode }> = ({ day, snow = 130, lit = true, road, children, front, ...v }) => {
  const f = useCurrentFrame();
  const st = day ? "#A49FA6" : "#8E8A98";
  const crenel = (x: number, y: number, w: number, n: number) => Array.from({ length: n }).map((_, i) => (
    <g key={i}>
      <rect x={x + (i * w) / (n - 0.5)} y={y - 44} width={w / (n - 0.5) / 2} height={50} fill={st} {...out} />
      <path d={`M ${x + (i * w) / (n - 0.5) - 4} ${y - 44} q ${w / n / 4} -22 ${w / n / 2 + 8} 0 Z`} fill="#FFF" />
    </g>
  ));
  const tower = (x: number, y: number, w: number) => (
    <g>
      <Stone x={x} y={y} w={w} h={860 - y} color={st} scale={0.42} />
      <rect x={x} y={y} width={w} height={860 - y} fill="none" {...out} />
      <rect x={x - 18} y={y - 8} width={w + 36} height={54} fill={st} {...out} />
      {crenel(x - 18, y, w + 36, 5)}
      <rect x={x + w / 2 - 15} y={y + 110} width={30} height={84} rx={15} fill={lit ? "#FFC55A" : "#241F2E"} {...out} opacity={lit ? 0.85 + Math.sin(f / 6 + x) * 0.12 : 1} />
    </g>
  );
  return (
    <Stage mood={v.mood ?? (day ? "day" : "night")} from={v.from} to={v.to} glow={lit && !day ? [[960, 400, 200, "#FFB648", 0.4], [480, 440, 130, "#FFB648", 0.4], [1440, 440, 130, "#FFB648", 0.4]] : []}>
      <rect width={1920} height={1080} fill={day ? "#BFD9E6" : "#4A5E92"} />
      {day ? null : <circle cx={1580} cy={170} r={80} fill="#FBF6E2" />}
      <path d="M 0 720 L 300 480 L 520 640 L 820 420 L 1150 660 L 1500 450 L 1920 700 V 1080 H 0 Z" fill={day ? "#9DB4BE" : "#3B4A78"} />
      <Stone x={420} y={560} w={1080} h={310} color={st} scale={0.42} />
      <rect x={420} y={560} width={1080} height={310} fill="none" {...out} />
      {crenel(420, 560, 1080, 14)}
      <Stone x={760} y={290} w={400} h={400} color={st} scale={0.42} />
      <rect x={760} y={290} width={400} height={400} fill="none" {...out} />
      <rect x={740} y={280} width={440} height={54} fill={st} {...out} />
      {crenel(740, 290, 440, 7)}
      {[850, 1040].map((x) => <rect key={x} x={x} y={400} width={34} height={90} rx={17} fill={lit ? "#FFC55A" : "#241F2E"} {...out} />)}
      {tower(380, 360, 200)}
      {tower(1340, 360, 200)}
      <path d="M 880 870 V 720 A 80 80 0 0 1 1040 720 V 870 Z" fill="#3A2A22" {...out} />
      {[900, 930, 960, 990, 1020].map((x) => <path key={x} d={`M ${x} 660 V 870`} stroke="#5E4A3A" strokeWidth={8} />)}
      <path d="M 0 880 Q 400 800 900 866 T 1920 850 V 1080 H 0 Z" fill="#EDF4FA" stroke={T.ink} strokeWidth={6} />
      {road ? <path d="M 900 868 Q 960 960 500 1080 H 1300 Q 1120 960 1020 868 Z" fill="#B59A78" stroke={T.ink} strokeWidth={5} /> : null}
      {[[140, 900], [250, 930], [1720, 900], [1820, 940]].map(([x, y]) => (
        <g key={x}>
          <path d={`M ${x} ${y - 190} L ${x + 74} ${y} H ${x - 74} Z`} fill="#2F5147" {...out} />
          <path d={`M ${x} ${y - 190} l 34 88 q -34 18 -68 0 Z`} fill="#F4FAFF" />
        </g>
      ))}
      {children}
      <Snow n={snow} speed={3.4} wind={-2.4} r={6} />
      {front}
    </Stage>
  );
};

/** Cold stone chamber with a window, bed and water pitcher. */
export const Chamber: React.FC<View & { win?: WinKind; day?: boolean; bed?: boolean; who?: Who; expr?: Expr; wind?: boolean; frost?: number; pitcher?: boolean; children?: React.ReactNode; glow?: Glow[] }> = ({ win = "open", day, bed = true, who = "lord", expr = "cold", wind = true, frost = 0, pitcher = true, children, glow, ...v }) => (
  <Stage mood={v.mood ?? (day ? "cold" : "night")} from={v.from} to={v.to} glow={glow ?? [[1420, 380, 520, "#9FC4FF", 0.35]]}>
    <Stone color="#99949C" />
    <Floor y={830} color="#77707A" />
    <Win x={1300} y={150} w={250} h={420} kind={win} day={day} open={win === "shutter" ? 0.1 : 0} />
    {wind ? <Wind x={1350} y={360} dx={-620} /> : null}
    {frost > 0 ? (
      <g opacity={frost} fill="none" stroke="#E8F6FF" strokeWidth={7} strokeLinecap="round">
        {[[140, 200], [480, 130], [820, 250], [1060, 120], [1760, 240], [1700, 560], [300, 480], [930, 480]].map(([x, y]) => (
          <path key={x} d={`M ${x} ${y} l 60 60 m -60 0 l 60 -60 m -74 30 h 88 m -44 -44 v 88`} />
        ))}
        <path d="M 0 0 H 1920 V 830 H 0 Z" fill="#DCEEFF" opacity={0.35} stroke="none" />
      </g>
    ) : null}
    {bed ? <BedSide x={300} y={920} who={who} expr={expr} blanket="#7E6A8A" /> : null}
    {pitcher ? (
      <g>
        <path d="M 1110 900 V 790 M 1230 900 V 790" stroke={T.ink} strokeWidth={24} />
        <rect x={1080} y={760} width={180} height={34} rx={8} fill="#7A5230" {...out} />
        <Pitcher x={1165} y={762} s={0.9} />
      </g>
    ) : null}
    {children}
  </Stage>
);

/** Big window wall for detail shots. */
export const WindowWall: React.FC<View & { kind: WinKind; day?: boolean; open?: number; wind?: boolean; children?: React.ReactNode; x?: number; glow?: Glow[]; over?: React.ReactNode }> = ({ kind, day, open = 0, wind, children, x = 1080, glow, over, ...v }) => (
  <Stage mood={v.mood ?? (day ? "cold" : "night")} from={v.from} to={v.to} glow={glow}>
    <Stone color="#9C979E" scale={1.25} />
    <Win x={x} y={110} w={470} h={700} kind={kind} day={day} open={open} />
    <Floor y={930} color="#77707A" />
    {wind ? <Wind x={x + 120} y={350} dx={-760} n={4} gap={110} /> : null}
    {children}
    {over}
  </Stage>
);

/** Great hall. mode controls who is in it. */
export const Hall: React.FC<View & { level?: number; smoke?: number; mode?: "empty" | "eat" | "sleep" | "smoky"; roof?: boolean; curtain?: number; children?: React.ReactNode; noFire?: boolean }> = ({ level = 1, smoke = 0.5, mode = "empty", roof, curtain, children, noFire, ...v }) => {
  const g: Glow[] = noFire ? [] : [[960, 800, 760 * Math.max(0.3, level), "#FF9A40", 0.25 + 0.5 * level]];
  return (
    <Stage mood={v.mood ?? "fire"} from={v.from} to={v.to} glow={g}>
      <Stone color="#A39A94" line="#837A74" />
      {/* timber roof */}
      <path d="M 0 0 H 1920 V 150 L 960 -120 L 0 150 Z" fill="#4A3222" />
      <path d="M -40 210 L 960 -60 L 1960 210" fill="none" stroke={T.ink} strokeWidth={50} />
      <path d="M -40 210 L 960 -60 L 1960 210" fill="none" stroke="#7A5230" strokeWidth={36} />
      {[260, 660, 1260, 1660].map((x) => (
        <g key={x}>
          <rect x={x - 22} y={130} width={44} height={700} fill="#7A5230" {...out} />
          <path d={`M ${x} 330 q 90 -80 150 -170 M ${x} 330 q -90 -80 -150 -170`} stroke={T.ink} strokeWidth={30} fill="none" />
          <path d={`M ${x} 330 q 90 -80 150 -170 M ${x} 330 q -90 -80 -150 -170`} stroke="#7A5230" strokeWidth={18} fill="none" />
        </g>
      ))}
      <path d="M -20 180 H 1940" stroke={T.ink} strokeWidth={42} />
      <path d="M -20 180 H 1940" stroke="#8A6038" strokeWidth={30} />
      {roof ? (
        <g>
          <path d="M 870 0 H 1050 V 90 H 870 Z" fill="#22345F" {...out} />
          <Snow n={12} x={880} y={0} w={160} h={200} speed={2} />
        </g>
      ) : null}
      <Tapestry x={350} y={260} w={230} h={290} crest />
      <Win x={1420} y={290} w={110} h={220} kind="shutter" />
      <Floor y={800} color="#857A70" line="#6B6058" rushes />
      {curtain !== undefined ? (
        <g>
          <rect x={1300} y={420} width={580} height={20} rx={10} fill="#5E3E22" {...out} />
          <BedFront x={1400} y={610} w={420} heads={[{ who: "lord" }, { who: "lady" }]} hs={0.75} blanket="#4B4E9A" />
          <path d={`M 1310 440 H ${1330 + 550 * curtain} V 980 ${Array.from({ length: 6 }).map(() => `q ${-(20 + 550 * curtain) / 12} 24 ${-(20 + 550 * curtain) / 6} 0`).join(" ")} Z`} fill="#8E3A3A" {...out} />
          {Array.from({ length: Math.ceil(curtain * 8) }).map((_, i) => <path key={i} d={`M ${1350 + i * 66} 450 v 520`} stroke="#5E2222" strokeWidth={7} opacity={0.6} />)}
        </g>
      ) : null}
      {mode === "eat" ? (
        <g>
          <Folk x={360} y={880} s={0.95} who="cook" pose="sit" expr="smile" seed={2} talk />
          <Folk x={1560} y={880} s={0.95} who="guard" pose="sit" expr="smile" flip seed={3} />
          <Folk x={620} y={850} s={0.9} who="servant" pose="walk" expr="ok" seed={4} item={<path d="M -40 -8 h 80 l -14 26 h -52 Z" fill="#B5744A" {...out} />} />
          <Folk x={1300} y={850} s={0.9} who="peasant" pose="hold" expr="ok" flip seed={5} item={<rect x={-30} y={-20} width={60} height={40} rx={8} fill="#C9A05A" {...out} />} />
        </g>
      ) : null}
      {!noFire ? <Fire x={960} y={900} s={1.5} level={level} /> : null}
      {smoke ? <Smoke x={960} y={700} h={760} n={10} size={46 + smoke * 26} o={smoke} drift={90} color="#B5AFA8" /> : null}
      {mode === "smoky" ? (
        <g>
          <Folk x={560} y={960} who="guard" pose="shrug" expr="worry" seed={2} />
          <Folk x={1380} y={960} who="cook" pose="shiver" expr="worry" flip seed={3} />
          {[0, 1, 2, 3, 4].map((i) => <Smoke key={i} x={200 + i * 380} y={760} h={620} n={6} size={90} o={0.5} drift={150} color="#A8A29C" />)}
        </g>
      ) : null}
      {mode === "sleep" ? (
        <g>
          <Sleeper x={250} y={930} s={0.85} who="guard" blanket="#5C6672" seed={1} />
          <Sleeper x={1700} y={930} s={0.85} who="cook" blanket="#7C5A44" flip seed={2} />
          <Sleeper x={420} y={1040} s={0.95} who="servant" blanket="#6E7A54" seed={3} />
          <Sleeper x={1500} y={1040} s={0.95} who="traveller" blanket="#4E5C44" flip seed={4} />
        </g>
      ) : null}
      {children}
    </Stage>
  );
};

/** A golden Hollywood castle: the myth. */
export const MovieHall: React.FC<View & { ski?: boolean }> = ({ ski, ...v }) => {
  const f = useCurrentFrame();
  return (
    <Stage mood="warm" from={v.from} to={v.to} glow={[[960, 300, 700, "#FFD27A", 0.5], [400, 760, 420, "#FFA040", 0.5]]}>
      <rect width={1920} height={1080} fill={ski ? "#B98352" : "#E0B25E"} />
      {ski
        ? Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M 0 ${i * 70} H 1920`} stroke="#8E5E36" strokeWidth={8} />)
        : Array.from({ length: 8 }).map((_, i) => <rect key={i} x={i * 260 - 20} y={0} width={80} height={820} fill="#F2CC7C" stroke={T.ink} strokeWidth={5} />)}
      <Win x={1300} y={150} w={300} h={460} kind="glass" />
      {ski ? <Win x={860} y={150} w={300} h={460} kind="glass" /> : <Tapestry x={820} y={130} w={360} h={420} crest color="#7A2348" />}
      <rect y={820} width={1920} height={260} fill="#8E4A3A" />
      <path d="M0 820H1920" stroke={T.ink} strokeWidth={6} />
      <path d="M 500 1080 L 760 820 H 1160 L 1420 1080 Z" fill="#B5303C" stroke={T.gold} strokeWidth={10} />
      <Hearth x={400} y={880} s={0.95} level={1} />
      {/* chandelier */}
      <g transform={`rotate(${Math.sin(f / 30) * 2} 960 0)`}>
        <path d="M 960 0 V 130" stroke={T.ink} strokeWidth={10} />
        <path d="M 780 130 Q 960 220 1140 130" stroke={T.ink} strokeWidth={22} fill="none" />
        <path d="M 780 130 Q 960 220 1140 130" stroke="#F2BE45" strokeWidth={12} fill="none" />
        {[780, 870, 960, 1050, 1140].map((x, i) => <Candle key={x} x={x} y={i === 2 ? 168 : i % 2 ? 160 : 130} s={0.7} />)}
      </g>
      <Folk x={860} y={1010} s={1.1} who="king" expr="smile" pose="wave" />
      <Folk x={1130} y={1010} s={1.1} who="queen" expr="smile" pose="hold" flip seed={2} item={<path d="M -16 -34 h 32 l -6 32 h -20 Z M 0 -2 v 22 M -14 20 h 28" fill="#F2BE45" {...out} />} />
    </Stage>
  );
};

/** Film-frame border for the myth section. */
export const FilmFrame: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      <rect width={1920} height={90} fill="#16120F" />
      <rect y={990} width={1920} height={90} fill="#16120F" />
      {Array.from({ length: 24 }).map((_, i) => [22, 1012].map((y) => <rect key={`${i}${y}`} x={((i * 90 - f * 3) % 2160) + (((i * 90 - f * 3) % 2160) < -90 ? 2160 : 0)} y={y} width={50} height={46} rx={8} fill="#F4ECD8" />))}
    </svg>
  );
};

/** Cross-section of the 2 m wall. */
export const WallCut: React.FC<View & { heat?: boolean; children?: React.ReactNode }> = ({ heat, children, ...v }) => {
  const f = useCurrentFrame();
  const k = ease(f, 8, 40);
  return (
    <Stage mood={heat ? "dusk" : "night"} from={v.from} to={v.to} glow={heat ? [[430, 600, 420, "#FF9A50", 0.4]] : []}>
      <rect width={1920} height={1080} fill="#B9A58E" />
      <rect x={1240} width={680} height={1080} fill="#6E86BE" />
      <Snow x={1240} w={680} n={60} speed={4} wind={-2} r={7} />
      <path d="M 1240 900 Q 1500 820 1920 880 V 1080 H 1240 Z" fill="#F1F8FF" {...out} />
      <rect y={900} width={760} height={180} fill="#857A70" {...out} />
      <Stone x={740} y={0} w={520} h={1080} color="#8F8B96" />
      {heat ? <rect x={740} y={0} width={520 * k * 0.7} height={1080} fill="#E8703A" opacity={0.25} /> : <rect x={740} width={520} height={1080} fill="#CDE8FF" opacity={0.25} />}
      <path d="M 740 0 V 1080 M 1260 0 V 1080" stroke={T.ink} strokeWidth={8} />
      <Folk x={420} y={1000} s={1.25} who="servant" pose="shiver" />
      {heat
        ? [0, 1, 2, 3].map((i) => {
            const p = ((f + i * 15) % 60) / 60;
            return <path key={i} d={`M ${520 + p * 420} ${430 + i * 120} q 30 -30 60 0 t 60 0 l -14 -18 m 14 18 l -22 8`} stroke="#FF7A3A" strokeWidth={14} fill="none" strokeLinecap="round" opacity={Math.sin(p * Math.PI)} />;
          })
        : (
          <g opacity={k}>
            <path d={`M 750 220 H ${750 + 500 * k}`} stroke={T.gold} strokeWidth={14} />
            <path d="M 790 190 L 750 220 L 790 250 M 1210 190 L 1250 220 L 1210 250" stroke={T.gold} strokeWidth={14} fill="none" />
          </g>
        )}
      {children}
    </Stage>
  );
};

/** Clerk at a writing desk, or the book itself. */
export const ClerkDesk: React.FC<View> = (v) => {
  const f = useCurrentFrame();
  return (
    <Stage mood={v.mood ?? "sepia"} from={v.from} to={v.to} glow={[[1290, 520, 460, "#FFC060", 0.55]]}>
      <Stone color="#AFA191" line="#8E8072" />
      <Win x={300} y={160} w={220} h={380} kind="linen" day />
      <Floor y={880} />
      <rect x={1440} y={240} width={400} height={640} fill="#6E4A2C" {...out} />
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <rect x={1460} y={260 + r * 205} width={360} height={180} fill="#4A301C" />
          {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={1476 + i * 54} y={290 + r * 205 + (i % 3) * 14} width={44} height={150 - (i % 3) * 14} fill={["#8B3A34", T.teal, "#B08A4A", "#4B4E7A", "#7A5A3A", "#6B7A4A"][(i + r) % 6]} stroke={T.ink} strokeWidth={4} />)}
        </g>
      ))}
      <Folk x={840} y={940} s={1.3} who="clerk" pose="poke" item={<path d={`M 0 8 q ${30 + Math.sin(f / 4) * 6} -70 70 -120 q 10 60 -54 110 Z`} fill="#FFF" {...out} strokeWidth={4} />} />
      <path d="M 690 1080 V 760 H 1360 V 1080" fill="#7A5230" {...out} />
      <path d="M 650 720 H 1400 V 770 H 650 Z" fill="#8E6238" {...out} />
      <path d="M 930 716 q 60 -40 130 -6 q 70 -34 130 6 Z" fill="#F7ECCF" {...out} />
      <Candle x={1300} y={720} s={1.5} />
    </Stage>
  );
};

/** Ledger page close-up; `lines` write themselves in. */
export const Ledger: React.FC<View & { lines: string[]; title?: string; hl?: number }> = ({ lines, title, hl, ...v }) => {
  const f = useCurrentFrame();
  return (
    <Stage mood="sepia" from={v.from} to={v.to} glow={[[300, 200, 600, "#FFC060", 0.35]]}>
      <rect width={1920} height={1080} fill="#6E4A2C" />
      {[150, 420, 700, 960].map((y) => <path key={y} d={`M 0 ${y} q 500 20 960 0 t 960 0`} stroke="#58381F" strokeWidth={6} fill="none" />)}
      <path d="M 180 110 Q 560 50 950 120 Q 1340 50 1740 110 V 960 Q 1340 900 950 970 Q 560 900 180 960 Z" fill="#F4E6C2" {...out} strokeWidth={10} />
      <path d="M 950 120 V 970" stroke="#B89E6C" strokeWidth={10} />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M 250 ${260 + i * 72} q 60 -14 120 0 t 120 0 t 120 0 t 120 0 t ${60 + (i % 3) * 40} 0`} stroke="#A68C5E" strokeWidth={6} fill="none" opacity={0.7} />)}
      <path d="M 250 170 h 80 v 80 h -80 Z" fill={T.red} stroke={T.gold} strokeWidth={6} />
      {title ? <Txt x={1340} y={250} size={100} fill={T.red}>{title}</Txt> : null}
      {lines.map((l, i) => {
        const p = lin(f, 8 + i * 20, 22);
        return (
          <g key={l}>
            {hl === i ? <rect x={1010} y={322 + i * 110} width={660 * p} height={84} rx={14} fill={T.gold} opacity={0.75} /> : null}
            <text x={1340} y={384 + i * 110} fontFamily={FREDOKA} fontWeight={600} fontSize={60} fill={T.ink} textAnchor="middle">{l.slice(0, Math.ceil(l.length * p))}</text>
          </g>
        );
      })}
      <path d={`M ${1500 + Math.sin(f / 5) * 20} ${820 + Math.cos(f / 4) * 8} q 40 -200 280 -330 q 40 180 -200 290 Z`} fill="#FFF" {...out} />
    </Stage>
  );
};

/** Parchment board for diagrams. */
export const Board: React.FC<View & { children: React.ReactNode; title?: string }> = ({ children, title, ...v }) => (
  <Stage mood="none" from={v.from ?? [960, 540, 1]} to={v.to ?? [960, 540, 1.03]}>
    <rect width={1920} height={1080} fill="#E9D7B2" />
    <rect x={40} y={36} width={1840} height={1008} rx={30} fill={T.paper} {...out} />
    {Array.from({ length: 22 }).map((_, i) => <path key={i} d={`M ${110 + i * 82} 60 V 1020`} stroke="#8A6A44" strokeOpacity={0.1} strokeWidth={3} />)}
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M 60 ${100 + i * 80} H 1860`} stroke="#8A6A44" strokeOpacity={0.1} strokeWidth={3} />)}
    {title ? <Txt x={960} y={142} size={74}>{title}</Txt> : null}
    {children}
  </Stage>
);

/** Hooded wall fireplace; cut = show smoke and heat arrows. */
export const WallFire: React.FC<View & { heat?: boolean; mason?: boolean; children?: React.ReactNode }> = ({ heat, mason, children, ...v }) => {
  const f = useCurrentFrame();
  return (
    <Stage mood="fire" from={v.from} to={v.to} glow={[[960, 800, 560, "#FF9A40", 0.6]]}>
      <Stone color="#A39A94" line="#837A74" />
      <Floor y={860} color="#857A70" line="#6B6058" />
      <Hearth x={960} y={900} s={1.15} level={1} />
      <Smoke x={960} y={560} h={640} n={9} size={34} o={0.75} drift={14} color="#D8D2CA" />
      {heat
        ? [0, 1, 2].map((i) => {
            const p = ((f + i * 16) % 48) / 48;
            return <path key={i} d={`M ${900 + i * 60} ${540 - p * 480} v -90 m -30 34 l 30 -34 l 30 34`} stroke="#E8522C" strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={Math.sin(p * Math.PI)} />;
          })
        : null}
      {mason ? (
        <g>
          <Folk x={500} y={970} s={1.15} who="mason" pose="poke" item={<g><path d="M 0 10 L 30 -50" stroke={T.ink} strokeWidth={18} /><rect x={4} y={-80} width={76} height={40} rx={6} fill="#8A8F98" {...out} /></g>} />
          <g transform="translate(1440 900)">
            {[[0, 0], [120, 0], [60, -70]].map(([x, y]) => <rect key={`${x}${y}`} x={x} y={y} width={110} height={64} rx={8} fill="#B8B2B8" {...out} />)}
          </g>
        </g>
      ) : null}
      {children}
    </Stage>
  );
};

export const Embers: React.FC<View & { level: number | ((f: number) => number); hand?: boolean; log?: boolean }> = ({ level, hand, log, ...v }) => {
  const f = useCurrentFrame();
  const l = typeof level === "number" ? level : level(f);
  const poke = Math.sin(f / 8) * 26;
  const drop = ease(f, 20, 24);
  return (
    <Stage mood="dark" from={v.from} to={v.to} glow={[[960, 830, 260 + 620 * l, "#FF8A30", 0.3 + 0.6 * l]]}>
      <Stone color="#9A9088" scale={1.6} line="#746A62" />
      <path d="M 360 1080 V 560 Q 360 200 960 200 Q 1560 200 1560 560 V 1080 Z" fill="#2A1E1C" {...out} strokeWidth={14} />
      <rect y={900} width={1920} height={180} fill="#6E645C" {...out} />
      <Fire x={960} y={910} s={2.3} level={l} />
      {l < 0.5 ? <Smoke x={960} y={800} h={420} n={5} size={20} o={0.45} /> : null}
      {hand ? (
        <g transform={`translate(${poke} 0)`}>
          <path d="M 1180 800 L 1560 640" stroke={T.ink} strokeWidth={30} strokeLinecap="round" />
          <path d="M 1180 800 L 1560 640" stroke="#7A808C" strokeWidth={18} strokeLinecap="round" />
          <path d="M 1540 650 Q 1740 600 1960 720" stroke={T.ink} strokeWidth={112} fill="none" />
          <path d="M 1540 650 Q 1740 600 1960 720" stroke="#9A7448" strokeWidth={96} fill="none" />
          <circle cx={1530} cy={652} r={56} fill="#EDBB93" {...out} />
        </g>
      ) : null}
      {log ? (
        <g transform={`translate(${(1 - drop) * 420} ${(1 - drop) * -260}) rotate(${(1 - drop) * 25} 960 820)`}>
          <rect x={740} y={770} width={440} height={84} rx={42} fill="#8A5A32" {...out} strokeWidth={9} />
          <ellipse cx={1150} cy={812} rx={34} ry={42} fill="#D9A86A" {...out} />
          <path d="M 1120 800 Q 1400 640 1960 560" stroke={T.ink} strokeWidth={100} fill="none" opacity={1 - ease(f, 48, 10)} />
          <path d="M 1120 800 Q 1400 640 1960 560" stroke="#9A7448" strokeWidth={84} fill="none" opacity={1 - ease(f, 48, 10)} />
        </g>
      ) : null}
    </Stage>
  );
};

/** Plain chamber backdrop (with fire-free warmth). */
export const Room: React.FC<View & { children?: React.ReactNode; tap?: boolean; glow?: Glow[]; win?: WinKind }> = ({ children, tap, glow, win = "shutter", ...v }) => (
  <Stage mood={v.mood ?? "fire"} from={v.from} to={v.to} glow={glow ?? [[960, 600, 700, "#FFB060", 0.35]]}>
    <Stone color="#A69C98" line="#857B76" />
    <Win x={1600} y={230} w={170} h={320} kind={win} />
    {tap ? <Tapestry x={90} y={170} w={330} h={420} /> : null}
    <Floor y={850} color="#86766A" line="#6B5C52" />
    {children}
  </Stage>
);

export const Brazier: React.FC<{ x: number; y: number; s?: number; fumes?: boolean }> = ({ x, y, s = 1, fumes }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {fumes ? <Smoke x={0} y={-330} h={420} n={7} size={26} o={0.5} color="#B8C08A" /> : null}
      <path d="M -120 0 L -70 -220 M 120 0 L 70 -220 M 0 10 V -220" stroke={T.ink} strokeWidth={26} strokeLinecap="round" />
      <path d="M -120 0 L -70 -220 M 120 0 L 70 -220 M 0 10 V -220" stroke="#545A66" strokeWidth={14} strokeLinecap="round" />
      {Array.from({ length: 11 }).map((_, i) => <circle key={i} cx={-150 + i * 30} cy={-312 - Math.sin((i / 10) * Math.PI) * 38} r={30} fill={i % 3 === Math.floor(f / 9) % 3 ? "#FF8A3A" : i % 2 ? "#D8481E" : "#4A3A38"} {...out} strokeWidth={5} />)}
      <path d="M -190 -320 H 190 L 130 -210 H -130 Z" fill="#545A66" {...out} />
      {[-110, -55, 0, 55, 110].map((k) => <circle key={k} cx={k} cy={-268} r={15} fill="#FF7A2A" {...out} strokeWidth={4} />)}
    </g>
  );
};

/* ---------- travel ---------- */

const Wheel: React.FC<{ x: number; y: number; r: number; spin?: number }> = ({ x, y, r, spin = 4 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) rotate(${f * spin})`}>
      <circle r={r} fill="none" stroke={T.ink} strokeWidth={30} />
      <circle r={r} fill="none" stroke="#7A5230" strokeWidth={18} />
      {[0, 45, 90, 135].map((a) => <path key={a} d={`M ${-r} 0 H ${r}`} transform={`rotate(${a})`} stroke="#5E3E22" strokeWidth={12} />)}
      <circle r={20} fill="#7A5230" {...out} />
    </g>
  );
};

export const Wagon: React.FC<{ x: number; y: number; s?: number; spin?: number; ox?: boolean }> = ({ x, y, s = 1, spin = 4, ox }) => {
  const f = useCurrentFrame();
  const b = spin ? Math.abs(Math.sin(f / 5)) * 6 : 0;
  return (
    <g transform={`translate(${x} ${y - b}) scale(${s})`}>
      <rect x={-250} y={-390} width={190} height={130} rx={12} fill="#8A5A32" {...out} />
      <path d="M -250 -340 H -60" stroke={T.ink} strokeWidth={5} />
      <rect x={-40} y={-340} width={300} height={74} rx={37} fill="#8B3A34" {...out} />
      <rect x={-20} y={-420} width={260} height={74} rx={37} fill={T.teal} {...out} />
      <circle cx={222} cy={-383} r={22} fill="#CDE0D8" {...out} strokeWidth={4} />
      <circle cx={240} cy={-303} r={22} fill="#E8C0A8" {...out} strokeWidth={4} />
      <path d="M -150 -394 v -70 M -176 -464 h 52 M -164 -464 v -30 M -136 -464 v -30" stroke={T.ink} strokeWidth={16} />
      <path d="M -150 -394 v -70 M -176 -464 h 52" stroke="#F2BE45" strokeWidth={8} />
      <path d="M -310 -270 H 320 L 290 -130 H -280 Z" fill="#9A6A3E" {...out} />
      <path d="M -300 -220 H 310 M -290 -176 H 300" stroke="#6B4526" strokeWidth={6} />
      <Wheel x={-190} y={-80} r={84} spin={spin} />
      <Wheel x={200} y={-80} r={84} spin={spin} />
      {ox ? (
        <g transform="translate(560 0)">
          <path d="M -260 -190 H -60" stroke={T.ink} strokeWidth={18} />
          {[-120, -60, 70, 130].map((k, i) => <path key={k} d={`M ${k} -120 L ${k + Math.sin(f / 5 + i * 2) * 26} -6`} stroke={T.ink} strokeWidth={40} strokeLinecap="round" />)}
          {[-120, -60, 70, 130].map((k, i) => <path key={k} d={`M ${k} -120 L ${k + Math.sin(f / 5 + i * 2) * 26} -6`} stroke="#9C6B45" strokeWidth={28} strokeLinecap="round" />)}
          <rect x={-160} y={-280} width={340} height={180} rx={80} fill="#A97550" {...out} />
          <path d="M -158 -230 q -50 60 -30 130" fill="none" stroke={T.ink} strokeWidth={12} />
          <circle cx={216} cy={-280} r={74} fill="#A97550" {...out} />
          <path d="M 176 -340 q -50 -30 -40 -80 M 250 -344 q 50 -30 40 -80" stroke={T.ink} strokeWidth={26} fill="none" strokeLinecap="round" />
          <path d="M 176 -340 q -50 -30 -40 -80 M 250 -344 q 50 -30 40 -80" stroke="#F0E4C8" strokeWidth={14} fill="none" strokeLinecap="round" />
          <ellipse cx={244} cy={-244} rx={48} ry={34} fill="#D9B08A" {...out} />
          <circle cx={200} cy={-294} r={9} fill={T.ink} />
          <circle cx={246} cy={-296} r={9} fill={T.ink} />
          <circle cx={232} cy={-246} r={5} fill={T.ink} />
          <circle cx={258} cy={-246} r={5} fill={T.ink} />
        </g>
      ) : null}
    </g>
  );
};

export const Road: React.FC<View & { children?: React.ReactNode; modern?: boolean }> = ({ children, modern, ...v }) => {
  const f = useCurrentFrame();
  const sc = (k: number, span: number) => -((f * k) % span);
  return (
    <Stage mood={v.mood ?? "day"} from={v.from} to={v.to}>
      <rect width={1920} height={1080} fill="#BCD8E6" />
      <g transform={`translate(${sc(1, 960)} 0)`}>
        {[0, 1, 2].map((i) => <path key={i} d={`M ${i * 960} 620 L ${i * 960 + 300} 380 L ${i * 960 + 520} 560 L ${i * 960 + 760} 420 L ${i * 960 + 960} 620 V 800 H ${i * 960} Z`} fill="#9DB7C6" />)}
      </g>
      <path d="M 0 700 Q 480 620 960 690 T 1920 660 V 1080 H 0 Z" fill={modern ? "#9CB88A" : "#EDF4FA"} {...out} />
      <g transform={`translate(${sc(4, 640)} 0)`}>
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${i * 640 + 200} 780)`}>
            <rect x={-14} y={-60} width={28} height={60} fill="#5E3E22" {...out} />
            <path d="M 0 -270 L 96 -50 H -96 Z" fill="#2F5147" {...out} />
            {modern ? null : <path d="M 0 -270 l 44 100 q -44 20 -88 0 Z" fill="#FFF" />}
          </g>
        ))}
      </g>
      <rect y={790} width={1920} height={290} fill={modern ? "#5C6068" : "#B89C7A"} {...out} />
      <g transform={`translate(${sc(8, 320)} 0)`}>
        {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${i * 320} 960 h 150`} stroke={modern ? "#F2E4C6" : "#9A7F5E"} strokeWidth={16} strokeLinecap="round" />)}
      </g>
      {children}
    </Stage>
  );
};

export const Car: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y - Math.abs(Math.sin(f / 4)) * 5}) scale(${s})`}>
      {/* roof cargo */}
      <rect x={-230} y={-500} width={420} height={70} rx={35} fill={T.gold} {...out} />
      <circle cx={160} cy={-465} r={20} fill="#FFF7E6" {...out} strokeWidth={4} />
      <rect x={-190} y={-574} width={360} height={74} rx={37} fill="#8B3A34" {...out} />
      <path d="M -150 -574 q 150 -90 280 0 Z" fill="#C9D8E6" {...out} />
      <path d="M -120 -600 V -410 M 110 -600 V -410" stroke={T.ink} strokeWidth={7} />
      <path d="M -430 -130 Q -430 -270 -300 -280 L -220 -420 H 180 L 290 -280 Q 450 -270 450 -130 V -90 H -430 Z" fill={T.red} {...out} strokeWidth={8} />
      <path d="M -270 -286 L -198 -392 H -30 V -286 Z M 0 -286 V -392 H 160 L 240 -286 Z" fill="#CFE6EE" {...out} />
      <g transform="translate(90 -318) scale(0.62)"><Head who="modern" expr="worry" /></g>
      <path d="M -260 -290 q 60 -90 110 -40 q 60 -50 100 40 Z" fill="#7A5A8A" {...out} strokeWidth={5} />
      <circle cx={430} cy={-190} r={22} fill="#FFE28A" {...out} strokeWidth={4} />
      {[-250, 270].map((k) => (
        <g key={k} transform={`translate(${k} -80) rotate(${f * 14})`}>
          <circle r={80} fill="#2E2A2C" {...out} />
          <circle r={36} fill="#C9C4C0" {...out} />
          <path d="M -36 0 H 36 M 0 -36 V 36" stroke={T.ink} strokeWidth={6} />
        </g>
      ))}
    </g>
  );
};

/* ---------- research ---------- */

export const Library: React.FC<View & { pose?: "hold" | "shrug" | "point" | "stand"; two?: boolean; expr?: Expr; talk?: boolean; children?: React.ReactNode; psych?: boolean }> = ({ pose = "hold", two, expr = "ok", talk, children, psych, ...v }) => (
  <Stage mood={v.mood ?? "warm"} from={v.from} to={v.to} glow={[[960, 240, 600, "#FFD79A", 0.4]]}>
    <rect width={1920} height={1080} fill="#6B4A30" />
    {Array.from({ length: 4 }).map((_, r) => (
      <g key={r}>
        <rect x={0} y={20 + r * 210} width={1920} height={190} fill="#4A3220" />
        {Array.from({ length: 34 }).map((_, i) => {
          const h = 120 + ((i * 37 + r * 53) % 50);
          return <rect key={i} x={i * 57 + 6} y={206 + r * 210 - h} width={50} height={h} fill={["#8B3A34", T.teal, "#B08A4A", "#4B4E7A", "#7A5A3A", "#6B7A4A", "#A5623E"][(i * 3 + r) % 7]} stroke={T.ink} strokeWidth={4} />;
        })}
        <rect x={0} y={206 + r * 210} width={1920} height={24} fill="#8A5F38" stroke={T.ink} strokeWidth={4} />
      </g>
    ))}
    <rect y={860} width={1920} height={220} fill="#8E5E3C" {...out} />
    {two ? (
      <g>
        <Folk x={560} y={1010} s={1.45} who="scholar" pose="point" expr="flat" talk seed={2} />
        <Folk x={1360} y={1010} s={1.45} who="scholarW" pose="shrug" expr="flat" flip talk seed={5} />
      </g>
    ) : (
      <Folk x={960} y={1030} s={1.6} who={psych ? "scholarW" : "scholar"} pose={pose} expr={expr} talk={talk} item={pose === "hold" ? <g><path d="M -80 -56 L 0 -36 L 80 -56 V 40 L 0 60 L -80 40 Z" fill="#8B3A34" {...out} /><path d="M -66 -50 L 0 -30 L 66 -50 V 26 L 0 46 L -66 26 Z" fill="#F7ECCF" {...out} strokeWidth={4} /></g> : undefined} />
    )}
    {[[180, 0], [1580, 1]].map(([x, k]) => (
      <g key={x}>
        {[0, 1, 2, 3].map((i) => <rect key={i} x={x - 20 + (i % 2) * 24} y={830 - i * 52 - k * 10} width={240} height={50} rx={8} fill={["#8B3A34", "#B08A4A", T.teal, "#4B4E7A"][(i + k) % 4]} {...out} />)}
      </g>
    ))}
    {children}
  </Stage>
);

export const SleepBar: React.FC<{ step: number; modern?: boolean }> = ({ step, modern }) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const segs = modern
    ? [{ x: 520, w: 880, c: "#6E8FC0", t: "8 HOURS", s: 1 }]
    : [
        { x: 340, w: 480, c: T.teal, t: "FIRST SLEEP", s: 1 },
        { x: 820, w: 280, c: T.gold, t: "AWAKE", s: 2 },
        { x: 1100, w: 480, c: T.teal, t: "SECOND SLEEP", s: 3 },
      ];
  const k = (s: number) => (s < step ? 1 : s === step ? ease(f, 6, 30) : 0);
  const cur = segs.find((s) => s.s === step) ?? segs[segs.length - 1];
  const px = cur.x + cur.w * interpolate(f, [0, durationInFrames], [0.1, 0.92], clamp);
  return (
    <Board>
      <Txt x={960} y={850} size={84}>{modern ? "How we sleep now" : "A medieval night"}</Txt>
      <path d="M 220 520 A 740 360 0 0 1 1700 520" fill="none" stroke="#8A6A44" strokeWidth={6} strokeDasharray="18 16" opacity={0.6} />
      <rect x={200} y={500} width={1520} height={130} rx={65} fill="#D8C39A" {...out} />
      {segs.map((s) => (
        <g key={s.t}>
          <rect x={s.x} y={500} width={s.w * k(s.s)} height={130} fill={s.c} {...out} opacity={k(s.s) > 0 ? 1 : 0} />
          <Txt x={s.x + s.w / 2} y={586} size={s.w < 300 ? 54 : 58} fill={s.c === T.gold ? T.ink : T.cream} o={k(s.s) > 0.7 ? 1 : 0}>{s.t}</Txt>
        </g>
      ))}
      <Txt x={230} y={710} size={42} anchor="start">Dusk</Txt>
      <Txt x={960} y={710} size={42}>{modern ? "Midnight" : "Midnight – 2 a.m."}</Txt>
      <Txt x={1690} y={710} size={42} anchor="end">Dawn</Txt>
      <g transform={`translate(${px} ${(() => { const t = (px - 960) / 740; return 520 - 360 * Math.sqrt(Math.max(0, 1 - t * t)); })()})`}>
        <circle r={62} fill="#F6EFD2" {...out} />
        <circle cx={-16} cy={-12} r={11} fill="#DCD0A4" />
        <circle cx={20} cy={16} r={15} fill="#DCD0A4" />
      </g>
      <g transform={`translate(${cur.x + cur.w / 2} 450) scale(0.95)`}>
        <Head who={modern ? "modern" : "servant"} expr={cur.c === T.gold ? "ok" : "sleep"} talk={cur.c === T.gold} />
      </g>
    </Board>
  );
};

export const Thermostat: React.FC<View & { off?: boolean; mood?: Mood }> = ({ off, ...v }) => {
  const f = useCurrentFrame();
  const t = off ? "--" : String(19 + Math.min(2, Math.floor(f / 24)));
  return (
    <Stage mood={v.mood ?? "warm"} from={v.from} to={v.to} glow={off ? [] : [[960, 500, 560, "#FFB060", 0.35]]}>
      <rect width={1920} height={1080} fill="#E3CDB0" />
      {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={i * 150} y={0} width={70} height={1080} fill="#EAD8BE" />)}
      <circle cx={960} cy={480} r={300} fill="#F7F2E8" {...out} strokeWidth={12} />
      <circle cx={960} cy={480} r={240} fill="#2A2730" {...out} />
      {Array.from({ length: 25 }).map((_, i) => {
        const a = ((-210 + i * 10) * Math.PI) / 180;
        const on = !off && i < 14 + Math.min(6, f / 12);
        return <path key={i} d={`M ${960 + Math.cos(a) * 190} ${480 + Math.sin(a) * 190} L ${960 + Math.cos(a) * 222} ${480 + Math.sin(a) * 222}`} stroke={on ? "#FF9A4A" : "#565062"} strokeWidth={12} strokeLinecap="round" />;
      })}
      <Txt x={960} y={540} size={170} fill={off ? "#8A8494" : "#FFF"}>{t}{off ? "" : "°"}</Txt>
      <Txt x={960} y={630} size={44} fill={off ? "#8A8494" : "#FFB46A"}>{off ? "no signal" : "heating on"}</Txt>
    </Stage>
  );
};

/** Two-panel split. */
export const Split: React.FC<{ a: React.ReactNode; b: React.ReactNode; litA?: number; litB?: number }> = ({ a, b, litA = 0, litB = 0 }) => {
  const f = useCurrentFrame();
  const dim = (at: number) => 0.6 * (1 - ease(f, at, 8));
  return (
    <div style={{ position: "absolute", inset: 0, background: T.ink }}>
      {[a, b].map((c, i) => (
        <div key={i} style={{ position: "absolute", left: i ? 966 : 0, width: 954, top: 0, height: 1080, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: -483, width: 1920, height: 1080 }}>{c}</div>
          <div style={{ position: "absolute", inset: 0, background: `rgba(16,10,14,${dim(i ? litB : litA)})` }} />
        </div>
      ))}
      <div style={{ position: "absolute", left: 954, width: 12, top: 0, bottom: 0, background: T.paper }} />
    </div>
  );
};
