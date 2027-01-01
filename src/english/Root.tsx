import { Composition } from "remotion";
import { FlagQuiz, QUIZ04_SECONDS } from "./FlagQuiz";
import { GeoTest, QUIZ03_SECONDS } from "./GeoTest";
import { LetterQuiz, QUIZ01_SECONDS } from "./LetterQuiz";
import { MapQuiz, QUIZ05_SECONDS } from "./MapQuiz";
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
    <Composition
      id="Quiz03-GeographyTest"
      component={GeoTest}
      durationInFrames={Math.round(QUIZ03_SECONDS * 30)}
      fps={30}
      width={1920}
      height={1080}
    />
    <Composition
      id="Quiz04-60Flags"
      component={FlagQuiz}
      durationInFrames={Math.round(QUIZ04_SECONDS * 30)}
      fps={30}
      width={1920}
      height={1080}
    />
    <Composition
      id="Quiz05-197Countries"
      component={MapQuiz}
      durationInFrames={Math.round(QUIZ05_SECONDS * 30)}
      fps={30}
      width={1920}
      height={1080}
    />
  </>
);
