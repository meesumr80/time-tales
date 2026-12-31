import { Composition } from "remotion";
import { LetterQuiz, QUIZ01_SECONDS } from "./LetterQuiz";
import { QUIZ02_SECONDS, StateQuiz } from "./StateQuiz";

export const EnglishRoot: React.FC = () => (
  <>
    <Composition
      id="Quiz01-First2Letters"
      component={LetterQuiz}
      durationInFrames={Math.round(QUIZ01_SECONDS * 30)}
      fps={30}
      width={1920}
      height={1080}
    />
    <Composition
      id="Quiz02-StateCapitals"
      component={StateQuiz}
      durationInFrames={Math.round(QUIZ02_SECONDS * 30)}
      fps={30}
      width={1920}
      height={1080}
    />
  </>
);
