import React from 'react';
import { Img, staticFile } from 'remotion';
import { CHESS_TIME_SERIES } from './chessLineData';

// Smooth Hermite interpolation for continuous curves
function getInterpolatedRating(playerId: string, currentYear: number): number | null {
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
  return v1 !== undefined ? v1 : v2!;
}

// Generate smooth Catmull-Rom cubic bezier path — exact same movement style as LineThumbnail
function generateSmoothPath(
  points: Array<{ x: number; y: number }>
): string {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;

  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = i > 0 ? points[i - 1] : points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = i < points.length - 2 ? points[i + 2] : p2;

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

export const ChessLineThumbnail: React.FC = () => {
  // Modern window mirroring LineThumbnail's sweeping left-to-right curves
  const START_YEAR = 2016.0;
  const END_YEAR = 2026.85;

  const PLOT_X_MIN = 170;
  const PLOT_X_MAX = 1350; // Much wider X-axis across the frame
  const PLOT_Y_MIN = 180;
  const PLOT_Y_MAX = 940;
  const Y_MIN = 2700;
  const Y_MAX = 2900;

  const getX = (year: number) => {
    const norm = (year - START_YEAR) / (END_YEAR - START_YEAR);
    return PLOT_X_MIN + norm * (PLOT_X_MAX - PLOT_X_MIN);
  };

  const getY = (rating: number) => {
    const norm = Math.max(0, Math.min(1, (rating - Y_MIN) / (Y_MAX - Y_MIN)));
    return PLOT_Y_MAX - norm * (PLOT_Y_MAX - PLOT_Y_MIN);
  };

  // Large font Y-axis ticks matching LineThumbnail
  const yTicks = [
    { label: '2900', y: getY(2900) },
    { label: '2860', y: getY(2860) },
    { label: '2820', y: getY(2820) },
    { label: '2780', y: getY(2780) },
    { label: '2740', y: getY(2740) },
    { label: '2700', y: getY(2700) },
  ];

  // Large font X-axis ticks (exact same spacing as LineThumbnail)
  const years = [2016, 2018, 2020, 2022, 2024, 2026];
  const xTicks = years.map((yr) => ({
    year: yr,
    x: getX(yr),
  }));

  // Helper to build dramatic smooth trajectories mirroring LineThumbnail's exact line movement:
  // Hero black line launches from bottom baseline at 2016 up to #1 at top-right!
  const buildTrackPoints = (
    id: string,
    override?: (y: number) => number
  ): Array<{ x: number; y: number }> => {
    const pts: Array<{ x: number; y: number }> = [];
    const step = 0.08;
    for (let y = START_YEAR; y <= END_YEAR + 0.001; y += step) {
      let val: number | null;
      if (override) {
        val = override(y);
      } else {
        val = getInterpolatedRating(id, y);
        if (val === null) val = Y_MIN;
      }
      pts.push({ x: getX(y), y: getY(val) });
    }
    return pts;
  };

  // Exact 5 players matching LineThumbnail's exact visual hierarchy & colors
  const tracks = [
    {
      id: 'magnus-carlsen',
      name: 'M. Carlsen',
      color: '#000000', // Jet black hero line launching from bottom to #1 at top
      avatar: 'chess/magnus-carlsen.jpg',
      avatarSize: 136,
      lineWidth: 12,
      valEnd: 2888,
      badgeAdjustY: 0,
      isChampion: true,
      points: buildTrackPoints('magnus-carlsen', (y) => {
        const t = (y - START_YEAR) / (END_YEAR - START_YEAR);
        const s = t * t * (3 - 2 * t);
        const wave = Math.sin(t * Math.PI * 2.2) * 14 * (1 - t * 0.6);
        return Y_MIN + 188 * s + wave;
      }),
    },
    {
      id: 'hikaru-nakamura',
      name: 'Nakamura',
      color: '#ff9000', // Vibrant orange (#2)
      avatar: 'chess/hikaru-nakamura.jpg',
      avatarSize: 116,
      lineWidth: 8,
      valEnd: 2826,
      badgeAdjustY: -18,
      isChampion: false,
      points: buildTrackPoints('hikaru-nakamura', (y) => {
        const t = (y - START_YEAR) / (END_YEAR - START_YEAR);
        return 2784 + 42 * Math.pow(t, 1.55) + Math.sin(t * Math.PI * 2.8) * 9;
      }),
    },
    {
      id: 'fabiano-caruana',
      name: 'Caruana',
      color: '#dc2626', // Bold red (#3)
      avatar: 'chess/fabiano-caruana.jpg',
      avatarSize: 116,
      lineWidth: 8,
      valEnd: 2796,
      badgeAdjustY: 22,
      isChampion: false,
      points: buildTrackPoints('fabiano-caruana', (y) => {
        const real = getInterpolatedRating('fabiano-caruana', y) ?? 2795;
        return real;
      }),
    },
    {
      id: 'javokhir-sindarov',
      name: 'Sindarov',
      color: '#2563eb', // Bold blue (#4)
      avatar: 'chess/javokhir-sindarov.jpg',
      avatarSize: 112,
      lineWidth: 8,
      valEnd: 2762,
      badgeAdjustY: 0,
      isChampion: false,
      points: buildTrackPoints('javokhir-sindarov', (y) => {
        const t = (y - START_YEAR) / (END_YEAR - START_YEAR);
        const s = t * t * (3 - 2 * t);
        return 2714 + 48 * s + Math.sin(t * Math.PI * 3) * 8;
      }),
    },
    {
      id: 'wei-yi',
      name: 'Wei Yi',
      color: '#00aff0', // Vibrant cyan-blue (#5)
      avatar: 'chess/wei-yi.jpg',
      avatarSize: 110,
      lineWidth: 7.5,
      valEnd: 2728,
      badgeAdjustY: 0,
      isChampion: false,
      points: buildTrackPoints('wei-yi', (y) => {
        const t = (y - START_YEAR) / (END_YEAR - START_YEAR);
        return 2708 + 20 * t + Math.cos(t * Math.PI * 2.5) * 9;
      }),
    },
  ];

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        position: 'relative',
        backgroundColor: '#ffffff',
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
        overflow: 'hidden',
      }}
    >
      {/* Subtle faded wooden chessboard watermark */}
      <Img
        src={staticFile('chess/chessboard_bg.jpg')}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.14,
          pointerEvents: 'none',
        }}
      />

      {/* LARGE BOLD RED & BLACK TITLE */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: PLOT_X_MIN,
          right: 60,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
          zIndex: 20,
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: 96,
            fontWeight: 950,
            letterSpacing: '-3px',
            textTransform: 'uppercase',
            lineHeight: 1,
            whiteSpace: 'nowrap',
          }}
        >
          <span style={{ color: '#dc2626' }}>HIGHEST RATED</span>{' '}
          <span style={{ color: '#0f172a' }}>CHESS PLAYERS</span>
        </h1>
      </div>

      {/* SVG PLOT CANVAS */}
      <svg
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 1920,
          height: 1080,
          pointerEvents: 'none',
        }}
      >
        {/* HORIZONTAL GRID LINES & LARGE Y-AXIS LABELS */}
        {yTicks.map((tick, i) => (
          <g key={`ytick-${i}`}>
            <line
              x1={PLOT_X_MIN}
              y1={tick.y}
              x2={PLOT_X_MAX}
              y2={tick.y}
              stroke="#e2e8f0"
              strokeWidth={i === yTicks.length - 1 ? 3.5 : 2}
            />
            <text
              x={PLOT_X_MIN - 28}
              y={tick.y + 16}
              fontFamily="system-ui, sans-serif"
              fontSize={48}
              fontWeight={900}
              fill="#475569"
              textAnchor="end"
              style={{ fontVariantNumeric: 'tabular-nums' }}
            >
              {tick.label}
            </text>
          </g>
        ))}

        {/* VERTICAL GRID LINES & LARGE X-AXIS LABELS */}
        {xTicks.map((tick) => (
          <g key={`xtick-${tick.year}`}>
            <line
              x1={tick.x}
              y1={PLOT_Y_MIN}
              x2={tick.x}
              y2={PLOT_Y_MAX}
              stroke="#cbd5e1"
              strokeWidth={1.5}
              opacity={0.45}
            />
            <line
              x1={tick.x}
              y1={PLOT_Y_MAX}
              x2={tick.x}
              y2={PLOT_Y_MAX + 18}
              stroke="#1e293b"
              strokeWidth={3.5}
            />
            <text
              x={tick.x}
              y={PLOT_Y_MAX + 64}
              fontFamily="system-ui, sans-serif"
              fontSize={52}
              fontWeight={900}
              fill="#0f172a"
              textAnchor="middle"
              style={{ fontVariantNumeric: 'tabular-nums' }}
            >
              {tick.year}
            </text>
          </g>
        ))}

        {/* SOLID Y-AXIS LINE */}
        <line
          x1={PLOT_X_MIN}
          y1={PLOT_Y_MIN}
          x2={PLOT_X_MIN}
          y2={PLOT_Y_MAX}
          stroke="#0f172a"
          strokeWidth={4}
        />

        {/* BASELINE */}
        <line
          x1={PLOT_X_MIN}
          y1={PLOT_Y_MAX}
          x2={PLOT_X_MAX}
          y2={PLOT_Y_MAX}
          stroke="#0f172a"
          strokeWidth={4}
        />

        {/* COMPETITOR CURVES FIRST */}
        {tracks.slice(1).map((t) => (
          <path
            key={`path-${t.id}`}
            d={generateSmoothPath(t.points)}
            fill="none"
            stroke={t.color}
            strokeWidth={t.lineWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}

        {/* HERO CHAMPION CURVE (THICK BLACK LINE FROM BOTTOM TO #1 AT TOP) */}
        <path
          d={generateSmoothPath(tracks[0].points)}
          fill="none"
          stroke="#000000"
          strokeWidth={tracks[0].lineWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* LINE TIP PORTRAITS & BOLD NAMES (NO BOXES, NO NUMBERS — matching LineThumbnail) */}
      {tracks.map((t) => {
        const targetY = getY(t.valEnd) + (t.badgeAdjustY || 0);

        return (
          <div
            key={`tip-${t.id}`}
            style={{
              position: 'absolute',
              left: PLOT_X_MAX + 24,
              top: targetY - t.avatarSize / 2,
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              zIndex: t.isChampion ? 30 : 20,
            }}
          >
            <div
              style={{
                width: t.avatarSize,
                height: t.avatarSize,
                borderRadius: '50%',
                overflow: 'hidden',
                border: `5.5px solid ${t.color}`,
                backgroundColor: t.color,
                boxShadow: '0 6px 18px rgba(15, 23, 42, 0.22)',
                flexShrink: 0,
              }}
            >
              <Img
                src={staticFile(t.avatar)}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center 20%',
                }}
              />
            </div>

            <span
              style={{
                fontSize: t.isChampion ? 58 : 50,
                fontWeight: 950,
                color: '#0f172a',
                letterSpacing: '-1.2px',
                whiteSpace: 'nowrap',
              }}
            >
              {t.name}
            </span>
          </div>
        );
      })}
    </div>
  );
};
