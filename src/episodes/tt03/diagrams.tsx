import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../theme";
import { Graded } from "../../cinematic/look";

const PAPER = "#F2E4C6";
const LINE = "#2A1E14";
const RED = "#C8553D";
const GOLD = "#E3A857";
const TEAL = "#2F6F6A";
const BLUE = "#3B7AA6";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Parchment-toned diagram board in TimeTales brand colours. */
export const Board: React.FC<{ children: React.ReactNode; title?: string; note?: string }> = ({ children, title, note }) => (
  <Graded grade="fresco" grain>
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, ${PAPER} 0%, #DEC99F 100%)` }} />
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: 49 }).map((_, i) => (
        <line key={`v${i}`} x1={i * 40} y1={0} x2={i * 40} y2={1080} stroke="#8A6A44" strokeOpacity={i % 5 === 0 ? 0.16 : 0.07} />
      ))}
      {Array.from({ length: 28 }).map((_, i) => (
        <line key={`h${i}`} x1={0} y1={i * 40} x2={1920} y2={i * 40} stroke="#8A6A44" strokeOpacity={i % 5 === 0 ? 0.16 : 0.07} />
      ))}
    </svg>
    {title ? <div style={{ position: "absolute", left: 90, top: 105, fontFamily: FONT.serif, fontWeight: 800, fontSize: 52, color: LINE }}>{title}</div> : null}
    {note ? <div style={{ position: "absolute", left: 94, top: 172, fontFamily: FONT.sans, fontWeight: 600, fontSize: 24, color: "#6E5338", fontStyle: "italic" }}>{note}</div> : null}
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      {children}
    </svg>
  </Graded>
);

/** 1. Windows comparison: Open shutters vs. Greased linen vs. 1245 Guildford royal glass. */
export const WindowComparison: React.FC = () => {
  const frame = useCurrentFrame();
  const s1 = interpolate(frame, [0, 20], [0, 1], clamp);
  const s2 = interpolate(frame, [25, 45], [0, 1], clamp);
  const s3 = interpolate(frame, [50, 70], [0, 1], clamp);

  const items = [
    { x: 240, title: "WOODEN SHUTTERS", sub: "Wind, rain & birds out — pitch dark when shut", color: "#7A5234", o: s1, badge: "COMMON" },
    { x: 780, title: "GREASED LINEN", sub: "Resin-dipped cloth — milky light, cold seeps in", color: GOLD, o: s2, badge: "MOST CASTLES" },
    { x: 1320, title: "GLAZED GLASS", sub: "Guildford Castle 1245 — written in royal accounts", color: TEAL, o: s3, badge: "ULTRA-LUXURY" },
  ];

  return (
    <Board title="MEDIEVAL CASTLE WINDOWS" note="Clear glass was so rare it went into the king's ledger">
      {items.map((it) => (
        <g key={it.title} opacity={it.o} transform={`translate(${it.x}, 270)`}>
          <rect x={0} y={0} width={360} height={470} rx={16} fill="#FFF7E6" stroke={LINE} strokeWidth={5} />
          <rect x={60} y={50} width={240} height={240} rx={10} fill={it.color} stroke={LINE} strokeWidth={5} />
          <line x1={180} y1={50} x2={180} y2={290} stroke={LINE} strokeWidth={4} />
          <line x1={60} y1={170} x2={300} y2={170} stroke={LINE} strokeWidth={4} />
          <rect x={85} y={310} width={190} height={36} rx={8} fill={it.color} />
          <text x={180} y={335} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={20} fill="#FFF">
            {it.badge}
          </text>
          <text x={180} y={385} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={26} fill={LINE}>
            {it.title}
          </text>
          <text x={180} y={425} textAnchor="middle" fontFamily={FONT.sans} fontWeight={600} fontSize={19} fill="#5C4838">
            {it.sub.slice(0, 32)}
          </text>
          <text x={180} y={450} textAnchor="middle" fontFamily={FONT.sans} fontWeight={600} fontSize={19} fill="#5C4838">
            {it.sub.slice(32)}
          </text>
        </g>
      ))}
    </Board>
  );
};

