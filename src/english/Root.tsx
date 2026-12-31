import { Composition } from "remotion";
import { LetterQuiz, QUIZ01_SECONDS } from "./LetterQuiz";

export const EnglishRoot: React.FC = () => (
  <Composition
    id="Quiz01-First2Letters"
    component={LetterQuiz}
    durationInFrames={Math.round(QUIZ01_SECONDS * 30)}
    fps={30}
    width={1920}
    height={1080}
  />
);
