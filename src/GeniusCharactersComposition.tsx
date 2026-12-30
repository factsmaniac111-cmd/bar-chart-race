import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Easing,
  Img,
  Audio,
  staticFile,
} from 'remotion';

import { Bar, UNIFIED_FONT } from './Bar';
import {
  geniusRaceData,
  GENIUS_TOTAL_RACE_DURATION_FRAMES,
  GENIUS_RACE_MOTION_DURATION_FRAMES,
  GENIUS_STEP_DURATION_IN_FRAMES,
  GENIUS_OUTRO_DURATION_IN_FRAMES,
  GeniusParticipant,
} from './geniusCharactersData';
import { Outro } from './Outro';

// ─── Layout Constants (Matches BarChartRace & NflBarChartRace Style) ─────────
export const MAX_BARS = 10;
const BAR_HEIGHT = 94;
const BAR_GAP = 14;
const TOP_OFFSET = 4;

// Huge horizontal travel range (610px) for dramatic, alive bar growth & contraction
// Shortest bar (580px) cleanly fits ★ rating + longest name + portrait
const MIN_BAR_WIDTH = 530;
const MAX_BAR_WIDTH = 1420;
const LEADER_TARGET_WIDTH = 1090;

export const getYForRank = (rank: number): number => {
  return TOP_OFFSET + rank * (BAR_HEIGHT + BAR_GAP);
};

export const formatScore = (val: number): string => {
  if (!val || val <= 0) return '0.0';
  return val.toFixed(1);
};

export const TOTAL_RACE_FRAMES = GENIUS_TOTAL_RACE_DURATION_FRAMES;

// ─── Master Participants Setup ───────────────────────────────────────────────
const masterParticipantMap = new Map<string, GeniusParticipant>();
geniusRaceData.forEach((step) => {
  step.participants.forEach((p) => {
    if (!masterParticipantMap.has(p.id)) masterParticipantMap.set(p.id, p);
  });
});

const masterParticipants = Array.from(masterParticipantMap.values());
const P = masterParticipants.length;
const Y = geniusRaceData.length;

// Exact yearly knots: index 0..Y-1 correspond to 2008..2026
const NUM_KNOTS = Y;
const V = new Float64Array(P * NUM_KNOTS);
for (let pIdx = 0; pIdx < P; pIdx++) {
  const pId = masterParticipants[pIdx].id;
  for (let y = 0; y < Y; y++) {
    const participant = geniusRaceData[y].participants.find((x) => x.id === pId);
    V[pIdx * NUM_KNOTS + y] = participant ? participant.value : 0;
  }
}

// ─── Continuous Dynamic Spline (8s/year at 30fps) ────────────────────────────
const stepStartFrames = new Float64Array(Y);
for (let i = 0; i < Y - 1; i++) {
  stepStartFrames[i + 1] =
    stepStartFrames[i] + (geniusRaceData[i].durationFrames || GENIUS_STEP_DURATION_IN_FRAMES);
}

const getHistoricalProgress = (frame: number): number => {
  if (frame <= 0) return 0;
  if (frame >= GENIUS_RACE_MOTION_DURATION_FRAMES) return Y - 1;
  for (let i = 0; i < Y - 1; i++) {
    if (frame < stepStartFrames[i + 1]) {
      const span = Math.max(1, stepStartFrames[i + 1] - stepStartFrames[i]);
      return i + (frame - stepStartFrames[i]) / span;
    }
  }
  return Y - 1;
};

// Monotonic cubic Hermite interpolation (Fritsch-Carlson), C1 continuous across years
const getContinuousValue = (pIndex: number, frame: number): number => {
  const progress = getHistoricalProgress(frame);
  const y0 = Math.min(NUM_KNOTS - 2, Math.floor(progress));
  const y1 = y0 + 1;
  const t = Math.max(0, Math.min(1, progress - y0));
  const b = pIndex * NUM_KNOTS;

  const v0 = V[b + y0];
  const v1 = V[b + y1];

  let val: number;
  if (t <= 0) {
    val = v0;
  } else if (t >= 1) {
    val = v1;
  } else {
    const delta = v1 - v0;
    const delta0 = y0 > 0 ? v0 - V[b + y0 - 1] : delta;
    const delta1 = y1 < NUM_KNOTS - 1 ? V[b + y1 + 1] - v1 : delta;

    let m0 = 0;
    let m1 = 0;
    if (delta0 * delta > 0) {
      m0 = (2 * delta0 * delta) / (delta0 + delta);
    }
    if (delta * delta1 > 0) {
      m1 = (2 * delta * delta1) / (delta + delta1);
    }

    const t2 = t * t;
    const t3 = t2 * t;
    const h00 = 2 * t3 - 3 * t2 + 1;
    const h10 = t3 - 2 * t2 + t;
    const h01 = -2 * t3 + 3 * t2;
    const h11 = t3 - t2;

    val = h00 * v0 + h10 * m0 + h01 * v1 + h11 * m1;
  }

  return Math.max(0, val);
};

