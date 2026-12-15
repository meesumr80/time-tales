import React from "react";
import { useCurrentFrame } from "remotion";
import { out, T } from "./kit";

/*
 * TimeTales cast: bold-outlined cartoon people, drawn as SVG groups.
 * Feet at (x, y); 400 units tall at s = 1; faces right, flip mirrors.
 */

export type Who = "servant" | "cook" | "guard" | "lord" | "lady" | "king" | "queen" | "traveller" | "clerk" | "child" | "peasant" | "modern" | "modernW" | "scholar" | "scholarW" | "mason"
  | "edoMan" | "edoWoman" | "edoChild" | "edoGran" | "edoTown" | "edoBuilder" | "edoTanzen" | "jMan" | "jWoman"
  | "roman" | "romanW" | "emperor" | "emperor2" | "poet" | "engineer" | "worker" | "sailor" | "fighter" | "tourist" | "historian"
  | "egyptian" | "greek" | "hanMan" | "monk" | "gent" | "lady1840" | "railman" | "yank"
  | "farmer" | "farmW" | "kurta" | "greekW"
  | "indus" | "indusW" | "plumber" | "gong"
  | "egyptB" | "georgeW" | "wigman" | "deen" | "victW";
export type Pose = "stand" | "walk" | "shiver" | "point" | "hold" | "sit" | "poke" | "up" | "shrug" | "wave" | "kneel";
export type Expr = "ok" | "smile" | "worry" | "shock" | "sleep" | "cold" | "flat";
type Hat = "coif" | "cap" | "wimple" | "crown" | "queen" | "kettle" | "hood" | "tonsure" | "short" | "long" | "grey" | "bun" | "topknot" | "nihongami" | "tenugui" | "bob" | "curls" | "laurel" | "galea" | "palla" | "tophat" | "bonnet" | "peaked" | "bowler" | "nemes";
type Def = { top: string; legs: string; hat: Hat; hair?: string; robe?: boolean; trim?: string; skin?: string; beard?: string; belt?: boolean; glasses?: boolean; apron?: boolean; stripes?: boolean; obi?: string; padded?: boolean; collar?: string; toga?: string };

