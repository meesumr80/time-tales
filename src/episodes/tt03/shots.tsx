import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Camera, Graded, Layer } from "../../cinematic/look";
import { ToonCharacter } from "../../cinematic/toon/Toon";
import { FONT } from "../../theme";

const STONE_DARK = "#2B2D38";
const STONE_MID = "#474A59";
const STONE_LIGHT = "#666A7A";
const WOOD = "#5A3B24";
const WOOD_DARK = "#3A2516";
const GOLD = "#E3A857";
const TERRACOTTA = "#C8553D";

const Snowflakes: React.FC<{ count?: number; speed?: number }> = ({ count = 36, speed = 2.5 }) => {
  const frame = useCurrentFrame();
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {Array.from({ length: count }).map((_, i) => {
        const sx = ((i * 173 + frame * (speed * 0.9 + (i % 3) * 0.4)) % 2020) - 50;
        const sy = ((i * 97 + frame * (speed * 1.1 + (i % 4) * 0.3)) % 1140) - 30;
        const r = 3 + (i % 4) * 1.5;
        return <circle key={i} cx={sx} cy={sy} r={r} fill="#EEF6FF" opacity={0.45 + (i % 3) * 0.15} />;
      })}
    </svg>
  );
};

/** 1. Modern warm bedroom vs. cold castle dissolve. */
export const ModernBedroomShot: React.FC = () => {
  const frame = useCurrentFrame();
  const glow = 0.85 + Math.sin(frame * 0.08) * 0.1;
  return (
    <Graded grade="candle">
      <Camera panX={[-20, 20]} zoom={[1.0, 1.05]} dur={180}>
        <Layer depth={0.2}>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #3A2A20 0%, #241914 100%)" }} />
          {/* Warm radiator + window with glass */}
          <svg width={1920} height={1080}>
            <rect x={1260} y={180} width={340} height={360} rx={8} fill="#1B2840" stroke="#7A5A42" strokeWidth={14} />
            <line x1={1430} y1={180} x2={1430} y2={540} stroke="#7A5A42" strokeWidth={10} />
            <line x1={1260} y1={360} x2={1600} y2={360} stroke="#7A5A42" strokeWidth={10} />
            {/* Radiator */}
            <rect x={1270} y={620} width={320} height={150} rx={10} fill="#D8D4CC" stroke="#2A1E14" strokeWidth={5} />
            {Array.from({ length: 10 }).map((_, i) => (
              <rect key={i} x={1290 + i * 28} y={635} width={14} height={120} rx={4} fill="#BFB9AE" />
            ))}
            <circle cx={1430} cy={695} r={140} fill="#FF9F4A" opacity={0.14 * glow} />
          </svg>
        </Layer>
        <Layer depth={0.6}>
          <svg width={1920} height={1080}>
            {/* Floor */}
            <rect x={0} y={820} width={1920} height={260} fill="#4D3525" />
            {/* Cosy modern bed */}
            <rect x={300} y={630} width={760} height={220} rx={16} fill="#6E4730" stroke="#2A1E14" strokeWidth={6} />
            <rect x={320} y={530} width={70} height={320} rx={10} fill="#5A3824" stroke="#2A1E14" strokeWidth={6} />
            <rect x={390} y={615} width={640} height={110} rx={26} fill={TERRACOTTA} stroke="#2A1E14" strokeWidth={6} />
            <ellipse cx={455} cy={610} rx={65} ry={34} fill="#F5EFE2" stroke="#2A1E14" strokeWidth={5} />
            {/* Warm bedside lamp */}
            <rect x={180} y={690} width={100} height={160} fill="#5A3824" stroke="#2A1E14" strokeWidth={5} />
            <polygon points="195,580 265,580 285,640 175,640" fill={GOLD} stroke="#2A1E14" strokeWidth={5} />
            <rect x={224} y={640} width={12} height={50} fill="#2A1E14" />
            <circle cx={230} cy={610} r={190} fill="#FFC66D" opacity={0.22 * glow} />
          </svg>
        </Layer>
      </Camera>
    </Graded>
  );
};

