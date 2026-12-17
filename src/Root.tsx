import { Composition, Still } from "remotion";
import { EP01_DURATION, Episode01 } from "./episodes/ep01/Episode01";
import { EP02_DURATION, Episode02 } from "./episodes/ep02/Episode02";
import { EP03_DURATION, Episode03 } from "./episodes/ep03/Episode03";
import { EP04_DURATION, Episode04 } from "./episodes/ep04/Episode04";
import { TT03MedievalCastles, TT03_DURATION } from "./episodes/tt03/TT03MedievalCastles";
import { CASTLES_DURATION, CastlesEpisode } from "./episodes/castles/CastlesEpisode";
import { PAPER_DURATION, PaperEpisode } from "./episodes/paper/PaperEpisode";
import { COLOSSEUM_DURATION, ColosseumEpisode } from "./episodes/colosseum/ColosseumEpisode";
import { CLOCKS_DURATION, ClocksEpisode } from "./episodes/clocks/ClocksEpisode";
import { TOILET_DURATION, ToiletEpisode } from "./episodes/toilet/ToiletEpisode";
import { TOILETS_DURATION, ToiletsEpisode } from "./episodes/toilets/ToiletsEpisode";
import { HAIR_DURATION, HairEpisode } from "./episodes/hair/HairEpisode";
import { WINTER_DURATION, WinterEpisode } from "./episodes/winter/WinterEpisode";
import { FRIDGE_DURATION, FridgeEpisode } from "./episodes/fridge/FridgeEpisode";
import { ThumbCan, ThumbPig, ThumbShip } from "./episodes/fridge/Thumbnails";
import { CharacterShowcase, SHOWCASE_DURATION } from "./showcase/CharacterShowcase";
import { STYLE_SAMPLE_DURATION, StyleSample } from "./showcase/StyleSample";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Ep01-PyramidStones"
        component={Episode01}
        durationInFrames={EP01_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep02-RomanConcrete"
        component={Episode02}
        durationInFrames={EP02_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep03-SurgeryBeforeAnesthesia"
        component={Episode03}
        durationInFrames={EP03_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep04-RomanAqueducts"
        component={Episode04}
        durationInFrames={EP04_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="TT03-MedievalCastles"
        component={TT03MedievalCastles}
        durationInFrames={TT03_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="TimeTales-Castles"
        component={CastlesEpisode}
        durationInFrames={CASTLES_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="TimeTales-ToiletPaper"
        component={ToiletEpisode}
        durationInFrames={TOILET_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="TimeTales-Hair"
        component={HairEpisode}
        durationInFrames={HAIR_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="TimeTales-Winter"
        component={WinterEpisode}
        durationInFrames={WINTER_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="TimeTales-Fridge"
        component={FridgeEpisode}
        durationInFrames={FRIDGE_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Still id="Thumb-Fridge-A" component={ThumbCan} width={1280} height={720} />
      <Still id="Thumb-Fridge-B" component={ThumbShip} width={1280} height={720} />
      <Still id="Thumb-Fridge-C" component={ThumbPig} width={1280} height={720} />
      <Composition
        id="TimeTales-Toilets"
        component={ToiletsEpisode}
        durationInFrames={TOILETS_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="TimeTales-Clocks"
        component={ClocksEpisode}
        durationInFrames={CLOCKS_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="TimeTales-Colosseum"
        component={ColosseumEpisode}
        durationInFrames={COLOSSEUM_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="TimeTales-PaperHouses"
        component={PaperEpisode}
        durationInFrames={PAPER_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="CharacterShowcase"
        component={CharacterShowcase}
        durationInFrames={SHOWCASE_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="StyleSample"
        component={StyleSample}
        durationInFrames={STYLE_SAMPLE_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
