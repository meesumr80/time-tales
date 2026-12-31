import { loadFont as loadBody } from "@remotion/google-fonts/Fredoka";
import { loadFont as loadEmoji } from "@remotion/google-fonts/NotoColorEmoji";
import { loadFont as loadDisplay } from "@remotion/google-fonts/TitanOne";
import { Easing, interpolate } from "remotion";

export const display = loadDisplay("normal", { subsets: ["latin"] }).fontFamily;
export const body = loadBody("normal", {
  weights: ["600"],
  subsets: ["latin"],
}).fontFamily;
// Noto Color Emoji is open source (SIL OFL)
export const emojiFont = loadEmoji("normal", {
  ignoreTooManyRequestsWarning: true,
}).fontFamily;

export const NAVY = "#101B3B";
export const CREAM = "#FFF8E7";
export const YELLOW = "#FFD23F";

export const LEVELS = [
  { name: "EASY", main: "#19B37D", dark: "#0B6B55", points: "1 POINT" },
  { name: "MEDIUM", main: "#F28C28", dark: "#A84B12", points: "1 POINT" },
  { name: "HARD", main: "#E5484D", dark: "#8E1D3A", points: "1 POINT" },
  { name: "IMPOSSIBLE", main: "#8B5CF6", dark: "#40218F", points: "2 POINTS" },
];
export const NEUTRAL = { main: "#2F6FED", dark: "#15307F" };

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

/** 0 to 1 with overshoot, starting at `at` seconds */
export const pop = (t: number, at: number, dur = 0.35) =>
  interpolate(t, [at, at + dur], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.back(1.8)),
  });

/** 0 to 1, soft start and end */
export const ease = (t: number, a: number, b: number) =>
  interpolate(t, [a, b], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