const C: Record<Who, Def> = {
  servant: { top: "#9A7448", legs: "#5E4B39", hat: "coif", belt: true },
  cook: { top: "#A9573F", legs: "#54453A", hat: "coif", apron: true, skin: "#D9A07A" },
  guard: { top: "#75808E", legs: "#4A4F58", hat: "kettle", trim: "#A33B34", belt: true, beard: "#4A3222" },
  lord: { top: "#7D2F3B", legs: "#3E3430", hat: "cap", robe: true, trim: "#EBDDBD", beard: "#5A3A22" },
  lady: { top: "#2F6F6A", legs: "#2F6F6A", hat: "wimple", robe: true, trim: "#E3A857" },
  king: { top: "#8E2A3C", legs: "#3E3430", hat: "crown", robe: true, trim: "#F4ECD8", beard: "#7A4A26", hair: "#7A4A26" },
  queen: { top: "#4B4E9A", legs: "#4B4E9A", hat: "queen", robe: true, trim: "#E3A857", hair: "#8A5228" },
  traveller: { top: "#5F7048", legs: "#4C4036", hat: "hood", belt: true, skin: "#C98F66", beard: "#2E2019" },
  clerk: { top: "#51463C", legs: "#51463C", hat: "tonsure", robe: true, trim: "#6A5C4E", hair: "#6B4B2E" },
  child: { top: "#C08A45", legs: "#6A5340", hat: "short", hair: "#A8682F" },
  peasant: { top: "#7C8A5C", legs: "#5E4B39", hat: "bun", hair: "#6A3E22", robe: true, apron: true },
  modern: { top: "#5C8FC0", legs: "#48719B", hat: "short", hair: "#3B2A20", stripes: true, skin: "#D79E72" },
  modernW: { top: "#C8708A", legs: "#A85A74", hat: "long", hair: "#5A3420", stripes: true },
  scholar: { top: "#5E6B4C", legs: "#4C4640", hat: "grey", glasses: true, trim: "#E9E2D0" },
  scholarW: { top: "#8A4B5C", legs: "#3F3A44", hat: "bun", hair: "#2B211C", glasses: true, skin: "#A9714B" },
  mason: { top: "#8C8577", legs: "#55483C", hat: "cap", apron: true, beard: "#6A4426" },
  // Edo-period Japan: kimono (robe) closed left-over-right, wide obi sash, white under-collar.
  edoMan: { top: "#33476E", legs: "#33476E", hat: "topknot", hair: "#1F1A1A", robe: true, obi: "#8A6A3A", collar: "#E9E2D0", skin: "#E6B48A", trim: "#2A3A5C" },
  edoWoman: { top: "#B8583A", legs: "#B8583A", hat: "nihongami", hair: "#1C1616", robe: true, obi: "#2F5F5A", collar: "#F3ECDD", skin: "#EDC09A", trim: "#93432C" },
  edoChild: { top: "#C9493F", legs: "#C9493F", hat: "bob", hair: "#1C1616", robe: true, obi: "#E3A857", collar: "#F3ECDD", skin: "#EFC39C", trim: "#A23A32" },
  edoGran: { top: "#6B5A4A", legs: "#6B5A4A", hat: "bun", hair: "#CFCAC2", robe: true, obi: "#3E4B5E", collar: "#E9E2D0", skin: "#DDAE86", trim: "#54463A" },
  edoTown: { top: "#5E6A5A", legs: "#5E6A5A", hat: "topknot", hair: "#1F1A1A", robe: true, obi: "#3A2E26", collar: "#E9E2D0", skin: "#E3B088", trim: "#4A5446", stripes: true },
  edoBuilder: { top: "#2E3F6E", legs: "#3A3430", hat: "tenugui", hair: "#1F1A1A", obi: "#C8553D", collar: "#E9E2D0", skin: "#D9A47A", belt: false },
  edoTanzen: { top: "#6E4A2E", legs: "#33476E", hat: "topknot", hair: "#1F1A1A", robe: true, obi: "#33476E", collar: "#E9E2D0", skin: "#E6B48A", trim: "#5A3B24", padded: true },
  // Ancient Rome: tunics, togas draped over the left shoulder, laurel wreaths.
  roman: { top: "#C9A56A", legs: "#C9A56A", hat: "curls", hair: "#3A2618", robe: true, toga: "#F1E8D4", skin: "#D9A07A", trim: "#C9A56A" },
  romanW: { top: "#8E4A6A", legs: "#8E4A6A", hat: "palla", hair: "#4A2E1E", robe: true, skin: "#E2AE86", trim: "#8E4A6A" },
  emperor: { top: "#F1E8D4", legs: "#F1E8D4", hat: "laurel", hair: "#4A3020", robe: true, toga: "#6E2A6A", skin: "#DCA67E", trim: "#F1E8D4" },
  emperor2: { top: "#F1E8D4", legs: "#F1E8D4", hat: "laurel", hair: "#2A1C14", robe: true, toga: "#5A2A7A", skin: "#D49A72", trim: "#F1E8D4", beard: "#2A1C14" },
  poet: { top: "#E9E0CA", legs: "#E9E0CA", hat: "curls", hair: "#2A1C14", robe: true, toga: "#B8A27A", skin: "#C98F66", trim: "#E9E0CA", beard: "#2A1C14" },
  engineer: { top: "#5F7A8A", legs: "#4A3A2C", hat: "curls", hair: "#5A3A22", belt: true, skin: "#D49A72", beard: "#5A3A22" },
  worker: { top: "#A88452", legs: "#5E4B39", hat: "curls", hair: "#2A1C14", belt: true, skin: "#C08058" },
  sailor: { top: "#4F7FA8", legs: "#5E4B39", hat: "curls", hair: "#6A4426", belt: true, skin: "#C98F66", beard: "#6A4426" },
  fighter: { top: "#A33B34", legs: "#5E4B39", hat: "galea", belt: true, skin: "#C98F66" },
  tourist: { top: "#E07A4A", legs: "#48719B", hat: "short", hair: "#3B2A20", skin: "#D79E72" },
  historian: { top: "#4E5D78", legs: "#3F3A44", hat: "bun", hair: "#2B211C", glasses: true, skin: "#B07A54" },
  // Timekeeping episode: Egypt, Athens, China, a medieval monastery, 1840s Britain, 1880s America.
  egyptian: { top: "#F1E8D4", legs: "#F1E8D4", hat: "nemes", hair: "#1A1414", belt: true, skin: "#B9774C", trim: "#E3A857" },
  greek: { top: "#E9E0CA", legs: "#E9E0CA", hat: "curls", hair: "#3A2618", robe: true, toga: "#3E6A8A", skin: "#D49A72", trim: "#E9E0CA", beard: "#3A2618" },
  hanMan: { top: "#3E6A5A", legs: "#3E6A5A", hat: "topknot", hair: "#1A1414", robe: true, obi: "#8A3A2E", collar: "#E9E2D0", skin: "#E3B088", trim: "#2E5246" },
  monk: { top: "#6A4E36", legs: "#6A4E36", hat: "tonsure", robe: true, trim: "#5A412C", hair: "#4A3222", belt: true },
  gent: { top: "#2E3442", legs: "#4A4A52", hat: "tophat", hair: "#4A3020", collar: "#F3ECDD", trim: "#2E3442", skin: "#E6B48A", beard: "#4A3020" },
  lady1840: { top: "#6E4A7A", legs: "#6E4A7A", hat: "bonnet", hair: "#6A3E22", robe: true, collar: "#F3ECDD", trim: "#5A3A66" },
  railman: { top: "#26385E", legs: "#26385E", hat: "peaked", hair: "#5A3A22", belt: true, trim: "#E3A857", skin: "#E2AE86", beard: "#5A3A22" },
  yank: { top: "#6A4A32", legs: "#4A4A52", hat: "bowler", hair: "#3A2618", collar: "#F3ECDD", skin: "#D9A07A", beard: "#3A2618" },
  // Before toilet paper: 1800s farm family, South Asia, Greek woman.
  farmer: { top: "#6A7E9A", legs: "#4A5A72", hat: "cap", hair: "#6A4426", belt: true, skin: "#D9A07A", beard: "#6A4426", trim: "#8A6A44" },
  farmW: { top: "#9A5A4A", legs: "#9A5A4A", hat: "bonnet", hair: "#8A5228", robe: true, apron: true, trim: "#7A4A3A" },
  kurta: { top: "#EDE6D6", legs: "#EDE6D6", hat: "short", hair: "#1A1414", robe: true, skin: "#A9714B", trim: "#C8553D", beard: "#1A1414" },
  greekW: { top: "#C9A56A", legs: "#C9A56A", hat: "palla", hair: "#3A2618", robe: true, toga: "#7A9A6A", skin: "#D49A72", trim: "#C9A56A" },
  // History of the toilet: Indus Valley townspeople, a Victorian plumber, a Tudor gong farmer.
  indus: { top: "#E9DFC6", legs: "#E9DFC6", hat: "short", hair: "#1A1414", robe: true, skin: "#A9714B", trim: "#B8553D", beard: "#1A1414", toga: "#C9A043" },
  indusW: { top: "#B8553D", legs: "#B8553D", hat: "bun", hair: "#1A1414", robe: true, skin: "#B07A54", trim: "#E3A857" },
  plumber: { top: "#4A5A6A", legs: "#3A3A44", hat: "bowler", hair: "#5A3A22", apron: true, collar: "#F3ECDD", skin: "#E2AE86", beard: "#5A3A22" },
  gong: { top: "#6A5A44", legs: "#4A3E30", hat: "hood", belt: true, skin: "#C98F66", beard: "#3A2A1E", apron: true },
  // Hair before shampoo: a shaved Egyptian, Georgian powdered hair, Sake Dean Mahomed, a Victorian lady.
  egyptB: { top: "#F1E8D4", legs: "#F1E8D4", hat: "short", hair: "#A8683E", belt: true, skin: "#B9774C", trim: "#E3A857" },
  georgeW: { top: "#7A9AB8", legs: "#7A9AB8", hat: "curls", hair: "#ECE8E0", robe: true, collar: "#F6F0E4", trim: "#E8C8D0", skin: "#F0C8A8" },
  wigman: { top: "#7A2E3A", legs: "#3E3430", hat: "curls", hair: "#E8E4DC", collar: "#F6F0E4", trim: "#C9A043", skin: "#EAB890" },
  deen: { top: "#2E3A5A", legs: "#3A3A44", hat: "short", hair: "#1A1414", collar: "#F3ECDD", trim: "#C9A043", skin: "#A9714B", beard: "#1A1414" },
  victW: { top: "#4E3A5A", legs: "#4E3A5A", hat: "long", hair: "#6A3E22", robe: true, collar: "#F3ECDD", trim: "#3E2E48", skin: "#EAC0A0" },
  jMan: { top: "#7A8C9E", legs: "#3D4656", hat: "short", hair: "#1E1A1A", skin: "#E3B48C" },
  jWoman: { top: "#E2B04A", legs: "#5B5E78", hat: "long", hair: "#1E1A1A", skin: "#EDC09A" },
};