/** 2. Freezing stone castle bedroom (Jan 1300) with snow blowing through an unglazed window. */
export const CastleColdBedroomShot: React.FC = () => {
  const frame = useCurrentFrame();
  const shutterAngle = Math.sin(frame * 0.14) * 4;
  return (
    <Graded grade="winter">
      <Camera panX={[15, -25]} zoom={[1.02, 1.08]} dur={240}>
        <Layer depth={0.2}>
          <AbsoluteFill style={{ background: `linear-gradient(180deg, ${STONE_DARK} 0%, #171923 100%)` }} />
          {/* Stone blocks background */}
          <svg width={1920} height={1080}>
            {Array.from({ length: 8 }).map((_, row) =>
              Array.from({ length: 10 }).map((_, col) => (
                <rect
                  key={`${row}-${col}`}
                  x={col * 210 + (row % 2 ? -90 : 0)}
                  y={row * 110}
                  width={202}
                  height={102}
                  rx={4}
                  fill={STONE_MID}
                  opacity={0.35 + ((row + col) % 3) * 0.08}
                  stroke="#1B1D26"
                  strokeWidth={4}
                />
              )),
            )}
            {/* Unglazed arched stone window */}
            <path d="M 1220 560 L 1220 270 Q 1370 140 1520 270 L 1520 560 Z" fill="#131E33" stroke="#1B1D26" strokeWidth={16} />
            {/* Swinging wooden shutter */}
            <g transform={`translate(1220, 270) rotate(${shutterAngle})`}>
              <rect x={-95} y={0} width={95} height={290} fill={WOOD} stroke="#1B1D26" strokeWidth={6} />
            </g>
            {/* Draft lines */}
            {[0, 1, 2].map((i) => {
              const dx = ((frame * 9 + i * 160) % 520);
              return (
                <path
                  key={i}
                  d={`M ${1420 - dx} ${340 + i * 65} Q ${1320 - dx} ${315 + i * 65} ${1220 - dx} ${350 + i * 65}`}
                  stroke="#CFE6FF"
                  strokeWidth={5}
                  strokeLinecap="round"
                  fill="none"
                  opacity={0.55 - dx / 950}
                />
              );
            })}
          </svg>
        </Layer>
        <Layer depth={0.55}>
          <Snowflakes count={40} speed={3.2} />
          <svg width={1920} height={1080}>
            {/* Flagstone floor */}
            <rect x={0} y={840} width={1920} height={240} fill="#343744" stroke="#1B1D26" strokeWidth={5} />
            {/* Simple timber bed + shivering figure */}
            <rect x={280} y={660} width={680} height={200} rx={8} fill={WOOD_DARK} stroke="#1B1D26" strokeWidth={6} />
            <rect x={310} y={625} width={620} height={105} rx={22} fill="#5E6E82" stroke="#1B1D26" strokeWidth={6} />
            {/* Ice pitcher on stool */}
            <rect x={1020} y={720} width={110} height={140} fill={WOOD} stroke="#1B1D26" strokeWidth={5} />
            <path d="M 1055 720 L 1045 640 L 1105 640 L 1095 720 Z" fill="#9BB6CE" stroke="#1B1D26" strokeWidth={5} />
            <ellipse cx={1075} cy={640} rx={30} ry={7} fill="#E6F4FF" />
          </svg>
          <ToonCharacter x={220} y={860} height={330} costume="surgeon" hair="short" pose="stand" face="worried" />
        </Layer>
      </Camera>
    </Graded>
  );
};

