import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, VIDEO } from "../../theme";
import { pop } from "../../lib/anim";
import { Beat } from "../../lib/timeline";
import { Sfx } from "../../components/sfx";
import { Letterbox } from "../../cinematic/look";
import { BigStat, Callout, CineBadge, CineCaptions, CineChapter, CineQuestion, CineSource, DocCard, NextCard, TitlePanel } from "../../cinematic/overlays";
import {
  BrazierShot,
  CastleColdBedroomShot,
  CastleExteriorSnowShot,
  FourPosterBedShot,
  GreatHallShot,
  GuildfordGlassShot,
  ModernBedroomShot,
  SharedBedShot,
  TapestryPackShot,
  TwoAMWatchShot,
  WindowCloseupShot,
} from "./shots";
import { BodyHeatDiagram, FireplaceDiagram, SegmentedSleepDiagram, TapestryAndBedDiagram, ThermostatVsServantDiagram, WindowComparison } from "./diagrams";
import { CUES } from "./captions";

const AUDIO_FRAMES = Math.ceil((CUES[CUES.length - 1].endMs / 1000) * VIDEO.fps);
export const TT03_DURATION = AUDIO_FRAMES + 2 * VIDEO.fps;

const Stamp: React.FC<{ text: string; at: number; x: number; y: number; color?: string; size?: number }> = ({ text, at, x, y, color = "#FF6B5A", size = 70 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = pop(frame, fps, at, 10);
  return (
    <>
      <Sfx name="stamp" at={at} volume={0.6} />
      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          translate: "-50% -50%",
          rotate: "-10deg",
          scale: String(s > 0 ? 1.6 - 0.6 * Math.min(1, s) : 0),
          opacity: Math.min(1, s),
          fontFamily: FONT.sans,
          fontWeight: 800,
          fontSize: size,
          letterSpacing: 4,
          color,
          border: `8px solid ${color}`,
          borderRadius: 14,
          padding: "6px 26px",
          background: "rgba(20,10,10,0.72)",
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </div>
    </>
  );
};

type Cut = { durSec: number; name: string; render: () => React.ReactNode };

/**
 * Full ~9:34 episode (130 sequential cuts, every single cut 3.5–5.0 seconds).
 * No channel name / bug on screen.
 */
const CUTS: Cut[] = [
  // 1. HOOK (0 - 37.2s)
  { durSec: 5.0, name: "H1-ModernBed", render: () => (<><ModernBedroomShot /><TitlePanel text="TONIGHT: **CENTRAL HEATING**" sub="Warm duvet · Sealed glass" /></>) },
  { durSec: 4.5, name: "H2-CastleExterior", render: () => (<><CastleExteriorSnowShot /><TitlePanel text="JANUARY **1300**" sub="A stone castle in winter" /></>) },
  { durSec: 4.5, name: "H3-WindowNoGlass", render: () => (<><WindowCloseupShot /><Callout tx={700} ty={450} x={350} y={320} text="NO GLASS" sub="Wind blows straight in" delay={8} /></>) },
  { durSec: 4.5, name: "H4-IcePitcher", render: () => (<><CastleColdBedroomShot /><Callout tx={1075} ty={650} x={1360} y={540} text="FROZEN PITCHER" sub="Skin of ice beside the bed" delay={6} /></>) },
  { durSec: 4.5, name: "H5-BreathSmoke", render: () => (<><WindowCloseupShot /><TitlePanel text="BREATH LIKE **CHIMNEY SMOKE**" /></>) },
  { durSec: 4.8, name: "H6-Battlements", render: () => (<><CastleExteriorSnowShot /><BigStat value="2 METRES" label="Solid freezing limestone walls" x={1440} y={300} color="#FFF7E8" delay={6} /></>) },
  { durSec: 4.8, name: "H7-Limestone", render: () => (<><CastleColdBedroomShot /><TitlePanel text="NO RADIATORS. **NO INSULATION.**" /></>) },
  { durSec: 4.6, name: "H8-Sunrise", render: () => (<><CastleExteriorSnowShot /><CineQuestion text="You have to make it to **sunrise**." size={82} /></>) },

  // 2. MYTH + QUESTION (37.2 - 76.8s)
  { durSec: 4.5, name: "M1-CosyPalace", render: () => (<><GreatHallShot /><TitlePanel text="THE **MOVIE MYTH**" sub="Cosy, candlelit palaces?" /></>) },
  { durSec: 4.5, name: "M2-WarmLuxury", render: () => (<><FourPosterBedShot /><TitlePanel text="KINGS IN **WARM LUXURY**" /></>) },
  { durSec: 4.0, name: "M3-SkiLodge", render: () => (<><GreatHallShot /><TitlePanel text="LOOKS LIKE A **SKI LODGE**" /></>) },
  { durSec: 4.0, name: "M4-Backwards", render: () => (<><GreatHallShot /><Stamp text="BACKWARDS" at={10} x={960} y={520} /></>) },
  { durSec: 4.8, name: "M5-EnglishHeritage", render: () => (<><CastleColdBedroomShot /><CineBadge kind="documented" delay={8} /><CineSource text="English Heritage — 10 Ways of Keeping Warm" delay={10} /><TitlePanel text="A SERIOUS **CHALLENGE**" sub="Thick stone · Unglazed windows · Open fires" /></>) },
  { durSec: 4.8, name: "M6-TinyWindows", render: () => (<><WindowCloseupShot /><TitlePanel text="TINY **UNGLAZED WINDOWS**" /></>) },
  { durSec: 4.5, name: "M7-StoneDrinksHeat", render: () => (<><CastleExteriorSnowShot /><BigStat value="HEAT SINK" label="Stone drinks heat right out of the room" x={1430} y={300} color="#FFF7E8" delay={6} /></>) },
  { durSec: 4.5, name: "M8-ColdChamber", render: () => (<><CastleColdBedroomShot /></>) },
  { durSec: 4.0, name: "M9-CoreQuestion", render: () => (<><CastleColdBedroomShot /><CineQuestion text="How did anyone sleep **without freezing**?" size={82} /></>) },

  // 3. OPEN LOOP (76.8 - 87.2s)
  { durSec: 5.0, name: "L1-NotFire", render: () => (<><GreatHallShot /><TitlePanel text="NOT A FIRE. **NOT A BLANKET.**" /></>) },
  { durSec: 5.0, name: "L2-2AM", render: () => (<><TwoAMWatchShot /><CineQuestion text="Something they did at **2:00 A.M.**" sub="And we'll get to it." size={82} /></>) },

  // 4. SECTION 1: THE BUILDING IS AGAINST YOU (87.2 - 215.2s)
  { durSec: 4.5, name: "S1-01-Chapter", render: () => (<><CastleExteriorSnowShot /><CineChapter n={1} of={3} label="PART" title="The Building Against You" /></>) },
  { durSec: 4.5, name: "S1-02-WalkUp", render: () => (<><CastleColdBedroomShot /><TitlePanel text="WALK UP TO **THE WINDOW**" /></>) },
  { durSec: 4.5, name: "S1-03-NoGlass", render: () => (<><WindowCloseupShot /><Stamp text="NO GLASS" at={10} x={960} y={500} /></>) },
  { durSec: 4.5, name: "S1-04-Shutters", render: () => (<><WindowComparison /></>) },
  { durSec: 4.5, name: "S1-05-WindRain", render: () => (<><CastleExteriorSnowShot /><TitlePanel text="HEAVY **WOODEN SHUTTERS**" sub="Kept out wind, rain, insects & birds" /></>) },
  { durSec: 4.5, name: "S1-06-Parchment", render: () => (<><WindowCloseupShot /><Callout tx={1200} ty={450} x={1520} y={320} text="PARCHMENT" sub="Wooden panels or stretched skin" delay={8} /></>) },
  { durSec: 4.5, name: "S1-07-ClearGlass", render: () => (<><GuildfordGlassShot /><TitlePanel text="CLEAR **GLASS** EXISTED" sub="An eye-watering luxury" /></>) },
  { durSec: 4.5, name: "S1-08-RoyalWealth", render: () => (<><GuildfordGlassShot /><BigStat value="LUXURY" label="Glazed windows signalled royal wealth" x={1440} y={300} color="#FFF7E8" delay={8} /></>) },
  { durSec: 4.5, name: "S1-09-GreasedLinen", render: () => (<><WindowCloseupShot /><Callout tx={700} ty={520} x={360} y={400} text="GREASED LINEN" sub="Cloth dipped in resin or tallow" delay={8} /></>) },
  { durSec: 4.5, name: "S1-10-Willow", render: () => (<><WindowComparison /></>) },
  { durSec: 4.5, name: "S1-11-MilkyLight", render: () => (<><WindowCloseupShot /><TitlePanel text="MILKY **DAYLIGHT**" sub="Blocked the view · Let winter chill in" /></>) },
  { durSec: 4.5, name: "S1-12-KingsBooks", render: () => (<><GuildfordGlassShot /><CineBadge kind="documented" delay={8} /><TitlePanel text="THE KING'S **ACCOUNTING BOOKS**" /></>) },
  { durSec: 5.0, name: "S1-13-GuildfordDoc", render: () => (<><GuildfordGlassShot /><DocCard title="ROYAL ACCOUNTS · 1245" author="Guildford Castle — Queen's Chamber" quote="Fitted with glazed windows, opening casements, and internal shutters." at={8} /></>) },
  { durSec: 4.5, name: "S1-14-Guildford1245", render: () => (<><GuildfordGlassShot /><BigStat value="1245" label="Rare enough to record in royal accounts" x={1440} y={300} color="#FFF7E8" delay={8} /></>) },
  { durSec: 4.5, name: "S1-15-Clerks", render: () => (<><WindowComparison /></>) },
  { durSec: 4.0, name: "S1-16-Heating", render: () => (<><GreatHallShot /><TitlePanel text="AND THE **HEATING**?" sub="Not much better" /></>) },
  { durSec: 4.5, name: "S1-17-CentralPit", render: () => (<><GreatHallShot /><Callout tx={960} ty={820} x={1350} y={660} text="CENTRAL FIRE PIT" sub="Right on the stone floor" delay={8} /></>) },
  { durSec: 4.5, name: "S1-18-RoofHole", render: () => (<><FireplaceDiagram /></>) },
  { durSec: 4.5, name: "S1-19-Woodsmoke", render: () => (<><GreatHallShot /><TitlePanel text="THICK **WOODSMOKE**" sub="Side chambers stayed freezing" /></>) },
  { durSec: 4.5, name: "S1-20-WallHearth", render: () => (<><TwoAMWatchShot /><Callout tx={550} ty={380} x={920} y={290} text="STONE HOOD" sub="Funnelled smoke up a chimney" delay={8} /></>) },
  { durSec: 4.5, name: "S1-21-FlueLoss", render: () => (<><FireplaceDiagram /></>) },
  { durSec: 4.5, name: "S1-22-HeatLost", render: () => (<><CastleColdBedroomShot /><TitlePanel text="HEAT **ESCAPED UP THE FLUE**" sub="Cold drafts pulled under doors" /></>) },
  { durSec: 4.5, name: "S1-23-DraughtyToday", render: () => (<><ModernBedroomShot /><TitlePanel text="TODAY: A **DRAUGHTY WINDOW**" /></>) },
  { durSec: 4.5, name: "S1-24-GreasyCloth", render: () => (<><WindowCloseupShot /><CineQuestion text="They had windows made of **greasy cloth**." size={80} /></>) },
  { durSec: 4.5, name: "S1-25-BuildingCold", render: () => (<><CastleExteriorSnowShot /></>) },
  { durSec: 4.5, name: "S1-26-FrozenHall", render: () => (<><CastleColdBedroomShot /></>) },
  { durSec: 4.5, name: "S1-27-Draft", render: () => (<><WindowCloseupShot /></>) },
  { durSec: 4.5, name: "S1-28-Transition", render: () => (<><GreatHallShot /><TitlePanel text="SO **WHERE** DID YOU SLEEP?" /></>) },

  // 5. SECTION 2: WHERE YOU SLEPT DEPENDED ON WHO YOU WERE (215.2 - 382.4s)
  { durSec: 4.5, name: "S2-01-Chapter", render: () => (<><GreatHallShot /><CineChapter n={2} of={3} label="PART" title="Who You Were" /></>) },
  { durSec: 4.5, name: "S2-02-NoPrivacy", render: () => (<><GreatHallShot /><TitlePanel text="PRIVACY **DIDN'T EXIST**" /></>) },
  { durSec: 4.5, name: "S2-03-AteWorkedSlept", render: () => (<><GreatHallShot /><BigStat value="1 HALL" label="Ate, worked & slept in the same room" x={1440} y={300} color="#FFF7E8" delay={8} /></>) },
  { durSec: 4.5, name: "S2-04-LordCurtain", render: () => (<><FourPosterBedShot /><TitlePanel text="BEHIND A **CURTAIN**" sub="Even the lord & lady slept in the hall" /></>) },
  { durSec: 4.5, name: "S2-05-NightlyScramble", render: () => (<><SharedBedShot /><TitlePanel text="A NIGHTLY **SCRAMBLE**" sub="Servants, soldiers & kitchen staff" /></>) },
  { durSec: 4.5, name: "S2-06-StrawRushes", render: () => (<><GreatHallShot /><Callout tx={420} ty={855} x={720} y={700} text="STRAW & RUSHES" sub="Curled up on the stone floor" delay={8} /></>) },
  { durSec: 4.5, name: "S2-07-PrimeRealEstate", render: () => (<><GreatHallShot /><TitlePanel text="PRIME **REAL ESTATE**" sub="A spot near the dying embers" /></>) },
  { durSec: 4.5, name: "S2-08-TakeAGuess", render: () => (<><SharedBedShot /><CineQuestion text="How many people shared **one bed**?" size={84} /></>) },
  { durSec: 4.0, name: "S2-09-TwoOrThree", render: () => (<><BodyHeatDiagram /></>) },
  { durSec: 4.5, name: "S2-10-SeveralPacked", render: () => (<><SharedBedShot /><TitlePanel text="FAMILY, SERVANTS & **TRAVELLERS**" sub="Packed side by side into one bed" /></>) },
  { durSec: 4.5, name: "S2-11-FreeRadiator", render: () => (<><BodyHeatDiagram /><CineBadge kind="documented" delay={8} /></>) },
  { durSec: 4.5, name: "S2-12-NotAwkward", render: () => (<><SharedBedShot /><BigStat value="BODY HEAT" label="Another human was a free radiator" x={1440} y={290} color="#FFF7E8" delay={8} /></>) },
  { durSec: 4.5, name: "S2-13-RichSetup", render: () => (<><FourPosterBedShot /><TitlePanel text="THE **RICH** HAD IT BETTER" /></>) },
  { durSec: 4.5, name: "S2-14-UpstairsChambers", render: () => (<><CastleExteriorSnowShot /><TitlePanel text="PRIVATE **CHAMBERS**" sub="A bed inside a room" /></>) },
  { durSec: 4.5, name: "S2-15-WoodenFrame", render: () => (<><FourPosterBedShot /><Callout tx={960} ty={265} x={1340} y={220} text="TESTER ROOF" sub="Heavy wool or velvet curtains" delay={8} /></>) },
  { durSec: 4.5, name: "S2-16-TrapAir", render: () => (<><TapestryAndBedDiagram /></>) },
  { durSec: 4.5, name: "S2-17-FabricCabin", render: () => (<><FourPosterBedShot /><BigStat value="2 METRES" label="Body heat warmed the fabric cabin" x={1420} y={290} color="#FFF7E8" delay={8} /></>) },
  { durSec: 4.5, name: "S2-18-BlockDraft", render: () => (<><WindowCloseupShot /><TitlePanel text="BLOCKED EVERY **DRAUGHT**" /></>) },
  { durSec: 4.5, name: "S2-19-Brazier", render: () => (<><BrazierShot /><TitlePanel text="MOVEABLE **FIRE STANDS**" sub="Braziers filled with glowing charcoal" /></>) },
  { durSec: 4.5, name: "S2-20-Fumes", render: () => (<><BrazierShot /><Callout tx={960} ty={380} x={1260} y={290} text="CHARCOAL FUMES" sub="Warmth came with real risk" delay={8} /></>) },
  { durSec: 4.5, name: "S2-21-TapestriesIntro", render: () => (<><GreatHallShot /><Callout tx={580} ty={350} x={920} y={260} text="CASTLE TAPESTRIES" sub="Not just for show" delay={8} /></>) },
  { durSec: 4.5, name: "S2-22-NotDecorative", render: () => (<><FourPosterBedShot /><TitlePanel text="MORE THAN **DECORATION**" sub="Hunting scenes & family crests" /></>) },
  { durSec: 4.8, name: "S2-23-TapestryGap", render: () => (<><TapestryAndBedDiagram /><CineBadge kind="documented" delay={8} /></>) },
  { durSec: 4.8, name: "S2-24-StopMasonry", render: () => (<><CastleColdBedroomShot /><TitlePanel text="INSULATED THE **BARE STONE**" sub="Trapped a dead layer of air" /></>) },
  { durSec: 4.5, name: "S2-25-TravelPack", render: () => (<><TapestryPackShot /><TitlePanel text="NEVER LEFT **BEHIND**" sub="Lords packed them for travel" /></>) },
  { durSec: 4.8, name: "S2-26-Wagons", render: () => (<><TapestryPackShot /><BigStat value="FULL MOVE" label="Beds, linen, tapestries & candlesticks" x={1420} y={290} color="#FFF7E8" delay={8} /></>) },
  { durSec: 4.8, name: "S2-27-HaulRoad", render: () => (<><CastleExteriorSnowShot /><TitlePanel text="CASTLE TO **CASTLE**" sub="Hauled down the road in wagons" /></>) },
  { durSec: 4.8, name: "S2-28-WallpaperCar", render: () => (<><TapestryPackShot /><CineQuestion text="Imagine packing your **wallpaper** in the car." size={78} /></>) },
  { durSec: 4.5, name: "S2-29-BareNextHouse", render: () => (<><CastleColdBedroomShot /><TitlePanel text="BECAUSE THE NEXT HOUSE IS **BARE STONE**" /></>) },
  { durSec: 4.5, name: "S2-30-LayeredSetup", render: () => (<><TapestryAndBedDiagram /></>) },
  { durSec: 4.5, name: "S2-31-StillOneProblem", render: () => (<><FourPosterBedShot /><TitlePanel text="ONE MASSIVE **PROBLEM LEFT**" /></>) },
  { durSec: 4.5, name: "S2-32-LogsBurnDown", render: () => (<><BrazierShot /><BigStat value="2:00 A.M." label="Logs burned down to grey ash" x={1440} y={300} color="#FFF7E8" delay={8} /></>) },
  { durSec: 4.5, name: "S2-33-StoneWins", render: () => (<><CastleColdBedroomShot /><TitlePanel text="THE **CASTLE** STARTED WINNING" /></>) },
  { durSec: 4.5, name: "S2-34-SecretIntro", render: () => (<><TwoAMWatchShot /><CineQuestion text="The **2:00 A.M.** secret." size={86} /></>) },
  { durSec: 4.5, name: "S2-35-DifferentSleep", render: () => (<><TwoAMWatchShot /><TitlePanel text="THEY DIDN'T SLEEP **LIKE WE DO**" /></>) },
  { durSec: 4.5, name: "S2-36-Bridge", render: () => (<><SegmentedSleepDiagram /></>) },
  { durSec: 4.2, name: "S2-37-Bridge2", render: () => (<><TwoAMWatchShot /></>) },

  // 6. SECTION 3: THE TWIST — 2 A.M. SECRET (382.4 - 516s)
  { durSec: 4.5, name: "S3-01-Chapter", render: () => (<><TwoAMWatchShot /><CineChapter n={3} of={3} label="PART" title="The 2:00 A.M. Secret" /></>) },
  { durSec: 4.8, name: "S3-02-RogerEkirch", render: () => (<><SegmentedSleepDiagram /><CineSource text="Roger Ekirch (Virginia Tech)" delay={8} /><TitlePanel text="ROGER **EKIRCH**" sub="Literature, court records, diaries & medical books" /></>) },
  { durSec: 4.5, name: "S3-03-StrangePhrase", render: () => (<><TwoAMWatchShot /><TitlePanel text="FIRST SLEEP & **SECOND SLEEP**" /></>) },
  { durSec: 4.8, name: "S3-04-500Refs", render: () => (<><SegmentedSleepDiagram /><BigStat value="500+" label="Historical references found" x={1480} y={240} color="#2A1E14" delay={6} /></>) },
  { durSec: 4.8, name: "S3-05-Homer", render: () => (<><TwoAMWatchShot /><DocCard title="HISTORICAL RECORD" author="Homer's Odyssey to Early Modern Diaries" quote="Over 500 references to 'first sleep' and 'second sleep' across centuries." at={8} /></>) },
  { durSec: 4.5, name: "S3-06-NotEightHours", render: () => (<><SegmentedSleepDiagram /><TitlePanel text="NO SOLID **8-HOUR BLOCK**" sub="Before electric lights & alarm clocks" /></>) },
  { durSec: 4.5, name: "S3-07-FirstSleep", render: () => (<><FourPosterBedShot /><TitlePanel text="FIRST **SLEEP**" sub="Shortly after dark for a few hours" /></>) },
  { durSec: 4.8, name: "S3-08-QuietHour", render: () => (<><TwoAMWatchShot /><TitlePanel text="MIDNIGHT TO **2:00 A.M.**" sub="An hour or two of quiet wakefulness" /></>) },
  { durSec: 4.5, name: "S3-09-SecondSleep", render: () => (<><SegmentedSleepDiagram /></>) },
  { durSec: 4.5, name: "S3-10-Survival", render: () => (<><TwoAMWatchShot /><CineQuestion text="Not a nuisance. **Survival.**" size={84} /></>) },
  { durSec: 4.5, name: "S3-11-DarkHall2AM", render: () => (<><CastleExteriorSnowShot /><TitlePanel text="2:00 A.M. IN **THE GREAT HALL**" sub="Wind rattling wooden shutters" /></>) },
  { durSec: 4.5, name: "S3-12-FireLow", render: () => (<><BrazierShot /><TitlePanel text="THE FIRE HAS **SUNK LOW**" /></>) },
  { durSec: 5.0, name: "S3-13-ServantStirs", render: () => (<><TwoAMWatchShot /><CineBadge kind="reconstruction" delay={8} /><Callout tx={550} ty={790} x={880} y={640} text="POKE EMBERS" sub="Servant lays a fresh log on coals" delay={12} /></>) },
  { durSec: 4.5, name: "S3-14-BodiesStir", render: () => (<><SharedBedShot /><TitlePanel text="SLEEPERS **STIR & SETTLE**" sub="Pulling cloaks tighter as warmth spreads" /></>) },
  { durSec: 4.5, name: "S3-15-FreshWarmth", render: () => (<><GreatHallShot /><TitlePanel text="WARMTH ACROSS **THE RUSHES**" /></>) },
  { durSec: 4.8, name: "S3-16-FedByHand", render: () => (<><TwoAMWatchShot /><CineQuestion text="The fire had to be **fed by hand** in the dark." size={78} /></>) },
  { durSec: 4.8, name: "S3-17-HonestDebate", render: () => (<><SegmentedSleepDiagram /><TitlePanel text="HISTORIANS **STILL DEBATE**" sub="Source: Medievalists.net" /></>) },
  { durSec: 4.8, name: "S3-18-NotUniversal", render: () => (<><CastleExteriorSnowShot /><DocCard title="OPEN DEBATE" author="Medievalists.net" quote="Whether two-shift sleep was universal across all medieval society remains debated." at={8} /></>) },
  { durSec: 4.5, name: "S3-19-VariedSchedules", render: () => (<><GreatHallShot /><TitlePanel text="CASTLES, COTTAGES & **MONASTERIES**" sub="Not every household kept one schedule" /></>) },
  { durSec: 4.8, name: "S3-20-ToesIce", render: () => (<><CastleColdBedroomShot /><TitlePanel text="ON PURPOSE — OR **FREEZING TOES**" sub="Someone kept the embers alive" /></>) },
  { durSec: 4.5, name: "S3-21-UntilSunrise", render: () => (<><TwoAMWatchShot /></>) },
  { durSec: 4.5, name: "S3-22-TimelineFinal", render: () => (<><SegmentedSleepDiagram /></>) },
  { durSec: 4.5, name: "S3-23-Embers", render: () => (<><BrazierShot /></>) },
  { durSec: 4.5, name: "S3-24-Dawn", render: () => (<><CastleExteriorSnowShot /></>) },
  { durSec: 4.5, name: "S3-25-HallGlow", render: () => (<><GreatHallShot /></>) },
  { durSec: 4.5, name: "S3-26-Close", render: () => (<><TwoAMWatchShot /></>) },
  { durSec: 4.5, name: "S3-27-Close2", render: () => (<><ModernBedroomShot /></>) },
  { durSec: 4.5, name: "S3-28-Close3", render: () => (<><ThermostatVsServantDiagram /></>) },
  { durSec: 4.5, name: "S3-29-Close4", render: () => (<><ModernBedroomShot /></>) },

  // 7. BRING IT HOME (516 - 549.2s)
  { durSec: 4.5, name: "B1-Compare", render: () => (<><ThermostatVsServantDiagram /></>) },
  { durSec: 4.8, name: "B2-Thermostat", render: () => (<><ModernBedroomShot /><Callout tx={1430} ty={695} x={1050} y={560} text="SILENT THERMOSTAT" sub="Replaces the 2 a.m. servant watch" delay={8} /></>) },
  { durSec: 4.8, name: "B3-SleepAlone", render: () => (<><BodyHeatDiagram /></>) },
  { durSec: 4.8, name: "B4-Duvet", render: () => (<><ModernBedroomShot /><TitlePanel text="LIGHTWEIGHT **DUVETS**" sub="Instead of piles of warm bodies" /></>) },
  { durSec: 4.8, name: "B5-Awake2AM", render: () => (<><TwoAMWatchShot /><TitlePanel text="WIDE AWAKE AT **2:00 A.M.**?" sub="Staring at the ceiling" /></>) },
  { durSec: 4.8, name: "B6-Physiology", render: () => (<><SegmentedSleepDiagram /><CineSource text="Sleep psychology perspective — not medical advice" delay={8} /><TitlePanel text="NORMAL HUMAN **PHYSIOLOGY**?" sub="An echo of thousands of years of rest" /></>) },
  { durSec: 4.7, name: "B7-Echo", render: () => (<><ModernBedroomShot /></>) },

  // 8. ENDING (549.2 - 574s)
  { durSec: 4.5, name: "E1-PullBlanket", render: () => (<><ModernBedroomShot /><TitlePanel text="TONIGHT: **DON'T THINK TWICE**" sub="Pull the blanket over yourself" /></>) },
  { durSec: 4.8, name: "E2-700Years", render: () => (<><CastleColdBedroomShot /><CineQuestion text="Stone, cloth, shared beds, and **someone awake in the dark**." size={74} /></>) },
  { durSec: 4.5, name: "E3-FireAlive", render: () => (<><TwoAMWatchShot /><TitlePanel text="KEEPING THE **FIRE ALIVE**" sub="Seven hundred years ago" /></>) },
  { durSec: 4.5, name: "E4-Question", render: () => (<><SharedBedShot /><NextCard title="Would you rather share a warm bed with 4 strangers..." hook="...or sleep alone on a freezing castle floor?" delay={6} /></>) },
  { durSec: 4.5, name: "E5-CommentCTA", render: () => (<><CastleExteriorSnowShot /><NextCard title="Drop your answer in the comments!" hook="Warm bed with 4 strangers vs. freezing castle floor" delay={0} /></>) },
];

export const TT03MedievalCastles: React.FC = () => {
  let cursor = 0;
  return (
    <AbsoluteFill style={{ background: "#0A080E" }}>
      {/* Audio track: uncomment once public/tt03/voiceover.mp3 is added */}
      {/* <Audio src={staticFile("tt03/voiceover.mp3")} /> */}

      {CUTS.map((cut, idx) => {
        const at = cursor;
        const frames = Math.round(cut.durSec * VIDEO.fps);
        const until = idx === CUTS.length - 1 ? Math.max(at + 90, TT03_DURATION) : at + frames;
        cursor = until;
        return (
          <Beat key={`${cut.name}-${idx}`} name={cut.name} at={at} until={until}>
            {cut.render()}
          </Beat>
        );
      })}

      <Letterbox />
      <CineCaptions cues={CUES} />
    </AbsoluteFill>
  );
};
