import { Composition } from 'remotion';
import { MyComposition } from './Composition';
import { Thumbnail } from './Thumbnail';
import { LineChartRace } from './line';
import { LineThumbnail } from './linethumnail';
import { ChessLineChartRace } from './ChessLineChart';
import { ChessLineThumbnail } from './ChessLineThumbnail';
import { NflComposition } from './NflComposition';
import { NflThumbnail } from './NflThumbnail';
import { GeniusCharactersComposition } from './GeniusCharactersComposition';
import { GeniusCharactersThumbnail } from './GeniusCharactersThumbnail';
import { TOTAL_RACE_DURATION_FRAMES, OUTRO_DURATION_IN_FRAMES } from './data';
import { NFL_DURATION_IN_FRAMES, NFL_FPS } from './nflData';
import { GENIUS_DURATION_IN_FRAMES, GENIUS_FPS } from './geniusCharactersData';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="GeniusCharactersRace"
        component={GeniusCharactersComposition}
        durationInFrames={GENIUS_DURATION_IN_FRAMES}
        fps={GENIUS_FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="GeniusCharactersThumbnail"
        component={GeniusCharactersThumbnail}
        durationInFrames={1}
        fps={GENIUS_FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="NflBarChartRace"
        component={NflComposition}
        durationInFrames={NFL_DURATION_IN_FRAMES}
        fps={NFL_FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="NflThumbnail"
        component={NflThumbnail}
        durationInFrames={1}
        fps={NFL_FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="ChessLineChartRace"
        component={ChessLineChartRace}
        durationInFrames={6930}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ChessLineThumbnail"
        component={ChessLineThumbnail}
        durationInFrames={1}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="LineChartRace"
        component={LineChartRace}
        durationInFrames={3700}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="LineThumbnail"
        component={LineThumbnail}
        durationInFrames={1}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="BarChartRace"
        component={MyComposition}
        durationInFrames={TOTAL_RACE_DURATION_FRAMES + OUTRO_DURATION_IN_FRAMES}
        fps={60}
        width={1920}
        height={1080}
      />
      <Composition
        id="Thumbnail"
        component={Thumbnail}
        durationInFrames={1}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};