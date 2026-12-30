import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Bar, UNIFIED_FONT } from './Bar';
import { geniusRaceData } from './geniusCharactersData';
import { formatScore } from './GeniusCharactersComposition';

const MAX_THUMBNAIL_BARS = 10;
const THUMB_BAR_GAP = 12;
const THUMB_TOP_OFFSET = 0;

const getThumbBarHeight = (rank: number): number => {
  const clampedRank = Math.max(0, Math.min(MAX_THUMBNAIL_BARS - 1, rank));
  return 112 - (clampedRank / (MAX_THUMBNAIL_BARS - 1)) * 30;
};

const THUMB_RANK_Y: number[] = [];
let accumulatedThumbY = THUMB_TOP_OFFSET;
for (let r = 0; r <= MAX_THUMBNAIL_BARS; r++) {
  THUMB_RANK_Y.push(accumulatedThumbY);
  const h = getThumbBarHeight(r);
  accumulatedThumbY += h + THUMB_BAR_GAP;
}

const getThumbY = (rank: number): number => {
  const clamped = Math.max(0, Math.min(MAX_THUMBNAIL_BARS - 1, rank));
  return THUMB_RANK_Y[clamped];
};

const THUMB_WIDTHS = [1420, 1290, 1180, 1080, 1000, 930, 860, 810, 760, 710];

export const GeniusCharactersThumbnail: React.FC = () => {
  const finalStep = geniusRaceData[geniusRaceData.length - 1];
  const top10 = [...finalStep.participants]
    .map((ch) => (ch.id === 'patrick_jane' ? { ...ch, value: 99 } : ch))
    .sort((a, b) => b.value - a.value)
    .slice(0, MAX_THUMBNAIL_BARS);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#ffffff',
        fontFamily: UNIFIED_FONT,
        overflow: 'hidden',
      }}
    >
      {/* Crisp White Background with subtle grid lines (exact match to Thumbnail.tsx) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(0, 0, 0, 0.035) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 0, 0, 0.035) 1px, transparent 1px)
          `,
          backgroundSize: '70px 70px',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '1080px',
          zIndex: 10,
        }}
      >
        {top10.map((ch, index) => {
          const animY = getThumbY(index);
          const barHeight = getThumbBarHeight(index);
          const isLeader = index === 0;
          const thumbFontSize =
            index === 0
              ? '66px'
              : index === 1
              ? '58px'
              : ch.name.length > 15
              ? `${Math.round(barHeight * 0.44)}px`
              : `${Math.round(barHeight * 0.52)}px`;

          return (
            <Bar
              key={ch.id}
              id={ch.id}
              name={ch.name}
              rating={ch.imdbRating}
              ratingFontSize={Math.round(barHeight * 0.46)}
              color={ch.color}
              avatar={ch.avatar}
              value={ch.value}
              formatValue={formatScore}
              width={THUMB_WIDTHS[index]}
              translateY={animY}
              opacity={1}
              height={barHeight}
              logoScale={1.25}
              imageScale={1.04}
              isLeader={isLeader}
              zIndex={40 - index}
              rank={index}
              smoothedRank={index}
              frame={0}
              nameFontSize={thumbFontSize}
              numberColor={isLeader ? '#b45309' : '#0f172a'}
              imagePosition="center 15%"
            />
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