/** 3. Great Hall communal sleeping: central fire pit + people huddled near the hearth. */
export const GreatHallShot: React.FC = () => {
  const frame = useCurrentFrame();
  const flicker = 0.88 + Math.sin(frame * 0.23) * 0.12;
  return (
    <Graded grade="candle">
      <Camera panX={[-30, 30]} zoom={[1.0, 1.06]} dur={260}>
        <Layer depth={0.2}>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #271E1C 0%, #161112 100%)" }} />
          <svg width={1920} height={1080}>
            {/* Arched stone beams */}
            {[280, 760, 1240, 1680].map((x) => (
              <rect key={x} x={x} y={0} width={58} height={850} fill="#362C2B" stroke="#181214" strokeWidth={5} />
            ))}
            {/* Hanging tapestry on far wall */}
            <rect x={440} y={170} width={280} height={380} fill="#8D3B2E" stroke="#181214" strokeWidth={6} />
            <rect x={470} y={200} width={220} height={320} fill="none" stroke={GOLD} strokeWidth={5} />
            <rect x={1340} y={170} width={280} height={380} fill="#2F6F6A" stroke="#181214" strokeWidth={6} />
            <rect x={1370} y={200} width={220} height={320} fill="none" stroke={GOLD} strokeWidth={5} />
          </svg>
        </Layer>
        <Layer depth={0.6}>
          <svg width={1920} height={1080}>
            <rect x={0} y={820} width={1920} height={260} fill="#463529" />
            {/* Straw & rushes on floor */}
            {Array.from({ length: 24 }).map((_, i) => (
              <line key={i} x1={120 + i * 74} y1={845 + (i % 3) * 14} x2={165 + i * 74} y2={852 + (i % 2) * 12} stroke="#C7A667" strokeWidth={6} strokeLinecap="round" opacity={0.65} />
            ))}
            {/* Central fire pit */}
            <ellipse cx={960} cy={860} rx={155} ry={40} fill="#2B2424" stroke="#181214" strokeWidth={6} />
            <circle cx={960} cy={780} r={240 * flicker} fill="#FF9238" opacity={0.22} />
            <path d={`M 910 845 Q 935 ${705 - flicker * 25} 960 760 Q 985 ${680 - flicker * 30} 1010 845 Z`} fill="#FF7B29" stroke="#2A1E14" strokeWidth={4} />
            <path d={`M 932 845 Q 960 ${745 - flicker * 18} 988 845 Z`} fill="#FFD45E" />
            {/* Rising smoke */}
            {[0, 1, 2, 3].map((i) => {
              const sy = 670 - ((frame * 2.2 + i * 140) % 580);
              const sx = 960 + Math.sin(frame * 0.05 + i) * 35;
              return <circle key={i} cx={sx} cy={sy} r={28 + i * 10} fill="#9B9290" opacity={0.22} />;
            })}
          </svg>
          <ToonCharacter x={650} y={850} height={300} costume="romanWorker" hair="short" pose="sit" face="neutral" />
          <ToonCharacter x={1270} y={850} height={300} costume="roman" hair="old" pose="sit" face="worried" facing={-1} />
        </Layer>
      </Camera>
    </Graded>
  );
};

