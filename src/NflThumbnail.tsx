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

// EXACT same staircase geometry & visual style as src/Thumbnail.tsx
const THUMBNAIL_NFL_PLAYERS = [
  {
    id: 'patrick_mahomes',
    name: 'Patrick Mahomes',
    teamLogo: 'nfl_logos/KC.png',
    color: '#E31837',
    value: 63.1,
    width: 1410,
    avatar: 'nfl_players/patrick_mahomes.jpg',
  },
  {
    id: 'dak_prescott',
    name: 'Dak Prescott',
    teamLogo: 'nfl_logos/DAL.png',
    color: '#041E42',
    value: 60.0,
    width: 1230,
    avatar: 'nfl_players/dak_prescott.jpg',
  },
  {
    id: 'joe_burrow',
    name: 'Joe Burrow',
    teamLogo: 'nfl_logos/CIN.png',
    color: '#EA4C14',
    value: 55.0,
    width: 1120,
    avatar: 'nfl_players/joe_burrow.jpg',
  },
  {
    id: 'josh_allen',
    name: 'Josh Allen',
    teamLogo: 'nfl_logos/BUF.png',
    color: '#00338D',
    value: 55.0,
    width: 1060,
    avatar: 'nfl_players/josh_allen.jpg',
  },
  {
    id: 'jordan_love',
    name: 'Jordan Love',
    teamLogo: 'nfl_logos/GB.png',
    color: '#203731',
    value: 55.0,
    width: 1030,
    avatar: 'nfl_players/jordan_love.jpg',
  },
  {
    id: 'trevor_lawrence',
    name: 'Trevor Lawrence',
    teamLogo: 'nfl_logos/JAX.png',
    color: '#006778',
    value: 55.0,
    width: 970,
    avatar: 'nfl_players/trevor_lawrence.jpg',
  },
  {
    id: 'matthew_stafford',
    name: 'Matthew Stafford',
    teamLogo: 'nfl_logos/LAR.png',
    color: '#003594',
    value: 55.0,
    width: 920,
    avatar: 'nfl_players/matthew_stafford.jpg',
  },
  {
    id: 'baker_mayfield',
    name: 'Baker Mayfield',
    teamLogo: 'nfl_logos/TB.png',
    color: '#B01E28',
    value: 55.0,
    width: 850,
    avatar: 'nfl_players/baker_mayfield.jpg',
  },
  {
    id: 'tua_tagovailoa',
    name: 'Tua Tagovailoa',
    teamLogo: 'nfl_logos/MIA.png',
    color: '#008E97',
    value: 53.1,
    width: 820,
    avatar: 'nfl_players/tua_tagovailoa.jpg',
  },
  {
    id: 'brock_purdy',
    name: 'Brock Purdy',
    teamLogo: 'nfl_logos/SF.png',
    color: '#AA0000',
    value: 53.0,
    width: 670,
    avatar: 'nfl_players/brock_purdy.jpg',
  },
];

export const NflThumbnail: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#ffffff',
        fontFamily: UNIFIED_FONT,
        overflow: 'hidden',
      }}
    >
      {/* Crisp White Background with subtle grid lines (EXACT match to src/Thumbnail.tsx) */}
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

      {/* Highest-Paid NFL Players Bars */}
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
        {THUMBNAIL_NFL_PLAYERS.map((player, index) => {
          const animY = getThumbY(index);
          const barHeight = getThumbBarHeight(index);
          const isLeader = index === 0;
          const thumbFontSize =
            index === 0
              ? '80px'
              : index === 1
              ? '72px'
              : player.name.length > 13
              ? `${Math.round(barHeight * 0.56)}px`
              : `${Math.round(barHeight * 0.64)}px`;

          return (
            <Bar
              key={player.id}
              id={player.id}
              name={player.name}
              country="usa"
              color={player.color}
              avatar={player.avatar}
              value={player.value}
              width={player.width}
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
              teamLogo={player.teamLogo}
            />
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
