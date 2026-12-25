import React, { useMemo } from 'react';
import {
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  Img,
  Audio,
  staticFile,
} from 'remotion';
import {
  CHESS_PLAYERS,
  CHESS_TIME_SERIES,
  ChessPlayerInfo,
} from './chessLineData';

// Overall Video Dimensions (1920x1080 Full HD) — exact match to LineChartRace
const CHART_WIDTH = 1920;
const CHART_HEIGHT = 1080;

// Layout: Left section for Line Chart (75% = 1440px), Right section for Live Leaderboard (25% = 480px)
const CHART_SECTION_WIDTH = 1440;

const MARGIN = {
  top: 135,
  right: 320, // generous space on right for big 116px portraits and 42px/38px value labels
  bottom: 125, // space for X-axis year ticks
  left: 170, // space for large 38px Y-axis ticks
};

const PLOT_X_MIN = MARGIN.left;
const PLOT_X_MAX = CHART_SECTION_WIDTH - MARGIN.right;
const PLOT_Y_MIN = MARGIN.top;
const PLOT_Y_MAX = CHART_HEIGHT - MARGIN.bottom;

const START_YEAR = 1950.0;
const END_YEAR = 2026.99; // Runs cleanly through December 2026
const WINDOW_SPAN = 5.0; // Exact 5-year visible window
const MAX_VISIBLE_PLAYERS = 5; // Top 5 contenders shown on chart simultaneously
const MIN_Y_SPAN = 48; // Tight smart Elo range so close contenders spread apart vertically

const MISSING_AVATARS = new Set(['andrei-sokolov']);

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

// Concise name for large 36px line-tip labels and 43px leaderboard rows
function getShortName(fullName: string): string {
  const overrides: Record<string, string> = {
    'Rameshbabu Praggnanandhaa': 'Pragg',
    'Maxime Vachier-Lagrave': 'MVL',
    'Shakhriyar Mamedyarov': 'Mamedyarov',
    'Nodirbek Abdusattorov': 'Abdusattorov',
    'Ian Nepomniachtchi': 'Nepo',
    'Viswanathan Anand': 'Anand',
    'Mikhail Botvinnik': 'Botvinnik',
    'Vassily Smyslov': 'Smyslov',
    'Tigran Petrosian': 'Petrosian',
    'Vladimir Kramnik': 'Kramnik',
    'Alexander Morozevich': 'Morozevich',
    'Alexander Grischuk': 'Grischuk',
    'Alexander Beliavsky': 'Beliavsky',
    'Lev Polugaevsky': 'Polugaevsky',
    'Ljubomir Ljubojevic': 'Ljubojevic',
    'Svetozar Gligoric': 'Gligoric',
    'Jonathan Speelman': 'Speelman',
    'Samuel Reshevsky': 'Reshevsky',
    'Isaac Boleslavsky': 'Boleslavsky',
    'Fabiano Caruana': 'Caruana',
    'Hikaru Nakamura': 'Nakamura',
    'Magnus Carlsen': 'Carlsen',
    'Garry Kasparov': 'Kasparov',
    'Anatoly Karpov': 'Karpov',
    'Bobby Fischer': 'Fischer',
    'Veselin Topalov': 'Topalov',
    'Boris Spassky': 'Spassky',
    'Viktor Korchnoi': 'Korchnoi',
    'Mikhail Tal': 'Tal',
    'Levon Aronian': 'Aronian',
    'Alireza Firouzja': 'Firouzja',
    'Arjun Erigaisi': 'Erigaisi',
    'Gukesh Dommaraju': 'Gukesh',
    'Javokhir Sindarov': 'Sindarov',
    'David Bronstein': 'Bronstein',
    'Paul Keres': 'Keres',
    'Vasyl Ivanchuk': 'Ivanchuk',
    'Sergey Karjakin': 'Karjakin',
    'Teimour Radjabov': 'Radjabov',
    'Alexander Kotov': 'Kotov',
    'Salomon Flohr': 'Flohr',
    'Miguel Najdorf': 'Najdorf',
    'Reuben Fine': 'Fine',
    'Efim Geller': 'Geller',
    'Laszlo Szabo': 'Szabo',
    'Mark Taimanov': 'Taimanov',
    'Yuri Averbakh': 'Averbakh',
    'Leonid Stein': 'Stein',
    'Bent Larsen': 'Larsen',
    'Lajos Portisch': 'Portisch',
    'Henrique Mecking': 'Mecking',
    'Robert Hubner': 'Hubner',
    'Jan Timman': 'Timman',
    'Vlastimil Hort': 'Hort',
    'Ulf Andersson': 'Andersson',
    'Zoltan Ribli': 'Ribli',
    'Rafael Vaganian': 'Vaganian',
    'John Nunn': 'Nunn',
    'Artur Yusupov': 'Yusupov',
    'Andrei Sokolov': 'Sokolov',
    'Nigel Short': 'Short',
    'Valery Salov': 'Salov',
    'Gyula Sax': 'Sax',
    'Mikhail Gurevich': 'Gurevich',
    'Boris Gelfand': 'Gelfand',
    'Evgeny Bareev': 'Bareev',
    'Jaan Ehlvest': 'Ehlvest',
    'Gata Kamsky': 'Kamsky',
    'Alexander Khalifman': 'Khalifman',
    'Alexei Shirov': 'Shirov',
    'Michael Adams': 'Adams',
    'Peter Svidler': 'Svidler',
    'Peter Leko': 'Leko',
    'Ruslan Ponomariov': 'Ponomariov',
    'Judit Polgar': 'Polgar',
    'Etienne Bacrot': 'Bacrot',
    'Dmitry Jakovenko': 'Jakovenko',
    'Sergei Movsesian': 'Movsesian',
    'Vugar Gashimov': 'Gashimov',
    'Leinier Dominguez': 'Dominguez',
    'Ding Liren': 'Ding Liren',
    'Wesley So': 'Wesley So',
    'Anish Giri': 'Anish Giri',
    'Wei Yi': 'Wei Yi',
    'Wang Yue': 'Wang Yue',
  };
  return overrides[fullName] || fullName.split(' ').slice(-1)[0];
}

