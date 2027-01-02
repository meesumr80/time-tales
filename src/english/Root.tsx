import { Composition } from "remotion";
import { ClueQuiz, QUIZ06_SECONDS } from "./ClueQuiz";
import { EmojiQuiz, QUIZ07_SECONDS } from "./EmojiQuiz";
import { QUIZ08_SECONDS, SecretQuiz } from "./SecretQuiz";
import { FlagQuiz, QUIZ04_SECONDS } from "./FlagQuiz";
import { GeoTest, QUIZ03_SECONDS } from "./GeoTest";
import { LetterQuiz, QUIZ01_SECONDS } from "./LetterQuiz";
import { MapQuiz, QUIZ05_SECONDS } from "./MapQuiz";
import { QUIZ02_SECONDS, StateQuiz } from "./StateQuiz";
import { QUIZ09_SECONDS, VowelQuiz } from "./VowelQuiz";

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
    <Composition
      id="Quiz06-50States3Clues"
      component={ClueQuiz}
      durationInFrames={Math.round(QUIZ06_SECONDS * 30)}
      fps={30}
      width={1920}
      height={1080}
    />
    <Composition
      id="Quiz07-EmojiWords"
      component={EmojiQuiz}
      durationInFrames={Math.round(QUIZ07_SECONDS * 30)}
      fps={30}
      width={1920}
      height={1080}
    />
    <Composition
      id="Quiz08-SecretLetters"
      component={SecretQuiz}
      durationInFrames={Math.round(QUIZ08_SECONDS * 30)}
      fps={30}
      width={1920}
      height={1080}
    />
    <Composition
      id="Quiz09-StatesNoVowels"
      component={VowelQuiz}
      durationInFrames={Math.round(QUIZ09_SECONDS * 30)}
      fps={30}
      width={1920}
      height={1080}
    />
  </>
);