// ─── Precompute Instantaneous & Smoothed Ranks + Responsive Live Axis Window ─
const rawRanks = new Int16Array(TOTAL_RACE_FRAMES * P);
const smoothRanks = new Float32Array(TOTAL_RACE_FRAMES * P);

const currentVisualRank = new Float32Array(P);
const initialVals = masterParticipants.map((_, pIdx) => ({
  pIdx,
  val: getContinuousValue(pIdx, 0),
}));
initialVals.sort((a, b) => b.val - a.val);
initialVals.forEach((item, r) => {
  currentVisualRank[item.pIdx] = r;
});

const frameItems: { pIdx: number; val: number }[] = [];
for (let p = 0; p < P; p++) {
  frameItems.push({ pIdx: p, val: 0 });
}

const smoothAxisMaxArray = new Float64Array(TOTAL_RACE_FRAMES);
const smoothAxisMinArray = new Float64Array(TOTAL_RACE_FRAMES);

// Tight live Top-10 window so even clustered years (e.g. 2026: 65..86) show huge dynamic movement
const getTargetAxisMax = (leaderVal: number): number => Math.max(10, leaderVal * 1.008);
const getTargetAxisMin = (tenthVal: number, leaderVal: number): number => {
  const capped = Math.min(tenthVal * 0.96, leaderVal - 14);
  return Math.max(0, capped);
};

let runningAxisMax = getTargetAxisMax(Math.max(0.1, initialVals[0]?.val ?? 0.1));
let runningAxisMin = getTargetAxisMin(
  Math.max(0, initialVals[Math.min(MAX_BARS - 1, initialVals.length - 1)]?.val ?? 0),
  Math.max(0.1, initialVals[0]?.val ?? 0.1)
);

for (let f = 0; f < TOTAL_RACE_FRAMES; f++) {
  for (let p = 0; p < P; p++) {
    frameItems[p].pIdx = p;
    frameItems[p].val = getContinuousValue(p, f);
  }

  frameItems.sort((a, b) => {
    const diff = b.val - a.val;
    if (Math.abs(diff) > 0.08) return diff;
    if (f > 0) {
      const prevBase = (f - 1) * P;
      return rawRanks[prevBase + a.pIdx] - rawRanks[prevBase + b.pIdx];
    }
    return diff;
  });

  const base = f * P;
  for (let r = 0; r < P; r++) {
    rawRanks[base + frameItems[r].pIdx] = r;
  }

  for (let p = 0; p < P; p++) {
    const r = rawRanks[base + p];
    const delta = r - currentVisualRank[p];
    if (Math.abs(delta) < 0.002) {
      currentVisualRank[p] = r;
    } else {
      currentVisualRank[p] += delta * 0.13;
    }
    smoothRanks[base + p] = currentVisualRank[p];
  }

  const leaderVal = Math.max(0.1, frameItems[0]?.val ?? 0.1);
  const tenthIdx = Math.min(MAX_BARS - 1, frameItems.length - 1);
  const tenthVal = Math.max(0, frameItems[tenthIdx]?.val ?? 0);

  const targetAxisMax = getTargetAxisMax(leaderVal);
  const targetAxisMin = getTargetAxisMin(tenthVal, leaderVal);

  // Fast, responsive tracking (0.075) so bars visibly stretch and pull back in real time
  runningAxisMax += (targetAxisMax - runningAxisMax) * 0.075;
  if (runningAxisMax < leaderVal * 1.005) {
    runningAxisMax = leaderVal * 1.005;
  }
  runningAxisMin += (targetAxisMin - runningAxisMin) * 0.075;

  smoothAxisMaxArray[f] = runningAxisMax;
  smoothAxisMinArray[f] = runningAxisMin;
}