// Convert year to screen X coordinate
function getX(year: number, currentXMin: number, currentXMax: number): number {
  const norm = (year - currentXMin) / Math.max(0.0001, currentXMax - currentXMin);
  return PLOT_X_MIN + norm * (PLOT_X_MAX - PLOT_X_MIN);
}

// Convert Elo rating to screen Y coordinate
function getY(rating: number, yMin: number, yMax: number): number {
  const norm = (rating - yMin) / Math.max(0.0001, yMax - yMin);
  return PLOT_Y_MAX - norm * (PLOT_Y_MAX - PLOT_Y_MIN);
}

// Smoothly interpolate a player's Elo rating at current decimal year using Hermite smoothstep
function getInterpolatedVal(playerId: string, currentYear: number): number | null {
  const lastIndex = CHESS_TIME_SERIES.length - 1;
  if (currentYear <= CHESS_TIME_SERIES[0].year) {
    const v = CHESS_TIME_SERIES[0].values[playerId];
    return v !== undefined ? v : null;
  }
  if (currentYear >= CHESS_TIME_SERIES[lastIndex].year) {
    const v = CHESS_TIME_SERIES[lastIndex].values[playerId];
    return v !== undefined ? v : null;
  }

  let idx = 0;
  while (idx < lastIndex && CHESS_TIME_SERIES[idx + 1].year <= currentYear) {
    idx++;
  }
  const kf1 = CHESS_TIME_SERIES[idx];
  const kf2 = CHESS_TIME_SERIES[idx + 1];
  const v1 = kf1.values[playerId];
  const v2 = kf2.values[playerId];

  if (v1 === undefined && v2 === undefined) return null;

  const t = (currentYear - kf1.year) / (kf2.year - kf1.year);
  const smoothT = t * t * (3 - 2 * t);

  if (v1 !== undefined && v2 !== undefined) {
    return v1 + (v2 - v1) * smoothT;
  }
  if (v1 !== undefined && t < 0.65) {
    return v1;
  }
  if (v2 !== undefined && t > 0.35) {
    return v2;
  }
  return null;
}

// Convert decimal year to Month and Year strings — exact match to LineChartRace
function formatYearMonth(decimalYear: number): { month: string; year: number } {
  const year = Math.min(2026, Math.floor(decimalYear));
  const frac = Math.max(0, decimalYear - year);
  const monthIndex = Math.min(11, Math.max(0, Math.floor(frac * 12)));
  const months = [
    'JANUARY',
    'FEBRUARY',
    'MARCH',
    'APRIL',
    'MAY',
    'JUNE',
    'JULY',
    'AUGUST',
    'SEPTEMBER',
    'OCTOBER',
    'NOVEMBER',
    'DECEMBER',
  ];
  return { month: months[monthIndex], year };
}