/** 2. Fireplace heat loss: Central smoke pit vs. Wall chimney sucking warm air out. */
export const FireplaceDiagram: React.FC = () => {
  const frame = useCurrentFrame();
  const rise = (frame * 3) % 160;
  return (
    <Board title="WHY CASTLE FIRES FAILED" note="Most warm air escaped straight up the chimney">
      {/* Left: Central pit */}
      <g transform="translate(180, 260)">
        <rect x={0} y={0} width={700} height={540} rx={16} fill="#FFF7E6" stroke={LINE} strokeWidth={5} />
        <text x={350} y={55} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={30} fill={LINE}>
          EARLY: CENTRAL FIRE PIT
        </text>
        <rect x={80} y={100} width={540} height={340} fill="none" stroke={LINE} strokeWidth={6} />
        <rect x={300} y={90} width={100} height={20} fill={PAPER} />
        <polygon points="310,435 350,360 390,435" fill={RED} />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={350 + (i - 1) * 45} cy={310 - ((rise + i * 50) % 180)} r={22} fill="#6E655E" opacity={0.45} />
        ))}
        <text x={350} y={495} textAnchor="middle" fontFamily={FONT.sans} fontWeight={700} fontSize={24} fill={RED}>
          Choking smoke · Cold side rooms
        </text>
      </g>

      {/* Right: Wall hearth + hood */}
      <g transform="translate(1040, 260)">
        <rect x={0} y={0} width={700} height={540} rx={16} fill="#FFF7E6" stroke={LINE} strokeWidth={5} />
        <text x={350} y={55} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={30} fill={LINE}>
          LATER: WALL HEARTH + HOOD
        </text>
        <rect x={80} y={100} width={540} height={340} fill="none" stroke={LINE} strokeWidth={6} />
        <polygon points="100,260 220,260 190,100 100,100" fill="#9E9488" stroke={LINE} strokeWidth={4} />
        <polygon points="120,435 155,365 190,435" fill={GOLD} />
        {/* Warm air arrow shooting up flue */}
        <path d={`M 155 ${330 - rise * 0.8} L 155 ${170 - rise * 0.8}`} stroke={RED} strokeWidth={7} strokeLinecap="round" />
        {/* Cold draft under door */}
        <path d="M 620 415 L 400 415" stroke={BLUE} strokeWidth={7} strokeDasharray="16 12" />
        <text x={350} y={495} textAnchor="middle" fontFamily={FONT.sans} fontWeight={700} fontSize={24} fill={TEAL}>
          Clearer air — but heat escapes up the flue
        </text>
      </g>
    </Board>
  );
};