const getSmoothAxisMax = (frame: number): number => {
  const cf = Math.max(0, Math.min(TOTAL_RACE_FRAMES - 1, Math.round(frame)));
  return smoothAxisMaxArray[cf];
};

const getSmoothAxisMin = (frame: number): number => {
  const cf = Math.max(0, Math.min(TOTAL_RACE_FRAMES - 1, Math.round(frame)));
  return smoothAxisMinArray[cf];
};

const getSmoothedRank = (pIndex: number, frame: number): number => {
  const cf = Math.max(0, Math.min(TOTAL_RACE_FRAMES - 1, Math.round(frame)));
  return smoothRanks[cf * P + pIndex];
};

const getInstantaneousRank = (pIndex: number, frame: number): number => {
  const cf = Math.max(0, Math.min(TOTAL_RACE_FRAMES - 1, Math.round(frame)));
  return rawRanks[cf * P + pIndex];
};

// ─── Exponential + Cubic Dynamic Bar Scale (Dramatic Motion!) ────────────────
// Compares every bar across the live Top-10 window using a convex exponential curve
// blended with absolute cubic-like score energy so rising characters ACCELERATE
// dramatically rightward and falling characters visibly contract!
const EXP_K = 2.05;
const EXP_NORM = Math.exp(EXP_K) - 1;

export const computeDynamicRatio = (val: number, axisMin: number, axisMax: number): number => {
  if (val <= 0) return 0;
  const span = Math.max(8, axisMax - axisMin);
  const u = Math.max(0, Math.min(1, (val - axisMin) / span));
  const expWindow = (Math.exp(EXP_K * u) - 1) / EXP_NORM; // Dramatic convex stretch inside live Top-10
  const absCubic = Math.pow(Math.max(0, Math.min(1, val / 100)), 2.2); // Global score momentum
  return Math.max(0, Math.min(1, 0.84 * expWindow + 0.16 * absCubic));
};

// ─── First-Time Top 5 Breakout Spotlight (3.5s / 105 frames at 30fps) ────────
interface BreakoutSpotlight {
  pIdx: number;
  participant: GeniusParticipant;
  startFrame: number;
  endFrame: number;
  rank: number;
}

const SPOTLIGHT_DURATION_FRAMES = 105;
const breakoutSpotlights: BreakoutSpotlight[] = [];
const seenTop5 = new Set<number>();

for (let pIdx = 0; pIdx < P; pIdx++) {
  if (rawRanks[pIdx] <= 4 && getContinuousValue(pIdx, 0) > 0) {
    seenTop5.add(pIdx);
  }
}

for (let f = 15; f < GENIUS_RACE_MOTION_DURATION_FRAMES; f++) {
  const base = f * P;
  for (let pIdx = 0; pIdx < P; pIdx++) {
    const r = rawRanks[base + pIdx];
    if (r <= 4 && !seenTop5.has(pIdx) && getContinuousValue(pIdx, f) > 0) {
      seenTop5.add(pIdx);
      if (breakoutSpotlights.length > 0) {
        const prev = breakoutSpotlights[breakoutSpotlights.length - 1];
        if (prev.endFrame > f) prev.endFrame = f;
      }
      breakoutSpotlights.push({
        pIdx,
        participant: masterParticipants[pIdx],
        startFrame: f,
        endFrame: Math.min(GENIUS_RACE_MOTION_DURATION_FRAMES, f + SPOTLIGHT_DURATION_FRAMES),
        rank: r + 1,
      });
    }
  }
}

const getActiveSpotlight = (
  frame: number
): { spotlight: BreakoutSpotlight; progress: number } | null => {
  for (let i = 0; i < breakoutSpotlights.length; i++) {
    const s = breakoutSpotlights[i];
    if (frame >= s.startFrame && frame < s.endFrame) {
      return {
        spotlight: s,
        progress: (frame - s.startFrame) / SPOTLIGHT_DURATION_FRAMES,
      };
    }
  }
  return null;
};

// Character font size inside bar so ★ IMDb rating + full character name + portrait fit cleanly
export const getCharacterBarFontSize = (charName: string): string => {
  const len = charName.length;
  if (len >= 18) return '34px';
  if (len >= 15) return '39px';
  if (len >= 13) return '43px';
  return '48px';
};

