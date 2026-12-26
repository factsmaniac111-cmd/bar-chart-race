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
    id: 'avengers_endgame',
    name: 'Endgame',
    rating: '8.4',
    color: '#5b21b6',
    value: 2942.724663,
    width: 1410,
    avatar: 'rdj_movies/avengers_endgame.jpg',
  },
  {
    id: 'avengers_infinity_war',
    name: 'Infinity War',
    rating: '8.4',
    color: '#b45309',
    value: 2048.158241,
    width: 1170,
    avatar: 'rdj_movies/avengers_infinity_war.jpg',
  },
  {
    id: 'the_avengers',
    name: 'The Avengers',
    rating: '8.0',
    color: '#1d4ed8',
    value: 1515.100211,
    width: 1010,
    avatar: 'rdj_movies/the_avengers.jpg',
  },
  {
    id: 'avengers_age_of_ultron',
    name: 'Age of Ultron',
    rating: '7.3',
    color: '#991b1b',
    value: 1395.316979,
    width: 960,
    avatar: 'rdj_movies/avengers_age_of_ultron.jpg',
  },
  {
    id: 'avengers_doomsday',
    name: 'Doomsday',
    rating: '6.8',
    color: '#166534',
    value: 1277.739013,
    width: 915,
    avatar: 'rdj_movies/avengers_doomsday.jpg',
  },
  {
    id: 'iron_man_3',
    name: 'Iron Man 3',
    rating: '7.1',
    color: '#b91c1c',
    value: 1214.630956,
    width: 880,
    avatar: 'rdj_movies/iron_man_3.jpg',
  },
  {
    id: 'captain_america_civil_war',
    name: 'Civil War',
    rating: '7.8',
    color: '#1e3a8a',
    value: 1151.899586,
    width: 845,
    avatar: 'rdj_movies/captain_america_civil_war.jpg',
  },
  {
    id: 'oppenheimer',
    name: 'Oppenheimer',
    rating: '8.2',
    color: '#ea580c',
    value: 986.191991,
    width: 785,
    avatar: 'rdj_movies/oppenheimer.jpg',
  },
  {
    id: 'spider_man_homecoming',
    name: 'Homecoming',
    rating: '7.4',
    color: '#e11d48',
    value: 883.830222,
    width: 740,
    avatar: 'rdj_movies/spider_man_homecoming.jpg',
  },
  {
    id: 'iron_man_2',
    name: 'Iron Man 2',
    rating: '6.9',
    color: '#dc2626',
    value: 621.156389,
    width: 645,
    avatar: 'rdj_movies/iron_man_2.jpg',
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

      {/* Top 10 RDJ Movies Bars */}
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
              logoScale={1.0}
              imageScale={1.05}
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
