import React from 'react';
import { Img, staticFile } from 'remotion';
import { RAW_TIME_SERIES } from './lineData';

// Hermite smoothstep interpolation for continuous, non-oscillating curves
function getInterpolatedVal(companyId: string, currentYear: number): number {
  if (currentYear <= RAW_TIME_SERIES[0].year) {
    return RAW_TIME_SERIES[0].values[companyId] || 0;
  }
  const lastIndex = RAW_TIME_SERIES.length - 1;
  if (currentYear >= RAW_TIME_SERIES[lastIndex].year) {
    return RAW_TIME_SERIES[lastIndex].values[companyId] || 0;
  }

  let idx = 0;
  while (idx < lastIndex && RAW_TIME_SERIES[idx + 1].year <= currentYear) {
    idx++;
  }
  const kf1 = RAW_TIME_SERIES[idx];
  const kf2 = RAW_TIME_SERIES[idx + 1];

  const t = (currentYear - kf1.year) / (kf2.year - kf1.year);
  const smoothT = t * t * (3 - 2 * t);

  const val1 = kf1.values[companyId] || 0;
  const val2 = kf2.values[companyId] || 0;
  return Math.max(0, val1 + (val2 - val1) * smoothT);
}

// Special thumbnail value getter: xHamster starts strictly at 0 from bottom baseline
function getThumbnailVal(companyId: string, currentYear: number, startYear: number): number {
  if (companyId === 'xhamster') {
    if (currentYear <= startYear) return 0;
    // Smooth launch from 0 at startYear (2016.0) up to 1420 at 2018.0
    if (currentYear < 2018.0) {
      const t = (currentYear - startYear) / (2018.0 - startYear);
      const smoothT = t * t * (3 - 2 * t);
      return 1420 * smoothT;
    }
  }
  return getInterpolatedVal(companyId, currentYear);
}

