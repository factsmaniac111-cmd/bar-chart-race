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
  COMPANIES,
  RAW_TIME_SERIES,
  ERA_MILESTONES,
} from './lineData';

// Overall Video Dimensions (1920x1080 Full HD)
const CHART_WIDTH = 1920;
const CHART_HEIGHT = 1080;

// Layout: Left section for Line Chart (75% = 1440px), Right section for Live Leaderboard (25% = 480px)
const CHART_SECTION_WIDTH = 1440;

const MARGIN = {
  top: 135,
  right: 240, // generous space on right for large 90px logos and 35px/32px value labels
  bottom: 125, // space for X-axis year ticks
  left: 170, // space for large 38px Y-axis valuation ticks
};

const PLOT_X_MIN = MARGIN.left;
const PLOT_X_MAX = CHART_SECTION_WIDTH - MARGIN.right;
const PLOT_Y_MIN = MARGIN.top;
const PLOT_Y_MAX = CHART_HEIGHT - MARGIN.bottom;

const START_YEAR = 1996.0;
const END_YEAR = 2026.9; // Runs up to November 2026
const WINDOW_SPAN = 5.0; // 5 years visible across the wider 830px timeline
const MAX_VISIBLE_COMPANIES = 6; // Top 6 contenders shown on chart simultaneously

// Convert year to screen X coordinate
function getX(year: number, currentXMin: number, currentXMax: number): number {
  const norm = (year - currentXMin) / Math.max(0.0001, currentXMax - currentXMin);
  return PLOT_X_MIN + norm * (PLOT_X_MAX - PLOT_X_MIN);
}

// Convert visits in Millions to screen Y coordinate
function getY(valInMillions: number, currentYMax: number): number {
  const norm = Math.max(0, valInMillions) / Math.max(0.0001, currentYMax);
  return PLOT_Y_MAX - norm * (PLOT_Y_MAX - PLOT_Y_MIN);
}

// Smoothly interpolate a site's visits at current decimal year using Hermite smoothstep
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

// DYNAMIC Y-AXIS AUTO-SCALING:
// Calculates the exact maximum visits among all sites at currentYear
// and applies a tight 1.15x headroom so the #1 site always rides at ~87% chart height.
function getDynamicYMax(currentYear: number): number {
  let maxVal = 5.0; // Baseline floor for 1996 (5 Million visits)
  const keys = Object.keys(COMPANIES);
  for (let i = 0; i < keys.length; i++) {
    const v = getInterpolatedVal(keys[i], currentYear);
    if (v > maxVal) {
      maxVal = v;
    }
  }
  return maxVal * 1.15;
}

// Format monthly visits cleanly across millions and billions
export function formatMarketCap(millions: number): string {
  if (millions >= 1000) {
    const b = millions / 1000;
    return `${b.toFixed(2)}B`;
  }
  if (millions >= 100) {
    return `${Math.round(millions)}M`;
  }
  if (millions >= 10) {
    return `${millions.toFixed(1)}M`;
  }
  if (millions >= 1) {
    return `${millions.toFixed(1)}M`;
  }
  if (millions > 0.05) {
    return `${millions.toFixed(2)}M`;
  }
  return '0';
}

// Full verbal format for hero cards (e.g., "3.58 BILLION / MO" or "250 MILLION / MO")
export function formatHeroMarketCap(millions: number): string {
  if (millions >= 1000) {
    const b = millions / 1000;
    return `${b.toFixed(2)} BILLION / MO`;
  }
  if (millions >= 1) {
    if (millions >= 100) {
      return `${Math.round(millions)} MILLION / MO`;
    }
    return `${millions.toFixed(1)} MILLION / MO`;
  }
  return `${millions.toFixed(2)}M / MO`;
}