/** 4. Curtained 4-poster bed-tent inside a dark stone chamber. */
export const FourPosterBedShot: React.FC = () => {
  const frame = useCurrentFrame();
  const warmPulse = 0.8 + Math.sin(frame * 0.09) * 0.12;
  return (
    <Graded grade="candle">
      <Camera panX={[-15, 25]} zoom={[1.0, 1.07]} dur={220}>
        <Layer depth={0.25}>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #22232D 0%, #15161D 100%)" }} />
          {/* Tapestry on stone wall */}
          <svg width={1920} height={1080}>
            <rect x={160} y={140} width={340} height={470} fill="#7A342B" stroke="#181214" strokeWidth={6} />
            <rect x={190} y={170} width={280} height={410} fill="none" stroke={GOLD} strokeWidth={5} />
          </svg>
        </Layer>
        <Layer depth={0.6}>
          <svg width={1920} height={1080}>
            <rect x={0} y={840} width={1920} height={240} fill="#3C2B20" />
            {/* 4-poster tester bed */}
            <rect x={540} y={240} width={840} height={58} rx={8} fill={WOOD} stroke="#181214" strokeWidth={7} />
            <rect x={555} y={260} width={32} height={600} fill={WOOD_DARK} stroke="#181214" strokeWidth={6} />
            <rect x={1335} y={260} width={32} height={600} fill={WOOD_DARK} stroke="#181214" strokeWidth={6} />
            {/* Warm glowing interior */}
            <rect x={587} y={298} width={748} height={430} fill="#FF9C47" opacity={0.22 * warmPulse} />
            {/* Heavy wool curtains partially drawn */}
            <path d="M 587 298 L 760 298 L 725 740 L 587 740 Z" fill={TERRACOTTA} stroke="#181214" strokeWidth={6} />
            <path d="M 1160 298 L 1335 298 L 1335 740 L 1195 740 Z" fill={TERRACOTTA} stroke="#181214" strokeWidth={6} />
            {/* Feather mattress & blanket */}
            <rect x={587} y={660} width={748} height={120} rx={12} fill="#6E442A" stroke="#181214" strokeWidth={6} />
            <rect x={610} y={620} width={700} height={75} rx={22} fill="#E3A857" stroke="#181214" strokeWidth={5} />
          </svg>
          <ToonCharacter x={1510} y={860} height={320} costume="senator" hair="old" pose="point" face="smile" facing={-1} />
        </Layer>
      </Camera>
    </Graded>
  );
};

/** 5. Dark hall at 2 a.m.: servant waking up to poke embers and add a fresh log. */
export const TwoAMWatchShot: React.FC = () => {
  const frame = useCurrentFrame();
  const ember = 0.7 + Math.sin(frame * 0.25) * 0.25;
  const poke = Math.sin(frame * 0.12) * 14;
  return (
    <Graded grade="night">
      <Camera panX={[-20, 20]} zoom={[1.02, 1.08]} dur={240}>
        <Layer depth={0.2}>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #101524 0%, #090C16 100%)" }} />
          {/* Moonlit arrow-slit window */}
          <svg width={1920} height={1080}>
            <rect x={1480} y={180} width={68} height={320} rx={34} fill="#365585" stroke="#0C0F18" strokeWidth={12} />
            <circle cx={1514} cy={240} r={20} fill="#EBF4FF" opacity={0.85} />
          </svg>
        </Layer>
        <Layer depth={0.6}>
          <svg width={1920} height={1080}>
            <rect x={0} y={830} width={1920} height={250} fill="#1E202B" />
            {/* Hooded stone fireplace */}
            <polygon points="340,220 760,220 820,560 280,560" fill="#323544" stroke="#0C0F18" strokeWidth={7} />
            <rect x={310} y={560} width={480} height={290} fill="#242733" stroke="#0C0F18" strokeWidth={7} />
            <rect x={390} y={620} width={320} height={230} fill="#120F14" stroke="#0C0F18" strokeWidth={6} />
            {/* Glowing embers + fresh flame */}
            <circle cx={550} cy={790} r={190 * ember} fill="#FF7B29" opacity={0.28} />
            <ellipse cx={550} cy={820} rx={110} ry={22} fill="#FF5A1F" opacity={ember} />
            <path d={`M 515 820 Q 550 ${720 - ember * 20} 585 820 Z`} fill="#FFAE3D" />
            {/* Iron poker */}
            <line x1={650} y1={770 + poke} x2={870} y2={670} stroke="#8B909E" strokeWidth={9} strokeLinecap="round" />
            {/* Sleeping figures bundled near the hearth */}
            <ellipse cx={1140} cy={815} rx={120} ry={40} fill="#465169" stroke="#0C0F18" strokeWidth={5} />
            <ellipse cx={1420} cy={825} rx={130} ry={40} fill="#394459" stroke="#0C0F18" strokeWidth={5} />
          </svg>
          <ToonCharacter x={920} y={850} height={320} costume="romanWorker" hair="short" pose="hold" face="raised" facing={-1} />
          <div
            style={{
              position: "absolute",
              right: 120,
              top: 120,
              fontFamily: FONT.sans,
              fontWeight: 800,
              fontSize: 56,
              color: "#E3A857",
              letterSpacing: 3,
              background: "rgba(12,15,24,0.75)",
              padding: "12px 28px",
              borderRadius: 12,
              border: "3px solid #E3A857",
            }}
          >
            02:00 AM
          </div>
        </Layer>
      </Camera>
    </Graded>
  );
};