export const skinOf = (who: Who) => C[who].skin ?? "#EDBB93";

/** Head centred on (0,0), radius 62. */
export const Head: React.FC<{ who: Who; expr?: Expr; talk?: boolean; seed?: number; look?: number; tilt?: number }> = ({ who, expr = "ok", talk, seed = 1, look = 8, tilt = 0 }) => {
  const f = useCurrentFrame() + seed * 31;
  const d = C[who];
  const skin = skinOf(who);
  const hair = d.hair ?? "#5A3A22";
  const bl = f % (92 + seed * 7);
  const shut = expr === "sleep" || bl < 4;
  const brow = expr === "worry" || expr === "cold" ? 6 : expr === "shock" ? -2 : 0;
  const by = expr === "shock" ? -30 : expr === "flat" ? -15 : -22;
  const open = talk ? 3 + Math.abs(Math.sin(f / 2.8)) * 11 : 0;
  const o = out;
  const behind = () => {
    switch (d.hat) {
      case "hood":
        return <path d="M -76 66 C -92 -100 92 -100 76 66 Z" fill="#48573A" {...o} />;
      case "wimple":
        return <path d="M -74 84 C -92 -96 92 -96 74 84 Z" fill="#F3ECDD" {...o} />;
      case "queen":
      case "long":
        return <path d="M -70 92 C -92 -96 92 -96 70 92 Z" fill={d.hat === "queen" ? hair : hair} {...o} />;
      case "bun":
        return <circle cx={-18} cy={-70} r={30} fill={hair} {...o} />;
      case "nihongami":
        return (
          <g fill={hair}>
            <ellipse cx={-64} cy={-10} rx={26} ry={34} {...o} />
            <ellipse cx={64} cy={-10} rx={26} ry={34} {...o} />
            <ellipse cx={0} cy={-92} rx={56} ry={34} {...o} />
          </g>
        );
      case "palla":
        return <path d="M -78 96 C -96 -100 96 -100 78 96 Z" fill="#B08AA0" {...o} />;
      case "galea":
        return <path d="M -10 -150 Q 70 -170 96 -40 L 70 -40 Q 56 -120 -10 -120 Z" fill={T.red} {...o} />;
      case "bonnet":
        return <path d="M -84 40 C -100 -120 100 -120 84 40 L 70 50 C 78 -90 -78 -90 -70 50 Z" fill="#E9D8B4" {...o} />;
      case "nemes":
        return <path d="M -80 100 L -70 -40 C -60 -96 60 -96 70 -40 L 80 100 L 50 100 L 48 0 L -48 0 L -50 100 Z" fill="#E9D8A8" {...o} />;
      case "bob":
        return <path d="M -72 40 C -86 -96 86 -96 72 40 Z" fill={hair} {...o} />;
      default:
        return null;
    }
  };
  const front = () => {
    switch (d.hat) {
      case "short":
        return <path d="M -64 -4 C -66 -84 66 -84 64 -4 C 46 -42 -10 -36 -24 -42 C -38 -34 -56 -26 -64 -4 Z" fill={hair} {...o} />;
      case "bun":
      case "long":
        return <path d="M -64 0 C -68 -86 68 -86 64 0 C 50 -34 18 -44 0 -46 C -18 -44 -50 -34 -64 0 Z" fill={hair} {...o} />;
      case "curls":
        return (
          <g fill={hair}>
            <path d="M -66 4 C -70 -80 70 -80 66 4 C 50 -30 -50 -30 -66 4 Z" {...o} />
            {[-48, -24, 0, 24, 48].map((k) => <circle key={k} cx={k} cy={-56 + Math.abs(k) * 0.3} r={17} {...o} strokeWidth={4} />)}
          </g>
        );
      case "laurel":
        return (
          <g>
            {<g fill={hair}>
            <path d="M -66 4 C -70 -80 70 -80 66 4 C 50 -30 -50 -30 -66 4 Z" {...o} />
            {[-48, -24, 0, 24, 48].map((k) => <circle key={k} cx={k} cy={-56 + Math.abs(k) * 0.3} r={17} {...o} strokeWidth={4} />)}
          </g>}
            {[-1, 1].map((k) => (
              <g key={k}>
                <path d={`M 0 -74 Q ${k * 60} -72 ${k * 70} -22`} fill="none" stroke="#C9A23A" strokeWidth={6} />
                {[0, 1, 2, 3, 4].map((i) => (
                  <ellipse key={i} cx={k * (14 + i * 13)} cy={-72 + i * 11} rx={12} ry={6} fill="#6E9A3A" stroke={T.ink} strokeWidth={3} transform={`rotate(${k * (30 + i * 12)} ${k * (14 + i * 13)} ${-72 + i * 11})`} />
                ))}
              </g>
            ))}
          </g>
        );
      case "palla":
        return (
          <g>
            <path d="M -62 -6 C -66 -76 66 -76 62 -6 C 44 -36 -44 -36 -62 -6 Z" fill={hair} {...o} />
            <path d="M -76 30 C -88 -104 88 -104 76 30 L 62 30 C 62 -66 -62 -66 -62 30 Z" fill="#B08AA0" {...o} />
          </g>
        );
      case "galea":
        return (
          <g>
            <path d="M -72 10 C -76 -96 76 -96 72 10 L 60 12 L 58 -20 L -58 -20 L -60 12 Z" fill="#B9B3A6" {...o} />
            <path d="M -60 -20 H 60" stroke={T.ink} strokeWidth={6} />
            <path d="M -62 4 L -70 60 L -50 62 L -48 6 Z M 62 4 L 70 60 L 50 62 L 48 6 Z" fill="#B9B3A6" {...o} strokeWidth={5} />
          </g>
        );
      case "topknot":
        return (
          <g>
            <path d="M -64 12 C -76 -24 -66 -52 -46 -50 L -48 14 Z" fill={hair} {...o} />
            <path d="M 64 12 C 76 -24 66 -52 46 -50 L 48 14 Z" fill={hair} {...o} />
            <path d="M -20 -60 C -20 -76 22 -78 24 -62 Z" fill={hair} {...o} />
            <path d="M 0 -66 C 4 -100 34 -104 52 -92 C 34 -86 16 -82 8 -64 Z" fill={hair} {...o} />
          </g>
        );
      case "nihongami":
        return (
          <g>
            <path d="M -64 4 C -68 -84 68 -84 64 4 C 48 -36 14 -46 0 -48 C -14 -46 -48 -36 -64 4 Z" fill={hair} {...o} />
            <path d="M -62 -96 L 62 -96" stroke="#E3A857" strokeWidth={9} strokeLinecap="round" />
            <circle cx={42} cy={-112} r={9} fill={T.red} stroke={T.ink} strokeWidth={3} />
          </g>
        );
      case "bob":
        return <path d="M -66 10 C -70 -84 70 -84 66 10 L 60 -18 L -60 -18 Z" fill={hair} {...o} />;
      case "tenugui":
        return (
          <g>
            <path d="M -62 -10 C -66 -84 66 -84 62 -10 C 40 -40 -40 -40 -62 -10 Z" fill={hair} {...o} />
            <path d="M -66 -30 Q 0 -54 66 -30 L 64 -8 Q 0 -32 -64 -8 Z" fill="#EDE6D6" {...o} strokeWidth={5} />
            <path d="M 60 -22 l 26 -18 l 6 20 Z" fill="#EDE6D6" {...o} strokeWidth={4} />
          </g>
        );
      case "grey":
        return (
          <g fill="#E6E2DA">
            <path d="M -64 10 C -82 -20 -66 -52 -44 -50 L -50 12 Z" {...o} />
            <path d="M 64 10 C 82 -20 66 -52 44 -50 L 50 12 Z" {...o} />
          </g>
        );
      case "coif":
        return (
          <g>
            <path d="M -66 26 C -74 -90 74 -90 66 26 L 52 30 C 54 -38 -54 -38 -52 30 Z" fill="#EFE6D2" {...o} />
            <path d="M -56 34 Q 0 84 56 34" fill="none" stroke="#EFE6D2" strokeWidth={7} />
          </g>
        );
      case "cap":
        return (
          <g>
            <path d="M -62 -18 C -60 -96 72 -100 70 -26 Z" fill={d.robe ? "#4B2630" : "#6A5A44"} {...o} />
            <rect x={-68} y={-40} width={136} height={26} rx={13} fill={d.trim ?? "#8B775A"} {...o} />
          </g>
        );
      case "wimple":
        return <path d="M -60 60 C -70 -84 70 -84 60 60 L 46 34 C 56 -44 -56 -44 -46 34 Z" fill="#F3ECDD" {...o} />;
      case "crown":
        return (
          <g>
            <path d="M -64 4 C -70 -70 70 -70 64 4 C 50 -32 -50 -32 -64 4 Z" fill={hair} {...o} />
            <path d="M -56 -40 L -62 -104 L -30 -72 L 0 -112 L 30 -72 L 62 -104 L 56 -40 Z" fill="#F2BE45" {...o} />
            <circle cx={0} cy={-58} r={9} fill={T.red} stroke={T.ink} strokeWidth={3} />
          </g>
        );
      case "queen":
        return (
          <g>
            <path d="M -62 0 C -66 -80 66 -80 62 0 C 46 -38 14 -42 0 -44 C -14 -42 -46 -38 -62 0 Z" fill={hair} {...o} />
            <path d="M -46 -50 L -48 -94 L -22 -70 L 0 -102 L 22 -70 L 48 -94 L 46 -50 Z" fill="#F2BE45" {...o} />
          </g>
        );
      case "kettle":
        return (
          <g>
            <path d="M -60 -20 C -60 -104 60 -104 60 -20 Z" fill="#9AA4B0" {...o} />
            <path d="M -92 -16 Q 0 -50 92 -16 L 84 0 Q 0 -30 -84 0 Z" fill="#828D9A" {...o} />
          </g>
        );
      case "hood":
        return <path d="M -70 44 C -84 -96 84 -96 70 44 L 50 40 C 58 -46 -58 -46 -50 40 Z" fill="#5F7048" {...o} />;
      case "tophat":
        return (
          <g>
            <path d="M -64 4 C -68 -60 68 -60 64 4 C 50 -26 -50 -26 -64 4 Z" fill={hair} {...o} />
            <rect x={-50} y={-176} width={100} height={130} rx={6} fill="#1E2028" {...o} />
            <rect x={-50} y={-76} width={100} height={18} fill="#6A3A3A" stroke={T.ink} strokeWidth={4} />
            <rect x={-82} y={-56} width={164} height={18} rx={9} fill="#1E2028" {...o} />
          </g>
        );
      case "bowler":
        return (
          <g>
            <path d="M -64 4 C -68 -60 68 -60 64 4 C 50 -26 -50 -26 -64 4 Z" fill={hair} {...o} />
            <path d="M -54 -46 C -56 -130 56 -130 54 -46 Z" fill="#2E2A26" {...o} />
            <rect x={-80} y={-56} width={160} height={16} rx={8} fill="#2E2A26" {...o} />
          </g>
        );
      case "peaked":
        return (
          <g>
            <path d="M -64 4 C -68 -60 68 -60 64 4 C 50 -26 -50 -26 -64 4 Z" fill={hair} {...o} />
            <path d="M -62 -40 L -66 -100 L 66 -100 L 62 -40 Z" fill="#26385E" {...o} />
            <path d="M 10 -40 Q 70 -40 94 -26 L 60 -28 Z" fill="#1A1A22" {...o} strokeWidth={5} />
            <rect x={-64} y={-62} width={128} height={12} fill="#E3A857" stroke={T.ink} strokeWidth={3} />
          </g>
        );
      case "bonnet":
        return (
          <g>
            <path d="M -60 0 C -64 -70 64 -70 60 0 C 44 -34 -44 -34 -60 0 Z" fill={hair} {...o} />
            <path d="M -84 30 C -100 -120 100 -120 84 30 L 66 26 C 72 -84 -72 -84 -66 26 Z" fill="#E9D8B4" {...o} />
            <path d="M -50 60 Q -40 96 -20 104 M 50 60 Q 40 96 20 104" stroke="#8A3A4E" strokeWidth={8} fill="none" />
          </g>
        );
      case "nemes":
        return (
          <g>
            <path d="M -68 6 C -72 -96 72 -96 68 6 L 58 -24 L -58 -24 Z" fill="#E9D8A8" {...o} />
            {[-44, -22, 0, 22, 44].map((k) => <path key={k} d={`M ${k} -84 L ${k * 1.2} -26`} stroke="#3E6A8A" strokeWidth={7} />)}
            <path d="M -60 -26 H 60" stroke={T.ink} strokeWidth={6} />
          </g>
        );
      case "tonsure":
        return (
          <g fill={hair}>
            <path d="M -66 10 C -78 -30 -62 -52 -44 -48 C -54 -30 -54 -8 -54 12 Z" {...o} />
            <path d="M 66 10 C 78 -30 62 -52 44 -48 C 54 -30 54 -8 54 12 Z" {...o} />
          </g>
        );
    }
  };
  return (
    <g transform={`rotate(${tilt + Math.sin(f / 34) * 1.6})`}>
      {behind()}
      <circle r={62} fill={skin} {...o} />
      {d.beard ? <path d="M -50 18 C -50 86 50 86 50 18 C 34 34 24 20 0 24 C -24 20 -34 34 -50 18 Z" fill={d.beard} {...o} strokeWidth={5} /> : null}
      {front()}
      <g transform={`translate(${look} 0)`}>
        <ellipse cx={-38} cy={20} rx={11} ry={7} fill="#E2705A" opacity={0.35} />
        <ellipse cx={38} cy={20} rx={11} ry={7} fill="#E2705A" opacity={0.35} />
        {[-1, 1].map((s) => (
          <g key={s}>
            {shut ? (
              <path d={`M ${s * 20 - 11} 0 q 11 9 22 0`} fill="none" stroke={T.ink} strokeWidth={5} strokeLinecap="round" />
            ) : (
              <>
                <ellipse cx={s * 20} cy={0} rx={expr === "shock" ? 10 : 7.5} ry={expr === "shock" ? 13 : 10} fill={expr === "shock" ? "#FFF" : T.ink} stroke={T.ink} strokeWidth={4} />
                {expr === "shock" ? <circle cx={s * 20} cy={0} r={5} fill={T.ink} /> : <circle cx={s * 20 + 3} cy={-4} r={2.8} fill="#FFF" />}
              </>
            )}
            {expr === "sleep" ? null : <path d={`M ${s * 20 - 12} ${by + (s === -1 ? brow : -brow)} L ${s * 20 + 12} ${by + (s === -1 ? -brow : brow)}`} stroke={T.ink} strokeWidth={5.5} strokeLinecap="round" />}
          </g>
        ))}
        {expr === "cold" ? <circle cx={2} cy={14} r={8} fill="#7FA6D8" stroke={T.ink} strokeWidth={3} /> : <path d="M 0 8 q 8 6 0 10" fill="none" stroke={T.ink} strokeWidth={4} strokeLinecap="round" />}
        {open ? (
          <ellipse cx={2} cy={34} rx={11} ry={open * 0.7} fill="#5A1E24" stroke={T.ink} strokeWidth={4} />
        ) : expr === "cold" ? (
          <g transform={`translate(0 ${Math.sin(f * 1.9) * 1.6})`}>
            <rect x={-17} y={27} width={38} height={16} rx={6} fill="#FFF" stroke={T.ink} strokeWidth={4} />
            <path d="M -7 27 v 16 M 3 27 v 16 M 12 27 v 16" stroke={T.ink} strokeWidth={2.5} />
          </g>
        ) : expr === "shock" ? (
          <ellipse cx={2} cy={36} rx={11} ry={14} fill="#5A1E24" stroke={T.ink} strokeWidth={4} />
        ) : (
          <path d={expr === "smile" ? "M -14 28 q 16 18 32 0" : expr === "worry" ? "M -12 38 q 14 -12 28 0" : expr === "sleep" ? "M -6 34 q 8 6 16 0" : "M -12 34 h 26"} fill="none" stroke={T.ink} strokeWidth={5} strokeLinecap="round" />
        )}
        {d.glasses ? (
          <g fill="rgba(255,255,255,0.25)" stroke={T.ink} strokeWidth={4.5}>
            <circle cx={-21} cy={0} r={18} />
            <circle cx={21} cy={0} r={18} />
            <path d="M -3 0 h 6" />
          </g>
        ) : null}
      </g>
    </g>
  );
};