// ─── MAIN COMPOSITION ────────────────────────────────────────────────────────
export const GeniusCharactersComposition: React.FC = () => {
  const frame = useCurrentFrame();

  const raceDuration = GENIUS_TOTAL_RACE_DURATION_FRAMES;
  const totalDuration = raceDuration + GENIUS_OUTRO_DURATION_IN_FRAMES;

  const isRaceVisible = frame < raceDuration + 8;
  const isOutroVisible = frame >= raceDuration - 10;

  const raceOpacity = interpolate(frame, [raceDuration - 10, raceDuration], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const outroOpacity = interpolate(frame, [raceDuration - 10, raceDuration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const introExpansion = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  const stepProgress = getHistoricalProgress(frame);
  const stepIdx = Math.min(Y - 1, Math.floor(stepProgress));
  const currentStep = geniusRaceData[stepIdx];
  const localT = Math.max(0, Math.min(1, stepProgress - stepIdx));
  const currentYear = `${currentStep.year}`;
  const isAtEndHold = frame >= GENIUS_RACE_MOTION_DURATION_FRAMES;
  const monthIndex = isAtEndHold ? 0 : Math.min(11, Math.floor(localT * 12));
  const currentMonth = isAtEndHold ? 'Final' : MONTHS[monthIndex];

  const allBars = masterParticipants.map((participant, pIdx) => ({
    participant,
    smoothedRank: getSmoothedRank(pIdx, frame),
    instantaneousRank: getInstantaneousRank(pIdx, frame),
    continuousValue: getContinuousValue(pIdx, frame),
  }));

  const sortedBars = [...allBars].sort((a, b) => a.smoothedRank - b.smoothedRank);
  const visibleBars = sortedBars
    .filter((b) => b.smoothedRank < MAX_BARS + 0.85 && b.continuousValue > 0.1)
    .map((b) => ({ ...b }));

  const topRankItem = allBars.find((b) => b.instantaneousRank === 0) ?? visibleBars[0];
  const topLeaderValue = Math.max(0.1, topRankItem?.continuousValue ?? 0.1);
  const smoothAxisMax = Math.max(topLeaderValue, getSmoothAxisMax(frame));
  const smoothAxisMin = Math.min(smoothAxisMax - 12, getSmoothAxisMin(frame));

  // Leader ceiling also gently breathes with peak score (90s/100s stretch further than 80s!)
  const peakFactor = Math.max(0.84, Math.min(1.0, topLeaderValue / 100));
  const dynamicMaxBarWidth = MIN_BAR_WIDTH + (MAX_BAR_WIDTH - MIN_BAR_WIDTH) * peakFactor;

  const leaderParticipant = topRankItem.participant;
  const activeSpotlightData = isAtEndHold ? null : getActiveSpotlight(frame);
  const showcaseParticipant = activeSpotlightData
    ? activeSpotlightData.spotlight.participant
    : leaderParticipant;

  const renderedBars = visibleBars.map(
    ({ participant, smoothedRank, instantaneousRank, continuousValue }) => {
      const isLeader = instantaneousRank === 0;
      const animY = getYForRank(smoothedRank);

      const valueRatio = computeDynamicRatio(continuousValue, smoothAxisMin, smoothAxisMax);

      // Dramatic exponential length mapping with smooth leader surge
      const baseBarWidth = MIN_BAR_WIDTH + valueRatio * (dynamicMaxBarWidth - MIN_BAR_WIDTH);
      const leaderSurge =
        Math.max(0, 1 - smoothedRank) * Math.max(0, LEADER_TARGET_WIDTH - baseBarWidth);
      const targetBarWidth = baseBarWidth + leaderSurge;

      const barWidth = MIN_BAR_WIDTH + (targetBarWidth - MIN_BAR_WIDTH) * introExpansion;

      let opacity = 1;
      if (smoothedRank > MAX_BARS - 1) {
        opacity = Math.max(0, Math.min(1, 1 - (smoothedRank - (MAX_BARS - 1))));
      }
      if (continuousValue < 2) {
        opacity *= Math.max(0, continuousValue / 2);
      }

      const isClimbing = instantaneousRank < smoothedRank;
      const barZIndex = isLeader
        ? 50
        : Math.max(1, 35 - instantaneousRank) + (isClimbing ? 10 : 0);

      return (
        <Bar
          key={participant.id}
          id={participant.id}
          name={participant.name}
          rating={participant.imdbRating}
          ratingFontSize={48}
          color={participant.color}
          avatar={participant.avatar}
          value={continuousValue}
          formatValue={formatScore}
          nameFontSize="56px"
          width={barWidth}
          translateY={animY}
          opacity={opacity}
          height={BAR_HEIGHT}
          isLeader={isLeader}
          zIndex={barZIndex}
          rank={instantaneousRank}
          smoothedRank={smoothedRank}
          frame={frame}
          imagePosition="center 15%"
        />
      );
    }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#ffffff',
        fontFamily: UNIFIED_FONT,
        overflow: 'hidden',
      }}
    >
      {/* Clean pure white background */}

      {isRaceVisible && (
        <div style={{ position: 'absolute', inset: 0, opacity: raceOpacity }}>
          {/* Left Side: Top 10 Character Bars */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: `${MAX_BAR_WIDTH}px`,
              height: '1080px',
              zIndex: 10,
            }}
          >
            {renderedBars}
          </div>

          {/* ── Right Side Panel: Large Year/Month, LARGE Character Name, LARGE Series Name & BIGGER Portrait ── */}
          <div
            style={{
              position: 'absolute',
              top: '20px',
              right: '28px',
              width: '560px',
              bottom: '24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              textAlign: 'right',
              zIndex: 30,
            }}
          >
            {/* ── TOP SECTION: Big Bold Year & Month ── */}
            <div
              style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                textAlign: 'right',
                marginTop: '16px',
              }}
            >
              <div
                style={{
                  fontSize: '132px',
                  fontWeight: 950,
                  color: '#0f172a',
                  lineHeight: 0.88,
                  letterSpacing: '-4px',
                  fontVariantNumeric: 'tabular-nums',
                  fontFamily: UNIFIED_FONT,
                  textAlign: 'right',
                }}
              >
                {currentYear}
              </div>
              <div
                style={{
                  fontSize: isAtEndHold ? '58px' : '68px',
                  fontWeight: 900,
                  color: '#1e293b',
                  lineHeight: 1.05,
                  letterSpacing: '-0.5px',
                  marginTop: '4px',
                  fontFamily: UNIFIED_FONT,
                  textAlign: 'right',
                }}
              >
                {currentMonth}
              </div>
            </div>

            {/* ── BOTTOM SECTION: Large Character Name, Large (Series Name) & BIG Portrait ── */}
            <div
              style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                textAlign: 'right',
              }}
            >
              {/* 1. Large Character Name */}
              <div
                style={{
                  fontSize:
                    showcaseParticipant.name.length > 18
                      ? '50px'
                      : showcaseParticipant.name.length > 14
                      ? '58px'
                      : '68px',
                  fontWeight: 950,
                  color: '#0f172a',
                  lineHeight: 1.0,
                  letterSpacing: '-1.5px',
                  fontFamily: UNIFIED_FONT,
                  marginBottom: '6px',
                  textAlign: 'right',
                  width: '100%',
                }}
              >
                {showcaseParticipant.name}
              </div>

              {/* 2. Large Series Name in Brackets (Bold Distinct Color) */}
              <div
                style={{
                  fontSize: showcaseParticipant.show.length > 18 ? '36px' : '44px',
                  fontWeight: 950,
                  color: showcaseParticipant.seriesColor,
                  letterSpacing: '-0.8px',
                  fontFamily: UNIFIED_FONT,
                  lineHeight: 1.08,
                  marginBottom: '12px',
                  textAlign: 'right',
                  width: '100%',
                }}
              >
                ({showcaseParticipant.show})
              </div>

              {/* 3. BIGGER Borderless Showcase Portrait */}
              <div
                style={{
                  width: '540px',
                  height: '620px',
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'flex-end',
                  flexShrink: 0,
                  position: 'relative',
                }}
              >
                <Img
                  src={staticFile(showcaseParticipant.avatar)}
                  alt={showcaseParticipant.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    objectPosition: 'right bottom',
                    display: 'block',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Animated Outro End Scene ── */}
      {isOutroVisible && (
        <div style={{ position: 'absolute', inset: 0, opacity: outroOpacity, zIndex: 60 }}>
          <Outro frame={(frame - (raceDuration - 10)) * 2} />
        </div>
      )}

      {/* ── Background Music from public/audio/ ── */}
      <Audio
        src={staticFile('audio/bgm.mp3')}
        loop
        volume={(f) =>
          interpolate(
            f,
            [0, 23, totalDuration - 30, totalDuration],
            [0, 0.75, 0.75, 0],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          )
        }
      />
    </AbsoluteFill>
  );
};