// Generate smooth, non-oscillating SVG path from uniform time samples
function generateSmoothPath(
  companyId: string,
  startYear: number,
  endYear: number,
  stepYear: number,
  getX: (y: number) => number,
  getY: (v: number) => number
): string {
  const points: Array<{ x: number; y: number }> = [];
  for (let y = startYear; y <= endYear + 0.0001; y += stepYear) {
    const val = getThumbnailVal(companyId, y, startYear);
    points.push({ x: getX(y), y: getY(val) });
  }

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

export const LineThumbnail: React.FC = () => {
  // Start from 2016 so xHamster begins strictly at 0 on baseline and climbs to #1
  const START_YEAR = 2016.0;
  const END_YEAR = 2026.85;

  const PLOT_X_MIN = 220;
  const PLOT_X_MAX = 1240; // Room for large logos & labels on right
  const PLOT_Y_MIN = 175;
  const PLOT_Y_MAX = 940;
  const MAX_VISITS = 5000; // 5.0 Billion monthly visits

  const getX = (year: number) => {
    const norm = (year - START_YEAR) / (END_YEAR - START_YEAR);
    return PLOT_X_MIN + norm * (PLOT_X_MAX - PLOT_X_MIN);
  };

  const getY = (valInMillions: number) => {
    const norm = Math.max(0, valInMillions) / MAX_VISITS;
    return PLOT_Y_MAX - norm * (PLOT_Y_MAX - PLOT_Y_MIN);
  };

  // Large font Y-axis ticks
  const yTicks = [
    { label: '5.0B', y: getY(5000) },
    { label: '4.0B', y: getY(4000) },
    { label: '3.0B', y: getY(3000) },
    { label: '2.0B', y: getY(2000) },
    { label: '1.0B', y: getY(1000) },
    { label: '0', y: getY(0) },
  ];

  // Large font X-axis ticks (evenly spaced every 2 years)
  const years = [2016, 2018, 2020, 2022, 2024, 2026];
  const xTicks = years.map((yr) => ({
    year: yr,
    x: getX(yr),
  }));

  // EXACT 5 PLATFORMS:
  // 1. xHamster (Black line starting from 0 at bottom to #1 at top)
  // 2. Pornhub (#2)
  // 3. XVideos (#3)
  // 4. XNXX (#4)
  // 5. OnlyFans (#5)
  const tracks = [
    {
      id: 'xhamster',
      name: 'xHamster',
      color: '#000000', // Jet black line starting from 0
      logo: 'logos/sites/xhamster.png',
      logoWidth: 190,
      logoHeight: 76,
      valEnd: 4850,
      lineWidth: 11,
      badgeAdjustY: 0,
      isChampion: true,
    },
    {
      id: 'pornhub',
      name: 'Pornhub',
      color: '#ff9000',
      logo: 'logos/sites/pornhub.png',
      logoWidth: 180,
      logoHeight: 72,
      valEnd: 3580,
      lineWidth: 7.5,
      badgeAdjustY: -24, // Stagger away from XVideos
      isChampion: false,
    },
    {
      id: 'xvideos',
      name: 'XVideos',
      color: '#dc2626',
      logo: 'logos/sites/xvideos.png',
      logoWidth: 180,
      logoHeight: 70,
      valEnd: 3350,
      lineWidth: 7.5,
      badgeAdjustY: 26, // Stagger away from Pornhub
      isChampion: false,
    },
    {
      id: 'xnxx',
      name: 'XNXX',
      color: '#2563eb',
      logo: 'logos/sites/xnxx.png',
      logoWidth: 85,
      logoHeight: 80,
      valEnd: 2380,
      lineWidth: 7.5,
      badgeAdjustY: 0,
      isChampion: false,
    },
    {
      id: 'onlyfans',
      name: 'OnlyFans',
      color: '#00aff0', // Vibrant OnlyFans blue
      logo: 'logos/sites/onlyfans.png',
      logoWidth: 175,
      logoHeight: 64,
      valEnd: 1640,
      lineWidth: 7,
      badgeAdjustY: 0,
      isChampion: false,
    },
  ];

  const stepYear = 0.05;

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
      {/* MINIMAL HEADER - LARGE BOLD TITLE */}
      <div
        style={{
          position: 'absolute',
          top: 48,
          left: PLOT_X_MIN,
          right: 80,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
          zIndex: 20,
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: 88,
            fontWeight: 950,
            letterSpacing: '-2.5px',
            color: '#0f172a',
            textTransform: 'uppercase',
            lineHeight: 1,
          }}
        >
          MOST VISITED ADULT WEBSITES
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
              stroke="#f1f5f9"
              strokeWidth={1.5}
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

        {/* BASELINE */}
        <line
          x1={PLOT_X_MIN}
          y1={PLOT_Y_MAX}
          x2={PLOT_X_MAX}
          y2={PLOT_Y_MAX}
          stroke="#0f172a"
          strokeWidth={4}
        />

        {/* TRAJECTORY CURVES - Competitors first */}
        {tracks.slice(1).map((t) => {
          const path = generateSmoothPath(
            t.id,
            START_YEAR,
            END_YEAR,
            stepYear,
            getX,
            getY
          );
          return (
            <g key={`path-${t.id}`}>
              <path
                d={path}
                fill="none"
                stroke={t.color}
                strokeWidth={t.lineWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          );
        })}

        {/* xHAMSTER HERO TRAJECTORY (BLACK LINE FROM 0 AT BOTTOM TO #1 AT TOP) */}
        {(() => {
          const t = tracks[0];
          const path = generateSmoothPath(
            t.id,
            START_YEAR,
            END_YEAR,
            stepYear,
            getX,
            getY
          );
          return (
            <g key={`path-${t.id}`}>
              <path
                d={path}
                fill="none"
                stroke="#000000"
                strokeWidth={t.lineWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          );
        })()}
      </svg>

      {/* LINE TIP LABELS & LARGE LOGOS (NO BOXES, NO BORDERS, NO NUMBER OF VISITS) */}
      {tracks.map((t) => {
        const targetY = getY(t.valEnd) + (t.badgeAdjustY || 0);

        return (
          <div
            key={`tip-${t.id}`}
            style={{
              position: 'absolute',
              left: PLOT_X_MAX + 22,
              top: targetY - t.logoHeight / 2,
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              zIndex: t.isChampion ? 30 : 20,
            }}
          >
            {/* Raw Large Logo - No white box, no border, transparent background */}
            <Img
              src={staticFile(t.logo)}
              style={{
                width: t.logoWidth,
                height: t.logoHeight,
                objectFit: 'contain',
              }}
            />

            {/* Site Name only (No number of visits) */}
            <span
              style={{
                fontSize: t.isChampion ? 48 : 42,
                fontWeight: 950,
                color: '#0f172a',
                letterSpacing: '-1px',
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