const Hose: React.FC<{ p: [number, number][]; w: number; c: string }> = ({ p, w, c }) => {
  const d = `M ${p[0]} Q ${p[1]} ${p[2]}`;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={T.ink} strokeWidth={w + 12} />
      <path d={d} stroke={c} strokeWidth={w} />
    </g>
  );
};

export const Folk: React.FC<{ x: number; y: number; s?: number; who: Who; pose?: Pose; expr?: Expr; flip?: boolean; talk?: boolean; seed?: number; item?: React.ReactNode }> = ({ x, y, s = 1, who, pose = "stand", expr, flip, talk, seed = 1, item }) => {
  const fr = useCurrentFrame();
  const f = fr + seed * 17;
  const d = C[who];
  const skin = skinOf(who);
  const e: Expr = expr ?? (pose === "shiver" ? "cold" : "ok");
  const sit = pose === "sit";
  const kneel = pose === "kneel";
  const jit = pose === "shiver" || e === "cold" ? Math.sin(f * 1.7) * 2.5 : 0;
  const walk = pose === "walk";
  const ph = f / 4.5;
  const dy = (sit ? 78 : kneel ? 150 : 0) + (walk ? -Math.abs(Math.sin(ph)) * 9 : Math.sin(f / 22) * 2);
  const sh = -238;
  const a = (side: 1 | -1): [number, number][] => {
    const sx = side * 46;
    const k = Math.sin(f / 10) * 8;
    switch (pose) {
      case "walk": {
        const sw = Math.sin(ph) * 34 * -side;
        return [[sx, sh], [sx + side * 14, sh + 60], [sx + sw, sh + 104]];
      }
      case "shiver":
        return [[sx, sh], [sx + side * 30, sh + 70], [-side * 30, sh + 62]];
      case "point":
        if (side === 1) return [[sx, sh], [sx + 50, sh + 10], [sx + 106, sh - 26]];
        break;
      case "hold":
        return [[sx, sh], [sx + side * 22 + 8, sh + 74], [side === 1 ? 66 : 30, sh + 78]];
      case "poke":
        return [[sx, sh], [sx + 30, sh + 66], [side === 1 ? 112 + k * 0.6 : 88 + k * 0.6, sh + 84]];
      case "up":
        return [[sx, sh], [sx + side * 36, sh - 40], [side * 56, sh - 150]];
      case "shrug":
        return [[sx, sh], [sx + side * 20, sh + 74], [sx + side * 66, sh + 22 + k]];
      case "wave":
        if (side === 1) return [[sx, sh], [sx + 50, sh + 10], [sx + 60 + k * 2, sh - 80]];
        break;
      case "sit":
        return [[sx, sh], [sx + side * 18, sh + 66], [side * 26 + 22, sh + 112]];
      case "kneel":
        return [[sx, sh], [sx + side * 8 + 24, sh + 64], [side * 22 + 84, sh + 70 + Math.sin(f / 9 + side) * 3]];
    }
    return [[sx, sh], [sx + side * 18, sh + 56], [sx + side * 8, sh + 108]];
  };
  const L = a(-1);
  const R = a(1);
  const sleeve = d.top;
  const body = d.robe
    ? "M -50 -232 C -50 -268 50 -268 50 -232 C 66 -150 74 -70 84 -14 Q 0 10 -84 -14 C -74 -70 -66 -150 -50 -232 Z"
    : "M -50 -232 C -50 -268 50 -268 50 -232 C 70 -170 70 -120 60 -86 Q 0 -70 -60 -86 C -70 -120 -70 -170 -50 -232 Z";
  const hem = sit ? -150 + 78 : 0;
  const pad = d.padded ? 1.22 : 1;
  return (
    <g transform={`translate(${x + jit * s} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
      <ellipse cx={sit ? 30 : 0} cy={2} rx={94} ry={14} fill="#000" opacity={0.22} />
      {/* legs */}
      {kneel ? (
        <path d="M -78 -2 C -92 -86 -40 -112 10 -112 C 70 -112 112 -80 118 -2 Z" fill={d.top} {...out} />
      ) : d.robe && !sit
        ? [-1, 1].map((k) => <ellipse key={k} cx={k * 30 + 10 + (walk ? Math.sin(ph) * 12 * k : 0)} cy={-6} rx={26} ry={13} fill="#4A3526" {...out} />)
        : [-1, 1].map((k) => {
            const sw = walk ? Math.sin(ph) * 46 * k : 0;
            const p: [number, number][] = sit
              ? [[k * 22, -88], [90 + k * 12, -100], [92 + k * 24, -14]]
              : [[k * 26, -100 + dy], [k * 28 + sw * 0.6 + (walk ? 10 : 0), -60], [k * 28 + sw, -16]];
            return (
              <g key={k}>
                <Hose p={p} w={30} c={d.robe ? d.top : d.legs} />
                <path d={`M ${p[2][0] - 20} ${p[2][1] + 18} q -2 -28 18 -28 q 36 4 38 28 Z`} fill="#4A3526" {...out} />
              </g>
            );
          })}
      <g transform={`translate(0 ${dy})`}>
        <Hose p={L} w={26} c={sleeve} />
        <circle cx={L[2][0]} cy={L[2][1]} r={17} fill={skin} {...out} />
        {sit && d.robe ? <path d="M -54 -120 Q 20 -190 110 -110 L 112 -70 Q 0 -50 -64 -84 Z" fill={d.top} {...out} /> : null}
        <g transform={`scale(${pad} 1)`}>
        <path d={sit || kneel ? "M -50 -232 C -50 -268 50 -268 50 -232 C 72 -170 70 -130 60 -92 Q 0 -78 -60 -92 C -70 -130 -70 -170 -50 -232 Z" : body} fill={d.top} {...out} />
        </g>
        {d.stripes ? [-24, 0, 24].map((k) => <path key={k} d={`M ${k} -252 L ${k * 1.2} -92`} stroke="#FFF" strokeWidth={5} opacity={0.5} />) : null}
        {d.robe && !sit && !kneel ? <path d="M -84 -14 Q 0 10 84 -14 L 80 -40 Q 0 -18 -80 -40 Z" fill={d.trim ?? d.top} {...out} strokeWidth={5} /> : null}
        {d.collar ? (
          <path d="M -30 -258 L 14 -176 M 34 -258 L 2 -206" fill="none" stroke={d.collar} strokeWidth={14} strokeLinecap="round" />
        ) : d.robe ? <path d="M -30 -258 L 8 -200 L 38 -256" fill="none" stroke={d.trim ?? T.gold} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /> : null}
        {who === "guard" ? <path d="M -40 -254 L 40 -254 L 48 -100 L -48 -100 Z" fill={d.trim} {...out} /> : null}
        {d.apron ? <path d={`M -32 -210 L 34 -210 L 48 ${d.robe && !sit ? -50 : -92} L -44 ${d.robe && !sit ? -50 : -92} Z`} fill="#EFE6D2" {...out} strokeWidth={5} /> : null}
        {d.obi ? <path d={`M ${-62 * pad} -168 Q 0 -156 ${62 * pad} -168 L ${64 * pad} -122 Q 0 -110 ${-64 * pad} -122 Z`} fill={d.obi} {...out} strokeWidth={5} /> : null}
        {d.toga ? (
          <g>
            <path d="M -44 -262 Q 30 -200 58 -96 L 30 -88 Q 6 -180 -60 -226 Z" fill={d.toga} {...out} strokeWidth={5} />
            <path d="M -52 -250 Q -78 -200 -66 -120 L -46 -118 Q -54 -190 -30 -244 Z" fill={d.toga} {...out} strokeWidth={5} />
          </g>
        ) : null}
        {!d.obi && !d.toga && (d.belt || d.robe) ? <path d="M -62 -142 Q 0 -126 62 -142" fill="none" stroke="#4A2F1C" strokeWidth={14} /> : null}
        {who === "scholar" ? <path d="M -22 -258 L 4 -206 L 30 -258 Z" fill={d.trim} {...out} strokeWidth={4} /> : null}
        <g transform={`translate(2 ${-308 + hem * 0})`}>
          <Head who={who} expr={e} talk={talk} seed={seed} />
        </g>
        {item && pose !== "poke" ? <g transform={`translate(${(R[2][0] + L[2][0]) / 2} ${(R[2][1] + L[2][1]) / 2})`}>{item}</g> : null}
        {item && pose === "poke" ? <g transform={`translate(${R[2][0]} ${R[2][1]})`}>{item}</g> : null}
        <Hose p={R} w={26} c={sleeve} />
        <circle cx={R[2][0]} cy={R[2][1]} r={17} fill={skin} {...out} />
      </g>
    </g>
  );
};

/** Someone asleep on the floor/in straw: head at left, blanket mound to the right. */
export const Sleeper: React.FC<{ x: number; y: number; s?: number; who: Who; blanket?: string; flip?: boolean; expr?: Expr; seed?: number; move?: number }> = ({ x, y, s = 1, who, blanket = "#6C5A48", flip, expr = "sleep", seed = 1, move = 0 }) => {
  const f = useCurrentFrame() + seed * 23;
  const b = Math.sin(f / 18) * 5;
  const j = expr === "cold" ? Math.sin(f * 1.7) * 3 : 0;
  return (
    <g transform={`translate(${x + j} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={120} cy={2} rx={240} ry={18} fill="#000" opacity={0.22} />
      <g transform={`translate(-60 ${-58 - move * 10}) rotate(${-14 + move * 8})`}>
        <Head who={who} expr={expr} seed={seed} look={6} />
      </g>
      <path d={`M -36 0 C -44 -70 -6 ${-112 - b} 70 ${-108 - b} C 160 ${-118 - b - move * 20} 190 ${-70 - b} 270 -70 C 340 -70 350 -20 346 0 Z`} fill={blanket} {...out} />
      <path d={`M 40 ${-90 - b} Q 60 -40 46 -6 M 150 ${-92 - b} Q 168 -50 160 -6 M 250 -60 Q 262 -30 256 -6`} fill="none" stroke={T.ink} strokeWidth={4} opacity={0.4} />
    </g>
  );
};