/** 6. Close-up of an unglazed shuttered window with resin-dipped linen / willow lattice. */
export const WindowCloseupShot: React.FC = () => {
  const frame = useCurrentFrame();
  const rattle = Math.sin(frame * 0.35) * 3;
  return (
    <Graded grade="winter">
      <Camera panX={[-12, 12]} zoom={[1.05, 1.12]} dur={120}>
        <Layer depth={0.3}>
          <AbsoluteFill style={{ background: "#232631" }} />
          <svg width={1920} height={1080}>
            {/* Thick stone arch */}
            <rect x={420} y={140} width={1080} height={760} rx={36} fill="#181F30" stroke="#14161D" strokeWidth={24} />
            {/* Greased linen pane */}
            <rect x={470} y={185} width={470} height={670} fill="#9AA08C" opacity={0.78} stroke="#2A1E14" strokeWidth={8} />
            {/* Willow lattice */}
            {Array.from({ length: 7 }).map((_, i) => (
              <line key={`v${i}`} x1={1000 + i * 75} y1={185} x2={1000 + i * 75} y2={855} stroke="#5A3B24" strokeWidth={10} />
            ))}
            {Array.from({ length: 8 }).map((_, i) => (
              <line key={`h${i}`} x1={960} y1={210 + i * 85} x2={1470} y2={210 + i * 85} stroke="#5A3B24" strokeWidth={10} />
            ))}
            {/* Rattling shutter edge */}
            <rect x={430 + rattle} y={185} width={50} height={670} fill={WOOD} stroke="#14161D" strokeWidth={6} />
          </svg>
        </Layer>
      </Camera>
    </Graded>
  );
};

/** 7. Shared bed / crowded hall floor close-up. */
export const SharedBedShot: React.FC = () => {
  return (
    <Graded grade="candle">
      <Camera panX={[-18, 18]} zoom={[1.02, 1.09]} dur={130}>
        <Layer depth={0.4}>
          <AbsoluteFill style={{ background: "#1E1614" }} />
          <svg width={1920} height={1080}>
            <rect x={0} y={760} width={1920} height={320} fill="#3F2E22" />
            {/* Wide shared straw mattress */}
            <rect x={240} y={560} width={1440} height={240} rx={24} fill="#7B5636" stroke="#181214" strokeWidth={8} />
            <rect x={280} y={590} width={1360} height={160} rx={20} fill="#A34836" stroke="#181214" strokeWidth={6} />
            {/* 4 bundled sleepers sharing warmth */}
            {[450, 770, 1090, 1410].map((cx, i) => (
              <g key={i}>
                <circle cx={cx} cy={540} r={54} fill="#E7BE96" stroke="#181214" strokeWidth={6} />
                <path d={`M ${cx - 56} 532 Q ${cx} 455 ${cx + 56} 532 Z`} fill={i % 2 === 0 ? "#2F6F6A" : "#C8553D"} stroke="#181214" strokeWidth={5} />
              </g>
            ))}
          </svg>
        </Layer>
      </Camera>
    </Graded>
  );
};