// Convert decimal year to Month and Year strings
function formatYearMonth(decimalYear: number): { month: string; year: number } {
  const year = Math.floor(decimalYear);
  const frac = decimalYear - year;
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

// Catmull-Rom to Cubic Bezier path generator for butter-smooth trajectories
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

export const LineChartRace: React.FC<{ frameOverride?: number }> = ({
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride !== undefined ? frameOverride : currentFrame;
  const { durationInFrames } = useVideoConfig();

  const totalFrames = durationInFrames > 120 ? durationInFrames : 7704;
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

  const { month, year: calendarYear } = useMemo(
    () => formatYearMonth(currentYear),
    [currentYear]
  );

  const currentMilestone = useMemo(() => {
    const years = Object.keys(ERA_MILESTONES)
      .map(Number)
      .sort((a, b) => a - b);
    let matched = years[0];
    for (const y of years) {
      if (calendarYear >= y) {
        matched = y;
      } else {
        break;
      }
    }
    return ERA_MILESTONES[matched] || null;
  }, [calendarYear]);

  // Dynamic continuous Y-axis ceiling at this exact frame
  const currentYMax = useMemo(
    () => getDynamicYMax(currentYear),
    [currentYear]
  );

  // DYNAMIC CONTINUOUS X-AXIS WINDOW:
  // Dynamically tracks currentYear with a 4-year span so each single year has wide, clear visibility
  const currentXMax = useMemo(() => {
    return Math.max(START_YEAR + WINDOW_SPAN, currentYear + 1.25);
  }, [currentYear]);

  const currentXMin = useMemo(() => {
    return currentXMax - WINDOW_SPAN;
  }, [currentXMax]);

  // Generate tick marks for EACH integer year in the visible window
  const visibleYears = useMemo(() => {
    const startY = Math.max(START_YEAR, Math.floor(currentXMin) - 1);
    const endY = Math.min(END_YEAR, Math.ceil(currentXMax) + 1);
    const years: number[] = [];
    for (let y = startY; y <= endY; y++) {
      years.push(y);
    }
    return years;
  }, [currentXMin, currentXMax]);

  // Fixed Y-axis levels: 0%, 25%, 50%, 75%, 100% of current dynamic ceiling
  const gridFractions = [0, 0.25, 0.5, 0.75, 1.0];

  // ULTRA-FAST OPTIMIZED PATH GENERATION:
  // 1. Evaluate currentVal for each company (instantaneous)
  // 2. Select top contenders
  // 3. ONLY compute Catmull-Rom cubic bezier curves for the top active contenders!
  const companyData = useMemo(() => {
    const candidateList = Object.keys(COMPANIES).map((companyId) => {
      const company = COMPANIES[companyId];
      const currentVal = getInterpolatedVal(companyId, currentYear);
      return { company, currentVal };
    });

    // Sort descending by market cap and slice to top contenders
    const topContenders = candidateList
      .filter((item) => item.currentVal >= 0.02)
      .sort((a, b) => b.currentVal - a.currentVal)
      .slice(0, MAX_VISIBLE_COMPANIES);

    const stepYear = 0.2; // Smooth 5 samples per year
    const startSample = Math.max(START_YEAR, currentXMin - stepYear);

    return topContenders.map(({ company, currentVal }) => {
      const points: Array<{ x: number; y: number; year: number; val: number }> = [];

      for (let y = startSample; y < currentYear; y += stepYear) {
        const val = getInterpolatedVal(company.id, y);
        points.push({
          year: y,
          val,
          x: getX(y, currentXMin, currentXMax),
          y: getY(val, currentYMax),
        });
      }

      // Add exact current frame point
      const currentX = getX(currentYear, currentXMin, currentXMax);
      const currentY = getY(currentVal, currentYMax);

      points.push({
        year: currentYear,
        val: currentVal,
        x: currentX,
        y: currentY,
      });

      const pathString = catmullRom2bezier(points, 0.65);

      return {
        company,
        currentVal,
        currentX,
        currentY,
        pathString,
        visible: true,
      };
    });
  }, [currentYear, currentYMax, currentXMin, currentXMax]);

  // Current Leader (#1 Position)
  const currentLeader = companyData[0] || null;

  // COLLISION AVOIDANCE & OVERLAP PREVENTION FOR LINE-TIP LABELS:
  const adjustedLabels = useMemo(() => {
    const visible = [...companyData].sort((a, b) => a.currentY - b.currentY);
    const minGap = 84; // Clearance between large line tip logos and labels
    const positions: Record<string, { y: number; xOffset: number }> = {};

    visible.forEach((item) => {
      positions[item.company.id] = { y: item.currentY, xOffset: 0 };
    });

    // Multi-pass iterative relaxation to prevent label overlap
    for (let iter = 0; iter < 40; iter++) {
      for (let i = 0; i < visible.length - 1; i++) {
        const topId = visible[i].company.id;
        const botId = visible[i + 1].company.id;
        const diff = positions[botId].y - positions[topId].y;
        if (diff < minGap) {
          const overlap = (minGap - diff) / 2;
          positions[topId].y = Math.max(PLOT_Y_MIN + 12, positions[topId].y - overlap);
          positions[botId].y = Math.min(PLOT_Y_MAX - 12, positions[botId].y + overlap);
        }
      }
    }

    // Horizontal staggering if companies have nearly identical heights (< 38px)
    for (let i = 0; i < visible.length; i++) {
      const c = visible[i];
      const prev = i > 0 ? visible[i - 1] : null;
      const next = i < visible.length - 1 ? visible[i + 1] : null;
      const isClose =
        (prev && Math.abs(c.currentY - prev.currentY) < 38) ||
        (next && Math.abs(c.currentY - next.currentY) < 38);
      if (isClose) {
        positions[c.company.id].xOffset = i % 2 === 1 ? 28 : 0;
      }
    }

    return positions;
  }, [companyData]);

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
      {/* Background Soft Subtle Gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 65% 20%, rgba(241, 245, 249, 0.75) 0%, #ffffff 75%)',
          pointerEvents: 'none',
        }}
      />

      {/* ======================================================== */}
      {/* LEFT SECTION: DYNAMIC LINE CHART RACE (Width ~ 1390px)   */}
      {/* ======================================================== */}

      {/* PROMINENT LARGE XHAMSTER LOGO & TITLE IN LEFT SIDE PANEL */}
      <div
        style={{
          position: 'absolute',
          top: 20,
          left: 40,
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          zIndex: 25,
        }}
      >
        {/* Large xHamster Logo Badge */}
        <div
          style={{
            width: 0,
            height: 0,
            backgroundColor: '#ffffff',
            padding: '8px 18px',
            borderRadius: 18,
            border: '2px solid rgba(245, 158, 11, 0.45)',
            boxShadow:
              '0 8px 24px rgba(245, 158, 11, 0.18), 0 2px 8px rgba(0, 0, 0, 0.04)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            filter: 'drop-shadow(0 4px 10px rgba(0, 0, 0, 0.08))',
          }}
        >
          <Img
            src={staticFile('logos/sites/xhamster.png')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
            }}
          />
        </div>

        {/* Title & Era Milestone Info */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <h1
              style={{
                fontSize: 0,
                fontWeight: 900,
                color: '#0f172a',
                margin: 0,
                letterSpacing: '-1px',
                textTransform: 'uppercase',
              }}
            >
              Most Visited Adult Websites
            </h1>
            <span
              style={{
                fontSize: 0,
                fontWeight: 900,
                color: '#ffffff',
                backgroundColor: '#f59e0b',
                padding: '4px 10px',
                borderRadius: 8,
                letterSpacing: '1px',
              }}
            >
              1996 - 2026
            </span>
          </div>
          <span
            style={{
              fontSize: 0,
              fontWeight: 700,
              color: '#64748b',
              marginTop: 4,
              letterSpacing: '-0.2px',
              maxWidth: 620,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {currentMilestone
              ? `${currentMilestone.era} • ${currentMilestone.headline}`
              : 'Monthly Estimated Visits • The Internet Era'}
          </span>
        </div>
      </div>

      {/* HEADER: DATE DISPLAY - ALIGNED TO RIGHT SIDE */}
      <div
        style={{
          position: 'absolute',
          top: 26,
          right: (1920 - CHART_SECTION_WIDTH) + 24,
          display: 'flex',
          alignItems: 'baseline',
          gap: 16,
          backgroundColor: 'rgba(255, 255, 255, 0.96)',
          padding: '8px 24px',
          borderRadius: 18,
          border: '1.5px solid #e2e8f0',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04)',
          zIndex: 20,
        }}
      >
        <span
          style={{
            fontSize: 30,
            fontWeight: 900,
            color: '#64748b',
            letterSpacing: '2.5px',
            textTransform: 'uppercase',
          }}
        >
          {month}
        </span>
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

      {/* MAIN SVG CANVAS FOR CHART */}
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
          <clipPath id="chart-area-clip">
            <rect
              x={PLOT_X_MIN}
              y={PLOT_Y_MIN - 20}
              width={PLOT_X_MAX - PLOT_X_MIN + 25}
              height={PLOT_Y_MAX - PLOT_Y_MIN + 30}
            />
          </clipPath>
        </defs>

        {/* HORIZONTAL GRID LINES & VALUATION LABELS */}
        {gridFractions.map((fraction) => {
          const capVal = fraction * currentYMax;
          const yPos = getY(capVal, currentYMax);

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
                {formatMarketCap(capVal)}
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
        <g clipPath="url(#chart-area-clip)">
          {/* UNDER LAYER: SOFT TRANSLUCENT GLOW */}
          {companyData.map(
            (item) =>
              item.visible &&
              item.pathString && (
                <path
                  key={`halo-${item.company.id}`}
                  d={item.pathString}
                  fill="none"
                  stroke={item.company.color}
                  strokeWidth={14}
                  strokeOpacity={0.24}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )
          )}

          {/* FOREGROUND LAYER: CRISP BOLD LINE */}
          {companyData.map(
            (item) =>
              item.visible &&
              item.pathString && (
                <path
                  key={`line-${item.company.id}`}
                  d={item.pathString}
                  fill="none"
                  stroke={item.company.color}
                  strokeWidth={5.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )
          )}
        </g>
      </svg>

      {/* LOGOS ATTACHED DIRECTLY TO LINE TIPS WITH VALUE LABELS */}
      {companyData.map((item, rankIndex) => {
        if (!item.visible || item.currentVal < 0.02) return null;

        const logoWidth = 98; // Large logo in line chart
        const logoHeight = 82;
        const labelPos = adjustedLabels[item.company.id] || { y: item.currentY, xOffset: 0 };
        const labelY = labelPos.y;
        const xOffset = labelPos.xOffset;
        const isAdjusted = Math.abs(labelY - item.currentY) > 8;

        return (
          <React.Fragment key={`tip-${item.company.id}`}>
            {/* Guide line if label is adjusted vertically */}
            {isAdjusted && (
              <svg
                style={{
                  position: 'absolute',
                  inset: 0,
                  pointerEvents: 'none',
                  zIndex: 25,
                }}
              >
                <line
                  x1={item.currentX + logoWidth / 2 + 4}
                  y1={item.currentY}
                  x2={item.currentX + logoWidth / 2 + 16 + xOffset}
                  y2={labelY}
                  stroke={item.company.color}
                  strokeWidth={2}
                  strokeDasharray="4 3"
                  opacity={0.65}
                />
              </svg>
            )}

            {/* CLEAN LARGE LOGO (NO WHITE CIRCULAR BOX, NO PADDING) */}
            <div
              style={{
                position: 'absolute',
                left: item.currentX - logoWidth / 2,
                top: item.currentY - logoHeight / 2,
                width: logoWidth,
                height: logoHeight,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 40 - rankIndex,
                filter: 'drop-shadow(0 4px 12px rgba(0, 0, 0, 0.25))',
              }}
            >
              <Img
                src={staticFile(item.company.logo)}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                }}
              />
            </div>

            {/* COMPANY NAME & LIVE MARKET CAP VALUE */}
            <div
              style={{
                position: 'absolute',
                left: item.currentX + logoWidth / 2 + 14 + xOffset,
                top: labelY - 26,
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
                  fontSize: 36,
                  fontWeight: 900,
                  color: item.company.textColor,
                  letterSpacing: '-0.5px',
                  textShadow: '0 2px 6px rgba(255, 255, 255, 0.98)',
                }}
              >
                {item.company.name}
              </span>
              <span
                style={{
                  fontSize: 33,
                  fontWeight: 900,
                  color: '#0f172a',
                  fontVariantNumeric: 'tabular-nums',
                  backgroundColor: 'rgba(255, 255, 255, 0.96)',
                  padding: '6px 15px',
                  borderRadius: 12,
                  boxShadow: '0 3px 10px rgba(0, 0, 0, 0.1)',
                  border: '1.5px solid rgba(226, 232, 240, 0.95)',
                  letterSpacing: '-0.5px',
                }}
              >
                {formatMarketCap(item.currentVal)}
              </span>
            </div>
          </React.Fragment>
        );
      })}

      {/* VERTICAL DIVIDER */}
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
      {/* RIGHT SECTION: 25% OF SCREEN (Width = 480px)              */}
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
            {/* HERO CARD FOR CURRENT #1 COMPANY */}
            <div
              style={{
                backgroundColor: '#ffffff',
                borderRadius: 20,
                padding: '14px 18px',
                boxShadow:
                  '0 16px 36px -8px rgba(0, 0, 0, 0.08), 0 2px 8px rgba(0, 0, 0, 0.04)',
                border: `3.5px solid ${currentLeader.company.color}55`,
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
                  background: currentLeader.company.color,
                  opacity: 0.22,
                  filter: 'blur(32px)',
                  pointerEvents: 'none',
                }}
              />

              {/* BIG LOGO OF COMPANY #1 (NO WHITE CIRCULAR BOX, NO PADDING) */}
              <div
                style={{
                  width: 360,
                  height: 165,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 10,
                  zIndex: 1,
                  filter: 'drop-shadow(0 8px 18px rgba(0, 0, 0, 0.16))',
                }}
              >
                <Img
                  src={staticFile(currentLeader.company.logo)}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                  }}
                />
              </div>

              {/* BIG COMPANY NAME */}
              <h2
                style={{
                  fontSize: 48,
                  fontWeight: 900,
                  color: '#0f172a',
                  letterSpacing: '-1px',
                  margin: '0 0 10px 0',
                  lineHeight: 1.1,
                  zIndex: 1,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  maxWidth: '100%',
                }}
              >
                {currentLeader.company.name}
              </h2>

              {/* BIG LIVE MARKET CAP VALUE HERO DISPLAY */}
              <div
                style={{
                  width: '100%',
                  backgroundColor: '#f8fafc',
                  borderRadius: 14,
                  padding: '10px 16px',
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
                    fontSize: 42,
                    fontWeight: 900,
                    color: currentLeader.company.textColor,
                    fontVariantNumeric: 'tabular-nums',
                    letterSpacing: '-1.5px',
                    lineHeight: 1,
                  }}
                >
                  {formatHeroMarketCap(currentLeader.currentVal)}
                </div>
              </div>
            </div>

            {/* TOP CONTENDERS LEADERBOARD (#2 to #7 - TOTAL 6 CONTENDERS) */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                flex: 1,
                minHeight: 0,
              }}
            >
              {companyData.slice(1, 7).map((item, idx) => {
                const isTopContender = idx <= 3; // Places #2, #3, #4, #5 get BIG FONT as requested
                return (
                  <div
                    key={`top-contender-${item.company.id}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      padding: isTopContender ? '0 18px' : '0 14px',
                      backgroundColor: '#ffffff',
                      borderRadius: 14,
                      border: '1.5px solid #e2e8f0',
                      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.03)',
                      flex: 1,
                      minHeight: 0,
                      gap: 12,
                    }}
                  >
                    {/* Rank */}
                    <span
                      style={{
                        fontSize: isTopContender ? 38 : 30,
                        fontWeight: 800,
                        color: isTopContender ? '#475569' : '#94a3b8',
                        width: isTopContender ? 48 : 38,
                        letterSpacing: '-1px',
                        flexShrink: 0,
                      }}
                    >
                      #{idx + 2}
                    </span>

                    {/* Logo (NO WHITE CIRCULAR BOX, NO PADDING) */}
                    <div
                      style={{
                        width: 105,
                        height: 75,
                        flexShrink: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        filter: 'drop-shadow(0 3px 8px rgba(0, 0, 0, 0.14))',
                      }}
                    >
                      <Img
                        src={staticFile(item.company.logo)}
                        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                      />
                    </div>

                    {/* Company Name & Market Cap */}
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        gap: 2,
                        flex: 1,
                        minWidth: 0,
                      }}
                    >
                      <span
                        style={{
                          fontSize: isTopContender
                            ? item.company.name.length <= 12
                              ? 43
                              : item.company.name.length <= 16
                              ? 43
                              : 45
                            : 43,
                          fontWeight: 800,
                          color: '#0f172a',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                          letterSpacing: '-0.7px',
                          lineHeight: 1.15,
                        }}
                      >
                        {item.company.name}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <span
                          style={{
                            fontSize: isTopContender ? 42 : 42,
                            fontWeight: 900,
                            color: item.company.textColor,
                            fontVariantNumeric: 'tabular-nums',
                            backgroundColor: '#f8fafc',
                            padding: isTopContender ? '3px 14px' : '2px 10px',
                            borderRadius: 8,
                            border: '1.2px solid #e2e8f0',
                            letterSpacing: '-0.5px',
                            lineHeight: 1.2,
                          }}
                        >
                          {formatMarketCap(item.currentVal)}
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

      {/* BACKGROUND SOUNDTRACK */}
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