// Catmull-Rom to Cubic Bezier path generator — exact match to LineChartRace
function catmullRom2bezier(
  points: Array<{ x: number; y: number }>,
  k = 0.5
): string {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  if (points.length === 2) {
    return `M ${points[0].x} ${points[0].y} L ${points[1].x} ${points[1].y}`;
  }

  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = i > 0 ? points[i - 1] : points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = i < points.length - 2 ? points[i + 2] : p2;

    const cp1x = p1.x + ((p2.x - p0.x) / 6) * k;
    const cp1y = p1.y + ((p2.y - p0.y) / 6) * k;
    const cp2x = p2.x - ((p3.x - p1.x) / 6) * k;
    const cp2y = p2.y - ((p3.y - p1.y) / 6) * k;

    d += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  return d;
}

const PlayerAvatar: React.FC<{
  player: ChessPlayerInfo;
  size: number;
  borderWidth?: number;
}> = ({ player, size, borderWidth = 4 }) => {
  const hasAvatar = !MISSING_AVATARS.has(player.id);
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        overflow: 'hidden',
        border: `${borderWidth}px solid ${player.color}`,
        backgroundColor: player.color,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        flexShrink: 0,
      }}
    >
      <span
        style={{
          color: '#ffffff',
          fontWeight: 900,
          fontSize: Math.round(size * 0.36),
          letterSpacing: '-0.5px',
          position: 'absolute',
        }}
      >
        {getInitials(player.name)}
      </span>
      {hasAvatar && (
        <Img
          src={staticFile(player.avatar)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 20%',
            position: 'relative',
            zIndex: 2,
          }}
        />
      )}
    </div>
  );
};