/** 8. Portable household: packing tapestries, chests & beds onto a wagon. */
export const TapestryPackShot: React.FC = () => {
  const frame = useCurrentFrame();
  const roll = Math.sin(frame * 0.08) * 6;
  return (
    <Graded grade="golden">
      <Camera panX={[-20, 20]} zoom={[1.0, 1.06]} dur={130}>
        <Layer depth={0.4}>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #526378 0%, #7C8A98 62%, #4B4134 62%, #362E24 100%)" }} />
          <svg width={1920} height={1080}>
            {/* Wooden wagon */}
            <rect x={480} y={500} width={860} height={220} rx={10} fill={WOOD} stroke="#181214" strokeWidth={8} />
            <circle cx={650} cy={760} r={110} fill="#462C1A" stroke="#181214" strokeWidth={10} />
            <circle cx={1180} cy={760} r={110} fill="#462C1A" stroke="#181214" strokeWidth={10} />
            {/* Rolled tapestries, chests & candlesticks */}
            <rect x={540} y={400 + roll} width={340} height={110} rx={45} fill={TERRACOTTA} stroke="#181214" strokeWidth={6} />
            <rect x={920} y={420} width={280} height={100} rx={12} fill={GOLD} stroke="#181214" strokeWidth={6} />
            <rect x={600} y={320} width={240} height={90} rx={36} fill="#2F6F6A" stroke="#181214" strokeWidth={6} />
          </svg>
          <ToonCharacter x={1470} y={840} height={310} costume="romanWorker" hair="short" pose="walk" face="neutral" facing={-1} />
        </Layer>
      </Camera>
    </Graded>
  );
};

/** 9. Moveable charcoal brazier glowing in a cold chamber. */
export const BrazierShot: React.FC = () => {
  const frame = useCurrentFrame();
  const glow = 0.75 + Math.sin(frame * 0.22) * 0.2;
  return (
    <Graded grade="candle">
      <Camera panX={[-15, 15]} zoom={[1.04, 1.11]} dur={120}>
        <Layer depth={0.4}>
          <AbsoluteFill style={{ background: "#1B1A22" }} />
          <svg width={1920} height={1080}>
            <rect x={0} y={820} width={1920} height={260} fill="#2C2830" />
            {/* Iron brazier stand */}
            <line x1={820} y1={840} x2={900} y2={560} stroke="#4C505E" strokeWidth={16} strokeLinecap="round" />
            <line x1={1100} y1={840} x2={1020} y2={560} stroke="#4C505E" strokeWidth={16} strokeLinecap="round" />
            <line x1={960} y1={840} x2={960} y2={560} stroke="#4C505E" strokeWidth={16} strokeLinecap="round" />
            <path d="M 760 520 L 1160 520 L 1100 620 L 820 620 Z" fill="#323642" stroke="#14161D" strokeWidth={7} />
            {/* Glowing coals */}
            <ellipse cx={960} cy={520} rx={170} ry={34} fill="#FF5E24" opacity={glow} />
            <circle cx={960} cy={490} r={240 * glow} fill="#FF7B29" opacity={0.22} />
            {/* Faint rising fume wisps */}
            {[0, 1, 2].map((i) => (
              <path
                key={i}
                d={`M ${880 + i * 80} ${460 - ((frame * 2 + i * 70) % 240)} Q ${910 + i * 80} ${390 - ((frame * 2 + i * 70) % 240)} ${870 + i * 80} ${320 - ((frame * 2 + i * 70) % 240)}`}
                stroke="#B8BCC8"
                strokeWidth={5}
                fill="none"
                opacity={0.28}
              />
            ))}
          </svg>
        </Layer>
      </Camera>
    </Graded>
  );
};