/** 3. Tapestry + Curtained Bed-Tent thermal insulation cutaway. */
export const TapestryAndBedDiagram: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = interpolate(Math.sin(frame * 0.1), [-1, 1], [0.4, 0.85]);
  return (
    <Board title="LAYERED INSULATION" note="Dead air gaps trapped heat where stone stole it">
      {/* Left: Tapestry air gap */}
      <g transform="translate(170, 260)">
        <rect x={0} y={0} width={680} height={540} rx={16} fill="#FFF7E6" stroke={LINE} strokeWidth={5} />
        <text x={340} y={55} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={30} fill={LINE}>
          WALL TAPESTRY = INSULATION
        </text>
        <rect x={110} y={120} width={90} height={310} fill="#5C6270" stroke={LINE} strokeWidth={5} />
        <text x={155} y={465} textAnchor="middle" fontFamily={FONT.sans} fontWeight={700} fontSize={20} fill={BLUE}>
          FREEZING STONE
        </text>
        {/* Air gap */}
        <rect x={200} y={120} width={65} height={310} fill="#E9DFC8" stroke={LINE} strokeDasharray="8 8" strokeWidth={3} />
        <text x={232} y={280} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={18} fill={TEAL} transform="rotate(-90 232 280)">
          TRAPPED AIR GAP
        </text>
        {/* Tapestry */}
        <rect x={265} y={120} width={35} height={310} fill={RED} stroke={LINE} strokeWidth={5} />
        <text x={450} y={260} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={26} fill={LINE}>
          Packed &amp; moved
        </text>
        <text x={450} y={298} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={26} fill={LINE}>
          castle to castle!
        </text>
      </g>

      {/* Right: Curtained Bed-Tent */}
      <g transform="translate(950, 260)">
        <rect x={0} y={0} width={800} height={540} rx={16} fill="#FFF7E6" stroke={LINE} strokeWidth={5} />
        <text x={400} y={55} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={30} fill={LINE}>
          THE 4-POSTER BED-TENT
        </text>
        <rect x={160} y={130} width={480} height={310} fill="#FFAD5C" opacity={pulse * 0.45} stroke={LINE} strokeWidth={6} />
        <rect x={160} y={130} width={50} height={310} fill={RED} stroke={LINE} strokeWidth={4} />
        <rect x={590} y={130} width={50} height={310} fill={RED} stroke={LINE} strokeWidth={4} />
        <rect x={160} y={110} width={480} height={28} fill="#5A3B24" stroke={LINE} strokeWidth={4} />
        <text x={400} y={290} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={30} fill={LINE}>
          2m WARM CABIN
        </text>
        <text x={400} y={335} textAnchor="middle" fontFamily={FONT.sans} fontWeight={700} fontSize={22} fill={RED}>
          Body heat warms trapped air fast
        </text>
        <text x={400} y={495} textAnchor="middle" fontFamily={FONT.sans} fontWeight={700} fontSize={24} fill={TEAL}>
          A tiny insulated room inside a freezing hall
        </text>
      </g>
    </Board>
  );
};

/** 4. Roger Ekirch's Segmented Sleep Timeline (First Sleep -> 2 AM Fire Watch -> Second Sleep). */
export const SegmentedSleepDiagram: React.FC = () => {
  const frame = useCurrentFrame();
  const sweep = interpolate(frame, [0, 90], [0, 1], clamp);
  return (
    <Board title="THE 2:00 A.M. SECRET: SEGMENTED SLEEP" note="Roger Ekirch found 500+ historical references to 'first sleep' and 'second sleep'">
      <g transform="translate(150, 320)">
        {/* Timeline track */}
        <rect x={0} y={160} width={1620} height={44} rx={22} fill="#E2D2B2" stroke={LINE} strokeWidth={5} />
        {/* First sleep */}
        <rect x={0} y={160} width={600 * Math.min(1, sweep * 2.2)} height={44} rx={22} fill={TEAL} />
        {/* 2 AM fire watch */}
        {sweep > 0.45 ? <rect x={600} y={160} width={340 * Math.min(1, (sweep - 0.45) * 3)} height={44} fill={RED} /> : null}
        {/* Second sleep */}
        {sweep > 0.72 ? <rect x={940} y={160} width={680 * Math.min(1, (sweep - 0.72) * 3.6)} height={44} rx={22} fill={TEAL} /> : null}

        {/* Labels */}
        <text x={300} y={115} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={34} fill={TEAL}>
          FIRST SLEEP
        </text>
        <text x={300} y={265} textAnchor="middle" fontFamily={FONT.sans} fontWeight={700} fontSize={24} fill={LINE}>
          ~9:00 PM – 1:30 AM
        </text>

        <text x={770} y={95} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={36} fill={RED}>
          FEED THE FIRE
        </text>
        <text x={770} y={265} textAnchor="middle" fontFamily={FONT.sans} fontWeight={700} fontSize={24} fill={RED}>
          ~1:30 AM – 2:30 AM
        </text>

        <text x={1280} y={115} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={34} fill={TEAL}>
          SECOND SLEEP
        </text>
        <text x={1280} y={265} textAnchor="middle" fontFamily={FONT.sans} fontWeight={700} fontSize={24} fill={LINE}>
          ~2:30 AM – DAWN
        </text>
      </g>
    </Board>
  );
};

