import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Bar, UNIFIED_FONT } from './Bar';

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

const THUMBNAIL_MOVIES = [
  {
    id: 'deadpool_2',
    name: 'Deadpool 2',
    rating: '7.6',
    color: '#b91c1c',
    value: 786.4,
    width: 1410,
    avatar: 'brad_pitt_movies/deadpool_2.jpg',
  },
  {
    id: 'f1',
    name: 'F1',
    rating: '7.6',
    color: '#dc2626',
    value: 634.1,
    width: 1230,
    avatar: 'brad_pitt_movies/f1.jpg',
  },
  {
    id: 'world_war_z',
    name: 'World War Z',
    rating: '7.0',
    color: '#334155',
    value: 540.0,
    width: 1120,
    avatar: 'brad_pitt_movies/world_war_z.jpg',
  },
  {
    id: 'troy',
    name: 'Troy',
    rating: '7.3',
    color: '#b45309',
    value: 497.4,
    width: 1060,
    avatar: 'brad_pitt_movies/troy.jpg',
  },
  {
    id: 'mr_and_mrs_smith',
    name: 'Mr. & Mrs. Smith',
    rating: '6.5',
    color: '#991b1b',
    value: 486.1,
    width: 1030,
    avatar: 'brad_pitt_movies/mr_and_mrs_smith.jpg',
  },
  {
    id: 'oceans_eleven',
    name: "Ocean's Eleven",
    rating: '7.7',
    color: '#1e3a8a',
    value: 450.7,
    width: 970,
    avatar: 'brad_pitt_movies/oceans_eleven.jpg',
  },
  {
    id: 'once_upon_a_time_in_hollywood',
    name: 'Once Upon a Time',
    rating: '7.6',
    color: '#ea580c',
    value: 379.2,
    width: 920,
    avatar: 'brad_pitt_movies/once_upon_a_time_in_hollywood.jpg',
  },
  {
    id: 'se7en',
    name: 'Se7en',
    rating: '8.6',
    color: '#1f2937',
    value: 329.9,
    width: 850,
    avatar: 'brad_pitt_movies/se7en.jpg',
  },
  {
    id: 'inglourious_basterds',
    name: 'Inglourious Basterds',
    rating: '8.4',
    color: '#7f1d1d',
    value: 321.0,
    width: 820,
    avatar: 'brad_pitt_movies/inglourious_basterds.jpg',
  },
  {
    id: 'fight_club',
    name: 'Fight Club',
    rating: '8.8',
    color: '#db2777',
    value: 100.8,
    width: 670,
    avatar: 'brad_pitt_movies/fight_club.jpg',
  },
];

export const Thumbnail: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#ffffff',
        fontFamily: UNIFIED_FONT,
        overflow: 'hidden',
      }}
    >
      {/* Crisp White Background with subtle grid lines */}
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

      {/* Iconic Brad Pitt Movies Bars */}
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
        {THUMBNAIL_MOVIES.map((movie, index) => {
          const animY = getThumbY(index);
          const barHeight = getThumbBarHeight(index);
          const isLeader = index === 0;
          const thumbFontSize =
            index === 0
              ? '80px'
              : index === 1
              ? '72px'
              : movie.name.length > 13
              ? `${Math.round(barHeight * 0.56)}px`
              : `${Math.round(barHeight * 0.64)}px`;

          return (
            <Bar
              key={movie.id}
              id={movie.id}
              name={movie.name}
              country="usa"
              color={movie.color}
              avatar={movie.avatar}
              value={movie.value}
              width={movie.width}
              translateY={animY}
              opacity={1}
              height={barHeight}
              logoScale={1.75}
              imageScale={1.06}
              isLeader={isLeader}
              zIndex={40 - index}
              rank={index}
              smoothedRank={index}
              frame={0}
              simpleColor={false}
              nameFontSize={thumbFontSize}
              numberColor={isLeader ? '#b45309' : '#0f172a'}
              imagePosition="center 20%"
              rating={movie.rating}
            />
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