/** 10. Snowy medieval castle exterior at winter night with battlements & torchlight. */
export const CastleExteriorSnowShot: React.FC = () => {
  const frame = useCurrentFrame();
  const torch = 0.75 + Math.sin(frame * 0.25) * 0.2;
  return (
    <Graded grade="winter">
      <Camera panX={[-25, 25]} zoom={[1.0, 1.07]} dur={150}>
        <Layer depth={0.2}>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #111A2E 0%, #243452 60%, #D9E5F2 60%, #B8C9DC 100%)" }} />
          <svg width={1920} height={1080}>
            {/* Full moon */}
            <circle cx={1540} cy={210} r={75} fill="#EEF6FF" opacity={0.9} />
            {/* Castle keep & towers */}
            <rect x={540} y={240} width={840} height={460} fill="#363B4A" stroke="#161922" strokeWidth={8} />
            <rect x={440} y={180} width={170} height={520} fill="#2D3140" stroke="#161922" strokeWidth={8} />
            <rect x={1310} y={180} width={170} height={520} fill="#2D3140" stroke="#161922" strokeWidth={8} />
            {/* Battlements */}
            {[440, 500, 560, 660, 740, 820, 900, 980, 1060, 1140, 1220, 1310, 1370, 1430].map((x) => (
              <rect key={x} x={x} y={x < 620 || x > 1300 ? 145 : 205} width={44} height={38} fill="#363B4A" stroke="#161922" strokeWidth={6} />
            ))}
            {/* Tiny dark arrow-slits & one warm torchlit window */}
            <rect x={515} y={320} width={22} height={90} rx={10} fill="#141824" />
            <rect x={1385} y={320} width={22} height={90} rx={10} fill="#141824" />
            <rect x={920} y={360} width={80} height={110} rx={36} fill="#FFAE47" opacity={0.85 * torch} stroke="#161922" strokeWidth={6} />
            <circle cx={960} cy={415} r={140 * torch} fill="#FF9E3D" opacity={0.22} />
            {/* Snow drifts */}
            <path d="M 0 680 Q 480 630 960 690 Q 1440 730 1920 670 L 1920 1080 L 0 1080 Z" fill="#E6F0FA" stroke="#8FA5BC" strokeWidth={4} />
          </svg>
        </Layer>
        <Layer depth={0.7}>
          <Snowflakes count={55} speed={3.4} />
        </Layer>
      </Camera>
    </Graded>
  );
};

/** 11. Guildford Castle 1245 royal glazed casement window with leaded diamond glass. */
export const GuildfordGlassShot: React.FC = () => {
  const frame = useCurrentFrame();
  const shimmer = 0.65 + Math.sin(frame * 0.1) * 0.2;
  return (
    <Graded grade="golden">
      <Camera panX={[-15, 15]} zoom={[1.02, 1.08]} dur={140}>
        <Layer depth={0.35}>
          <AbsoluteFill style={{ background: "#2F2724" }} />
          <svg width={1920} height={1080}>
            {/* Stone frame */}
            <rect x={480} y={130} width={960} height={780} rx={40} fill="#7CA7BF" stroke="#1E1A18" strokeWidth={22} />
            {/* Diamond leaded glass lattice */}
            {Array.from({ length: 12 }).map((_, i) => (
              <g key={i} stroke="#363230" strokeWidth={5} opacity={0.75}>
                <line x1={480 + i * 90} y1={130} x2={480} y2={130 + i * 90} />
                <line x1={1440 - i * 90} y1={130} x2={1440} y2={130 + i * 90} />
                <line x1={480 + i * 90} y1={910} x2={1440} y2={130 + i * 90} />
                <line x1={1440 - i * 90} y1={910} x2={480} y2={130 + i * 90} />
              </g>
            ))}
            {/* Sunlight glint on real glass */}
            <polygon points="620,180 790,180 650,860 540,860" fill="#FFF8E2" opacity={0.28 * shimmer} />
            {/* Internal wooden shutters folded open */}
            <rect x={370} y={150} width={110} height={740} fill={WOOD} stroke="#1E1A18" strokeWidth={7} />
            <rect x={1440} y={150} width={110} height={740} fill={WOOD} stroke="#1E1A18" strokeWidth={7} />
          </svg>
        </Layer>
      </Camera>
    </Graded>
  );
};