export const ChessLineChartRace: React.FC<{ frameOverride?: number }> = ({
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride !== undefined ? frameOverride : currentFrame;
  const { durationInFrames } = useVideoConfig();

  const totalFrames = durationInFrames > 120 ? durationInFrames : 6930;
  const activeDuration = Math.max(1, totalFrames - 90);
  const currentYear = interpolate(
    frame,
    [0, activeDuration],
    [START_YEAR, END_YEAR],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  const { year: calendarYear } = useMemo(
    () => formatYearMonth(currentYear),
    [currentYear]
  );

  // DYNAMIC CONTINUOUS X-AXIS WINDOW — exact match to LineChartRace
  const currentXMax = useMemo(() => {
    return Math.max(START_YEAR + WINDOW_SPAN, currentYear + 1.25);
  }, [currentYear]);

  const currentXMin = useMemo(() => {
    return currentXMax - WINDOW_SPAN;
  }, [currentXMax]);

  // Generate tick marks for EACH integer year in the visible window (up to 2026)
  const visibleYears = useMemo(() => {
    const startY = Math.max(START_YEAR, Math.floor(currentXMin) - 1);
    const endY = Math.min(2026, Math.ceil(currentXMax) + 1);
    const years: number[] = [];
    for (let y = startY; y <= endY; y++) {
      years.push(y);
    }
    return years;
  }, [currentXMin, currentXMax]);

  // Rank all active contenders at currentYear
  const rankedPlayers = useMemo(() => {
    const list: Array<{ player: ChessPlayerInfo; currentVal: number }> = [];
    for (const playerId of Object.keys(CHESS_PLAYERS)) {
      const currentVal = getInterpolatedVal(playerId, currentYear);
      if (currentVal !== null) {
        list.push({ player: CHESS_PLAYERS[playerId], currentVal });
      }
    }
    return list.sort((a, b) => b.currentVal - a.currentVal);
  }, [currentYear]);

  // SMART DYNAMIC Y-AXIS BOUNDS:
  // Prioritizes the *current* Top 5 rating spread so line-tip portraits stay well separated
  // while still keeping recent curve history visible inside the plot area.
  const { currentYMin, currentYMax } = useMemo(() => {
    const topItems = rankedPlayers.slice(0, MAX_VISIBLE_PLAYERS);
    if (topItems.length === 0) {
      return { currentYMin: 2600, currentYMax: 2800 };
    }

    // Current Top 5 bounds (weighted heavily to maximize portrait separation)
    let currMin = Infinity;
    let currMax = -Infinity;
    for (const item of topItems) {
      if (item.currentVal < currMin) currMin = item.currentVal;
      if (item.currentVal > currMax) currMax = item.currentVal;
    }

    // Soft historical bounds over the last 1.5 years (clamped so an old spike doesn't squash current tips)
    let recentMin = currMin;
    let recentMax = currMax;
    const lookbackStart = Math.max(START_YEAR, currentYear - 1.5);
    const topIds = topItems.map((i) => i.player.id);
    for (let y = lookbackStart; y <= currentYear; y += 0.3) {
      for (const id of topIds) {
        const v = getInterpolatedVal(id, y);
        if (v !== null) {
          if (v < recentMin) recentMin = v;
          if (v > recentMax) recentMax = v;
        }
      }
    }

    // Blend toward current bounds so active portraits stay separated cleanly
    const blend = 0.2;
    const effectiveMin = currMin * (1 - blend) + recentMin * blend;
    const effectiveMax = currMax * (1 - blend) + recentMax * blend;

    const spanRaw = Math.max(MIN_Y_SPAN, effectiveMax - effectiveMin);
    const pad = Math.max(10, spanRaw * 0.14);
    const paddedMin = effectiveMin - pad;
    const paddedMax = effectiveMax + pad;

    return { currentYMin: paddedMin, currentYMax: paddedMax };
  }, [rankedPlayers, currentYear]);

  // Fixed Y-axis levels: 0%, 25%, 50%, 75%, 100% — exact match to LineChartRace
  const gridFractions = [0, 0.25, 0.5, 0.75, 1.0];

  // Generate smooth Catmull-Rom curves for top 6 contenders
  const playerData = useMemo(() => {
    const topContenders = rankedPlayers.slice(0, MAX_VISIBLE_PLAYERS);
    const stepYear = 0.2;
    const startSample = Math.max(START_YEAR, currentXMin - stepYear);

    return topContenders.map(({ player, currentVal }) => {
      const points: Array<{ x: number; y: number }> = [];

      for (let y = startSample; y < currentYear; y += stepYear) {
        const val = getInterpolatedVal(player.id, y);
        if (val !== null) {
          points.push({
            x: getX(y, currentXMin, currentXMax),
            y: getY(val, currentYMin, currentYMax),
          });
        }
      }

      const currentX = getX(currentYear, currentXMin, currentXMax);
      const currentY = getY(currentVal, currentYMin, currentYMax);
      points.push({ x: currentX, y: currentY });

      const pathString = catmullRom2bezier(points, 0.65);

      return {
        player,
        currentVal,
        currentX,
        currentY,
        pathString,
        visible: true,
      };
    });
  }, [rankedPlayers, currentYear, currentYMin, currentYMax, currentXMin, currentXMax]);

  const currentLeader = rankedPlayers[0] || null;

  // COLLISION AVOIDANCE & OVERLAP PREVENTION for both portraits and labels
  const { adjustedLabels, adjustedPortraits } = useMemo(() => {
    const visible = [...playerData].sort((a, b) => a.currentY - b.currentY);

    // 1. Portrait vertical relaxation (keeps exact line-tip X true while gently separating ties)
    const minPortraitGap = 108;
    const portraitY: Record<string, number> = {};
    visible.forEach((item) => {
      portraitY[item.player.id] = item.currentY;
    });
    for (let iter = 0; iter < 50; iter++) {
      for (let i = 0; i < visible.length - 1; i++) {
        const topId = visible[i].player.id;
        const botId = visible[i + 1].player.id;
        const diff = portraitY[botId] - portraitY[topId];
        if (diff < minPortraitGap) {
          const overlap = (minPortraitGap - diff) / 2;
          portraitY[topId] = Math.max(PLOT_Y_MIN + 26, portraitY[topId] - overlap);
          portraitY[botId] = Math.min(PLOT_Y_MAX - 26, portraitY[botId] + overlap);
        }
      }
    }

    // 2. Label relaxation matched to separated portraits
    const minLabelGap = 114;
    const positions: Record<string, { y: number; xOffset: number }> = {};
    visible.forEach((item) => {
      positions[item.player.id] = { y: portraitY[item.player.id], xOffset: 0 };
    });

    for (let iter = 0; iter < 40; iter++) {
      for (let i = 0; i < visible.length - 1; i++) {
        const topId = visible[i].player.id;
        const botId = visible[i + 1].player.id;
        const diff = positions[botId].y - positions[topId].y;
        if (diff < minLabelGap) {
          const overlap = (minLabelGap - diff) / 2;
          positions[topId].y = Math.max(PLOT_Y_MIN + 18, positions[topId].y - overlap);
          positions[botId].y = Math.min(PLOT_Y_MAX - 18, positions[botId].y + overlap);
        }
      }
    }

    return { adjustedLabels: positions, adjustedPortraits: portraitY };
  }, [playerData]);

  const currentHeadX = getX(currentYear, currentXMin, currentXMax);

  return (
    <div
      style={{
        width: CHART_WIDTH,
        height: CHART_HEIGHT,
        backgroundColor: '#ffffff',
        position: 'relative',
        overflow: 'hidden',
        fontFamily:
          "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
      }}
    >
      {/* Faded Wooden Chessboard Watermark Background */}
      <Img
        src={staticFile('chess/chessboard_bg.jpg')}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.24,
          pointerEvents: 'none',
        }}
      />

      {/* Background Soft Subtle Gradient — keeps text razor sharp */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 65% 20%, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.42) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* HEADER: YEAR DISPLAY - ALIGNED TO RIGHT SIDE */}
      <div
        style={{
          position: 'absolute',
          top: 26,
          right: (1920 - CHART_SECTION_WIDTH) + 24,
          display: 'flex',
          alignItems: 'center',
          backgroundColor: 'rgba(255, 255, 255, 0.96)',
          padding: '8px 28px',
          borderRadius: 18,
          border: '1.5px solid #e2e8f0',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04)',
          zIndex: 20,
        }}
      >
        <span
          style={{
            fontSize: 76,
            fontWeight: 900,
            color: '#0f172a',
            letterSpacing: '-2px',
            fontVariantNumeric: 'tabular-nums',
            lineHeight: 1,
          }}
        >
          {calendarYear}
        </span>
      </div>

      {/* MAIN SVG CANVAS FOR CHART — exact match to LineChartRace */}
      <svg
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: CHART_SECTION_WIDTH,
          height: CHART_HEIGHT,
          pointerEvents: 'none',
        }}
      >
        <defs>
          <clipPath id="chess-chart-area-clip">
            <rect
              x={PLOT_X_MIN}
              y={PLOT_Y_MIN - 20}
              width={PLOT_X_MAX - PLOT_X_MIN + 25}
              height={PLOT_Y_MAX - PLOT_Y_MIN + 30}
            />
          </clipPath>
        </defs>

        {/* HORIZONTAL GRID LINES & ELO LABELS */}
        {gridFractions.map((fraction) => {
          const val = currentYMin + fraction * (currentYMax - currentYMin);
          const yPos = getY(val, currentYMin, currentYMax);

          return (
            <g key={`y-grid-${fraction}`}>
              <line
                x1={PLOT_X_MIN}
                y1={yPos}
                x2={PLOT_X_MAX}
                y2={yPos}
                stroke="#e2e8f0"
                strokeWidth={fraction === 0 ? 2.5 : 1.2}
                strokeDasharray={fraction === 0 ? 'none' : '5 5'}
              />
              <text
                x={PLOT_X_MIN - 20}
                y={yPos + 12}
                fontFamily="system-ui, sans-serif"
                fontSize={38}
                fontWeight={900}
                fill="#334155"
                textAnchor="end"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {Math.round(val)}
              </text>
            </g>
          );
        })}

        {/* VERTICAL GRID LINES FOR VISIBLE YEARS */}
        {visibleYears.map((yearVal) => {
          const xPos = getX(yearVal, currentXMin, currentXMax);
          if (xPos < PLOT_X_MIN || xPos > PLOT_X_MAX) return null;

          const isPassed = currentYear >= yearVal;

          let opacity = 1;
          if (xPos - PLOT_X_MIN < 60) {
            opacity = Math.max(0, (xPos - PLOT_X_MIN) / 60);
          } else if (PLOT_X_MAX - xPos < 60) {
            opacity = Math.max(0, (PLOT_X_MAX - xPos) / 60);
          }

          return (
            <line
              key={`x-grid-${yearVal}`}
              x1={xPos}
              y1={PLOT_Y_MIN}
              x2={xPos}
              y2={PLOT_Y_MAX}
              stroke={isPassed ? '#cbd5e1' : '#f1f5f9'}
              strokeWidth={1.2}
              strokeDasharray="4 4"
              opacity={opacity}
            />
          );
        })}

        {/* CURRENT-TIME VERTICAL PLAYBACK LINE */}
        {currentHeadX >= PLOT_X_MIN && currentHeadX <= PLOT_X_MAX && (
          <line
            x1={currentHeadX}
            y1={PLOT_Y_MIN - 10}
            x2={currentHeadX}
            y2={PLOT_Y_MAX}
            stroke="#94a3b8"
            strokeWidth={1.5}
            strokeDasharray="3 3"
            opacity={0.45}
          />
        )}

        {/* LEFT Y-AXIS LINE */}
        <line
          x1={PLOT_X_MIN}
          y1={PLOT_Y_MIN}
          x2={PLOT_X_MIN}
          y2={PLOT_Y_MAX}
          stroke="#94a3b8"
          strokeWidth={2.5}
        />

        {/* BOTTOM X-AXIS BASELINE */}
        <line
          x1={PLOT_X_MIN}
          y1={PLOT_Y_MAX}
          x2={PLOT_X_MAX}
          y2={PLOT_Y_MAX}
          stroke="#94a3b8"
          strokeWidth={2.5}
        />

        {/* X-AXIS YEAR LABELS (EACH YEAR VISIBLE) */}
        {visibleYears.map((yearVal) => {
          const xPos = getX(yearVal, currentXMin, currentXMax);
          if (xPos < PLOT_X_MIN - 35 || xPos > PLOT_X_MAX + 35) return null;

          let opacity = 1;
          if (xPos - PLOT_X_MIN < 50) {
            opacity = Math.max(0, (xPos - (PLOT_X_MIN - 35)) / 85);
          } else if (PLOT_X_MAX - xPos < 50) {
            opacity = Math.max(0, ((PLOT_X_MAX + 35) - xPos) / 85);
          }

          const isPassed = currentYear >= yearVal;

          return (
            <g key={`x-tick-label-${yearVal}`} opacity={opacity}>
              <line
                x1={xPos}
                y1={PLOT_Y_MAX}
                x2={xPos}
                y2={PLOT_Y_MAX + 14}
                stroke="#64748b"
                strokeWidth={2.5}
              />
              <text
                x={xPos}
                y={PLOT_Y_MAX + 52}
                fontFamily="system-ui, sans-serif"
                fontSize={40}
                fontWeight={isPassed ? 900 : 700}
                fill={isPassed ? '#0f172a' : '#64748b'}
                textAnchor="middle"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {yearVal}
              </text>
            </g>
          );
        })}

        {/* CLIPPED SMOOTH PATH CURVES */}
        <g clipPath="url(#chess-chart-area-clip)">
          {/* UNDER LAYER: SOFT TRANSLUCENT GLOW */}
          {playerData.map(
            (item) =>
              item.visible &&
              item.pathString && (
                <path
                  key={`halo-${item.player.id}`}
                  d={item.pathString}
                  fill="none"
                  stroke={item.player.color}
                  strokeWidth={14}
                  strokeOpacity={0.24}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )
          )}

          {/* FOREGROUND LAYER: CRISP BOLD LINE */}
          {playerData.map(
            (item) =>
              item.visible &&
              item.pathString && (
                <path
                  key={`line-${item.player.id}`}
                  d={item.pathString}
                  fill="none"
                  stroke={item.player.color}
                  strokeWidth={5.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )
          )}
        </g>
      </svg>

      {/* PORTRAITS ATTACHED DIRECTLY TO LINE TIPS WITH VALUE LABELS */}
      {playerData.map((item, rankIndex) => {
        if (!item.visible) return null;

        const logoWidth = 116;
        const logoHeight = 116;
        const portraitY = adjustedPortraits[item.player.id] ?? item.currentY;
        const labelPos = adjustedLabels[item.player.id] || {
          y: portraitY,
          xOffset: 0,
        };
        const labelY = labelPos.y;
        const xOffset = labelPos.xOffset;
        const isPortraitAdjusted = Math.abs(portraitY - item.currentY) > 4;
        const isLabelAdjusted = Math.abs(labelY - portraitY) > 8;

        return (
          <React.Fragment key={`tip-${item.player.id}`}>
            {/* Small dot at true Y-value + subtle connector when portrait is separated for a tie */}
            {isPortraitAdjusted && (
              <svg
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: CHART_SECTION_WIDTH,
                  height: CHART_HEIGHT,
                  pointerEvents: 'none',
                  zIndex: 24,
                }}
              >
                <circle
                  cx={item.currentX}
                  cy={item.currentY}
                  r={6}
                  fill={item.player.color}
                  stroke="#ffffff"
                  strokeWidth={2}
                />
                <line
                  x1={item.currentX}
                  y1={item.currentY}
                  x2={item.currentX + 24}
                  y2={portraitY}
                  stroke={item.player.color}
                  strokeWidth={2.5}
                  strokeDasharray="4 3"
                  opacity={0.75}
                />
              </svg>
            )}

            {/* Guide line if label is adjusted vertically from portrait */}
            {isLabelAdjusted && (
              <svg
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: CHART_SECTION_WIDTH,
                  height: CHART_HEIGHT,
                  pointerEvents: 'none',
                  zIndex: 25,
                }}
              >
                <line
                  x1={item.currentX + logoWidth / 2 + 4 + (isPortraitAdjusted ? 24 : 0)}
                  y1={portraitY}
                  x2={item.currentX + logoWidth / 2 + 16 + xOffset + (isPortraitAdjusted ? 24 : 0)}
                  y2={labelY}
                  stroke={item.player.color}
                  strokeWidth={2.5}
                  strokeDasharray="4 3"
                  opacity={0.7}
                />
              </svg>
            )}

            {/* BIG CIRCULAR PORTRAIT AT LINE TIP */}
            <div
              style={{
                position: 'absolute',
                left: item.currentX - logoWidth / 2 + (isPortraitAdjusted ? 24 : 0),
                top: portraitY - logoHeight / 2,
                width: logoWidth,
                height: logoHeight,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 40 - rankIndex,
                filter: 'drop-shadow(0 6px 16px rgba(0, 0, 0, 0.28))',
              }}
            >
              <PlayerAvatar player={item.player} size={112} borderWidth={5.5} />
            </div>

            {/* BIG PLAYER NAME & LIVE ELO RATING */}
            <div
              style={{
                position: 'absolute',
                left: item.currentX + logoWidth / 2 + 16 + xOffset + (isPortraitAdjusted ? 24 : 0),
                top: labelY - 30,
                zIndex: 40 - rankIndex,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                whiteSpace: 'nowrap',
                pointerEvents: 'none',
              }}
            >
              <span
                style={{
                  fontSize: 42,
                  fontWeight: 900,
                  color: item.player.textColor,
                  letterSpacing: '-0.8px',
                  textShadow: '0 2px 8px rgba(255, 255, 255, 0.98), 0 0 12px rgba(255, 255, 255, 0.9)',
                }}
              >
                {getShortName(item.player.name)}
              </span>
              <span
                style={{
                  fontSize: 38,
                  fontWeight: 900,
                  color: '#0f172a',
                  fontVariantNumeric: 'tabular-nums',
                  backgroundColor: 'rgba(255, 255, 255, 0.97)',
                  padding: '6px 16px',
                  borderRadius: 12,
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.12)',
                  border: '2px solid rgba(226, 232, 240, 0.95)',
                  letterSpacing: '-0.5px',
                }}
              >
                {Math.round(item.currentVal)}
              </span>
            </div>
          </React.Fragment>
        );
      })}

      {/* VERTICAL DIVIDER — exact match to LineChartRace */}
      <div
        style={{
          position: 'absolute',
          left: CHART_SECTION_WIDTH,
          top: 24,
          bottom: 24,
          width: 1.5,
          backgroundColor: '#e2e8f0',
        }}
      />

      {/* ======================================================== */}
      {/* RIGHT SECTION: 25% OF SCREEN (Width = 480px)             */}
      {/* EXACT MATCH TO LineChartRace                             */}
      {/* ======================================================== */}
      <div
        style={{
          position: 'absolute',
          left: CHART_SECTION_WIDTH + 14,
          top: 24,
          right: 14,
          bottom: 24,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          zIndex: 30,
        }}
      >
        {currentLeader && (
          <>
            {/* HERO CARD FOR CURRENT #1 PLAYER */}
            <div
              style={{
                backgroundColor: '#ffffff',
                borderRadius: 20,
                padding: '14px 18px',
                boxShadow:
                  '0 16px 36px -8px rgba(0, 0, 0, 0.08), 0 2px 8px rgba(0, 0, 0, 0.04)',
                border: `3.5px solid ${currentLeader.player.color}55`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
                flexShrink: 0,
              }}
            >
              {/* Colored ambient glow */}
              <div
                style={{
                  position: 'absolute',
                  top: -40,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: 240,
                  height: 120,
                  borderRadius: '50%',
                  background: currentLeader.player.color,
                  opacity: 0.22,
                  filter: 'blur(32px)',
                  pointerEvents: 'none',
                }}
              />

              {/* BIG PORTRAIT OF #1 PLAYER */}
              <div
                style={{
                  width: 360,
                  height: 210,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 12,
                  zIndex: 1,
                  filter: 'drop-shadow(0 10px 22px rgba(0, 0, 0, 0.2))',
                }}
              >
                <PlayerAvatar
                  player={currentLeader.player}
                  size={200}
                  borderWidth={7}
                />
              </div>

              {/* BIG PLAYER NAME */}
              <h2
                style={{
                  fontSize: 52,
                  fontWeight: 900,
                  color: '#0f172a',
                  letterSpacing: '-1.2px',
                  margin: '0 0 12px 0',
                  lineHeight: 1.08,
                  zIndex: 1,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  maxWidth: '100%',
                }}
              >
                {currentLeader.player.name}
              </h2>

              {/* BIG LIVE ELO VALUE HERO DISPLAY */}
              <div
                style={{
                  width: '100%',
                  backgroundColor: '#f8fafc',
                  borderRadius: 14,
                  padding: '12px 18px',
                  border: '1.5px solid #e2e8f0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  zIndex: 1,
                }}
              >
                <div
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: '50%',
                    backgroundColor: '#10b981',
                    boxShadow: '0 0 10px #10b981',
                    flexShrink: 0,
                  }}
                />
                <div
                  style={{
                    fontSize: 48,
                    fontWeight: 900,
                    color: currentLeader.player.textColor,
                    fontVariantNumeric: 'tabular-nums',
                    letterSpacing: '-1.5px',
                    lineHeight: 1,
                  }}
                >
                  {Math.round(currentLeader.currentVal)} ELO
                </div>
              </div>
            </div>

            {/* TOP CONTENDERS LEADERBOARD (#2 to #5 - TOP 5 TOTAL) */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                flex: 1,
                minHeight: 0,
              }}
            >
              {rankedPlayers.slice(1, 5).map((item, idx) => {
                return (
                  <div
                    key={`top-contender-${item.player.id}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      padding: '0 14px',
                      backgroundColor: 'rgba(255, 255, 255, 0.96)',
                      borderRadius: 16,
                      border: '1.5px solid #e2e8f0',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
                      flex: 1,
                      minHeight: 0,
                      gap: 10,
                    }}
                  >
                    {/* Rank */}
                    <span
                      style={{
                        fontSize: 40,
                        fontWeight: 900,
                        color: '#475569',
                        width: 48,
                        letterSpacing: '-1px',
                        flexShrink: 0,
                      }}
                    >
                      #{idx + 2}
                    </span>

                    {/* Big Portrait */}
                    <div
                      style={{
                        width: 108,
                        height: 108,
                        flexShrink: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        filter: 'drop-shadow(0 4px 10px rgba(0, 0, 0, 0.18))',
                      }}
                    >
                      <PlayerAvatar
                        player={item.player}
                        size={102}
                        borderWidth={4.5}
                      />
                    </div>

                    {/* Big Player Name & Rating */}
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        gap: 6,
                        flex: 1,
                        minWidth: 0,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 40,
                          fontWeight: 900,
                          color: '#0f172a',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                          letterSpacing: '-0.9px',
                          lineHeight: 1.08,
                        }}
                      >
                        {getShortName(item.player.name)}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <span
                          style={{
                            fontSize: 42,
                            fontWeight: 900,
                            color: item.player.textColor,
                            fontVariantNumeric: 'tabular-nums',
                            backgroundColor: '#f8fafc',
                            padding: '3px 16px',
                            borderRadius: 10,
                            border: '1.5px solid #e2e8f0',
                            letterSpacing: '-0.5px',
                            lineHeight: 1.15,
                          }}
                        >
                          {Math.round(item.currentVal)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* BACKGROUND SOUNDTRACK — exact match to LineChartRace */}
      {durationInFrames > 120 && (
        <Audio
          src={staticFile('audio/background.ogg')}
          loop
          volume={(f) =>
            interpolate(
              f,
              [0, 60, durationInFrames - 90, durationInFrames],
              [0, 0.45, 0.45, 0],
              {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }
            )
          }
        />
      )}
    </div>
  );
};
