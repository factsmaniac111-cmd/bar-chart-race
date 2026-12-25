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

// Cumulative Y positions for thumbnail bars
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

const THUMBNAIL_CHANNELS = [
  {
    id: 'game_of_thrones',
    name: 'Game of Thrones',
    country: 'uk',
    color: '#1e293b',
    value: 3824.619427,
    width: 1470,
    avatar: 'web_series/game_of_thrones.jpg',
    rating: '9.2',
  },
  {
    id: 'stranger_things',
    name: 'Stranger Things',
    country: 'usa',
    color: '#dc2626',
    value: 2241.843159,
    width: 1110,
    avatar: 'web_series/stranger_things.jpg',
    rating: '8.7',
  },
  {
    id: 'squid_game',
    name: 'Squid Game',
    country: 'south_korea',
    color: '#db2777',
    value: 2043.412983,
    width: 1000,
    avatar: 'web_series/squid_game.jpg',
    rating: '8.0',
  },
  {
    id: 'the_mandalorian',
    name: 'The Mandalorian',
    country: 'usa',
    color: '#0369a1',
    value: 1542.374821,
    width: 970,
    avatar: 'web_series/the_mandalorian.jpg',
    rating: '8.6',
  },
  {
    id: 'yellowstone',
    name: 'Yellowstone',
    country: 'usa',
    color: '#ca8a04',
    value: 1419.926413,
    width: 945,
    avatar: 'web_series/yellowstone.jpg',
    rating: '8.7',
  },
  {
    id: 'bridgerton',
    name: 'Bridgerton',
    country: 'uk',
    color: '#7c3aed',
    value: 1321.281649,
    width: 900,
    avatar: 'web_series/bridgerton.jpg',
    rating: '7.4',
  },
  {
    id: 'the_boys',
    name: 'The Boys',
    country: 'usa',
    color: '#0284c7',
    value: 1308.738265,
    width: 820,
    avatar: 'web_series/the_boys.jpg',
    rating: '8.6',
  },
  {
    id: 'wednesday',
    name: 'Wednesday',
    country: 'usa',
    color: '#0f172a',
    value: 1292.192734,
    width: 790,
    avatar: 'web_series/wednesday.jpg',
    rating: '8.0',
  },
  {
    id: 'house_of_the_dragon',
    name: 'House of the Dragon',
    country: 'usa',
    color: '#991b1b',
    value: 1238.683517,
    width: 760,
    avatar: 'web_series/house_of_the_dragon.jpg',
    rating: '8.3',
  },
  {
    id: 'money_heist',
    name: 'Money Heist',
    country: 'spain',
    color: '#b91c1c',
    value: 1189.549128,
    width: 625,
    avatar: 'web_series/money_heist.jpg',
    rating: '8.2',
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

      {/* Visible Bars: Both Width (Thickness) and Length Increase towards the Top */}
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
        {THUMBNAIL_CHANNELS.map((channel, index) => {
          const animY = getThumbY(index);
          const barHeight = getThumbBarHeight(index);
          const isLeader = index === 0;
          const thumbFontSize =
            index === 0
              ? '82px'
              : index === 1
              ? '76px'
              : `${Math.round(barHeight * 0.66)}px`;

          return (
            <Bar
              key={channel.id}
              id={channel.id}
              name={channel.name}
              country={channel.country}
              color={channel.color}
              avatar={channel.avatar}
              value={channel.value}
              width={channel.width}
              translateY={animY}
              opacity={1}
              height={barHeight}
              logoScale={1.85}
              imageScale={1.08}
              isLeader={isLeader}
              zIndex={40 - index}
              rank={index}
              smoothedRank={index}
              frame={0}
              simpleColor={false}
              nameFontSize={thumbFontSize}
              numberColor={isLeader ? '#b45309' : '#0f172a'}
              imagePosition="center center"
              rating={channel.rating}
            />
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