/** 5. Body Heat Radiator: Sleeping alone vs. 4 people sharing a bed. */
export const BodyHeatDiagram: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.6 + Math.sin(frame * 0.14) * 0.3;
  return (
    <Board title="WHY PEOPLE SHARED BEDS" note="In a freezing castle, another human body was a free radiator">
      {/* Left: Alone */}
      <g transform="translate(200, 270)">
        <rect x={0} y={0} width={660} height={520} rx={16} fill="#FFF7E6" stroke={LINE} strokeWidth={5} />
        <text x={330} y={58} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={30} fill={BLUE}>
          SLEEPING ALONE
        </text>
        <rect x={120} y={240} width={420} height={140} rx={18} fill="#D5E3EE" stroke={LINE} strokeWidth={5} />
        <circle cx={330} cy={220} r={42} fill="#E7BE96" stroke={LINE} strokeWidth={5} />
        <text x={330} y={455} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={26} fill={BLUE}>
          Cold air steals warmth fast
        </text>
      </g>

      {/* Right: Shared bed */}
      <g transform="translate(1060, 270)">
        <rect x={0} y={0} width={660} height={520} rx={16} fill="#FFF7E6" stroke={LINE} strokeWidth={5} />
        <text x={330} y={58} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={30} fill={RED}>
          4 BODIES IN ONE BED
        </text>
        <circle cx={330} cy={290} r={175} fill="#FF9844" opacity={0.22 * pulse} />
        <rect x={90} y={240} width={480} height={140} rx={18} fill={RED} stroke={LINE} strokeWidth={5} />
        {[170, 275, 385, 490].map((cx) => (
          <circle key={cx} cx={cx} cy={220} r={38} fill="#E7BE96" stroke={LINE} strokeWidth={5} />
        ))}
        <text x={330} y={455} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={26} fill={RED}>
          4× body heat trapped under one quilt
        </text>
      </g>
    </Board>
  );
};

/** 6. Modern Thermostat vs. 1300 2:00 AM Servant Watch. */
export const ThermostatVsServantDiagram: React.FC = () => {
  return (
    <Board title="THEN VS. NOW" note="What happens automatically at 2:00 a.m. today vs. 1300">
      <g transform="translate(200, 270)">
        <rect x={0} y={0} width={660} height={520} rx={16} fill="#FFF7E6" stroke={LINE} strokeWidth={5} />
        <text x={330} y={62} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={32} fill={TEAL}>
          TODAY: THERMOSTAT
        </text>
        <circle cx={330} cy={260} r={120} fill="#E8F4F2" stroke={TEAL} strokeWidth={10} />
        <text x={330} y={280} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={68} fill={TEAL}>
          20°C
        </text>
        <text x={330} y={455} textAnchor="middle" fontFamily={FONT.sans} fontWeight={700} fontSize={24} fill={LINE}>
          Silent automatic heat all night
        </text>
      </g>

      <g transform="translate(1060, 270)">
        <rect x={0} y={0} width={660} height={520} rx={16} fill="#FFF7E6" stroke={LINE} strokeWidth={5} />
        <text x={330} y={62} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={32} fill={RED}>
          1300: 2:00 A.M. WATCH
        </text>
        <circle cx={330} cy={260} r={120} fill="#FCE6DC" stroke={RED} strokeWidth={10} />
        <text x={330} y={278} textAnchor="middle" fontFamily={FONT.sans} fontWeight={800} fontSize={54} fill={RED}>
          02:00
        </text>
        <text x={330} y={455} textAnchor="middle" fontFamily={FONT.sans} fontWeight={700} fontSize={24} fill={LINE}>
          Shivering servant feeds embers by hand
        </text>
      </g>
    </Board>
  );
};

