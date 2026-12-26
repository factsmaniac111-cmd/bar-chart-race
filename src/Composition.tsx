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

import { Bar, UNIFIED_FONT, formatMarketCap } from './Bar';
import { toDynamicRatio } from './Gridlines';
import {
  raceData,
  TOTAL_RACE_DURATION_FRAMES,
  RACE_MOTION_DURATION_FRAMES,
  STEP_DURATION_IN_FRAMES,
  OUTRO_DURATION_IN_FRAMES,
  Participant,
} from './data';
import { Outro } from './Outro';

// ─── Layout Constants (12 Visible Athlete Bars) ─────────────────────────────
export const MAX_BARS = 10;
const BAR_HEIGHT = 94;
const BAR_GAP = 14;
const TOP_OFFSET = 4;

// Dynamic travel range (580px) so every bar visibly grows & contracts smoothly without clipping
const MIN_BAR_WIDTH = 560;
const MAX_BAR_WIDTH = 1140;

export const getYForRank = (rank: number): number => {
  return TOP_OFFSET + rank * (BAR_HEIGHT + BAR_GAP);
};

export const TOTAL_RACE_FRAMES = TOTAL_RACE_DURATION_FRAMES;

// ─── Master Participants Setup ───────────────────────────────────────────────
const masterParticipantMap = new Map<string, Participant>();
raceData.forEach((step) => {
  step.participants.forEach((p) => {
    if (!masterParticipantMap.has(p.id)) masterParticipantMap.set(p.id, p);
  });
});

const masterParticipants = Array.from(masterParticipantMap.values());
const participantIds = masterParticipants.map((p) => p.id);
const idToIndex = new Map<string, number>();
participantIds.forEach((id, i) => idToIndex.set(id, i));
const P = participantIds.length;
const Y = raceData.length;

// Total knot points = Y yearly start benchmarks + 1 end-of-final-year (Dec 2026) target
const NUM_KNOTS = Y + 1;
const V = new Float64Array(P * NUM_KNOTS);
for (let pIdx = 0; pIdx < P; pIdx++) {
  const pId = masterParticipants[pIdx].id;
  for (let y = 0; y < Y; y++) {
    const step = raceData[y];
    const participant = step.participants.find((x) => x.id === pId);
    V[pIdx * NUM_KNOTS + y] = participant ? participant.value : 0;
  }
  const lastStep = raceData[Y - 1];
  const lastP = lastStep.participants.find((x) => x.id === pId);
  V[pIdx * NUM_KNOTS + Y] = lastP ? (lastP.endValue ?? lastP.value) : 0;
}

// ─── Continuous Dynamic Spline (activity-weighted step durations) ─────────────
const stepStartFrames = new Float64Array(Y + 1);
for (let i = 0; i < Y; i++) {
  stepStartFrames[i + 1] = stepStartFrames[i] + (raceData[i].durationFrames ?? STEP_DURATION_IN_FRAMES);
}

const getHistoricalProgress = (frame: number): number => {
  if (frame <= 0) return 0;
  if (frame >= RACE_MOTION_DURATION_FRAMES) return Y;
  if (frame >= stepStartFrames[Y]) return Y;
  for (let i = 0; i < Y; i++) {
    if (frame < stepStartFrames[i + 1]) {
      const span = Math.max(1, stepStartFrames[i + 1] - stepStartFrames[i]);
      return i + (frame - stepStartFrames[i]) / span;
    }
  }
  return Y;
};

const getContinuousValue = (pIndex: number, frame: number): number => {
  const progress = getHistoricalProgress(frame);
  const y0 = Math.min(NUM_KNOTS - 2, Math.floor(progress));
  const y1 = y0 + 1;
  const rawT = Math.max(0, Math.min(1, progress - y0));
  const b = pIndex * NUM_KNOTS;

  const v0 = V[b + y0];
  const v1 = V[b + y1];

  let val: number;
  if (rawT <= 0) {
    val = v0;
  } else if (rawT >= 1) {
    val = v1;
  } else {
    // Linear parameter t preserves C1 continuous velocity across year boundaries
    const t = rawT;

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

// ─── Precompute Instantaneous and Smoothed Visual Ranks ──────────────────────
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
const smoothAlphaArray = new Float32Array(TOTAL_RACE_FRAMES);

// Pure continuous X-axis ceiling & tight live Top-10 floor tracking (zero discrete jumps)
const getTargetAxisMax = (leaderVal: number): number => {
  return Math.max(10, leaderVal * 1.04);
};

// Dynamic scaling exponent for clean visual separation across all 10 bars
const LINEAR_ALPHA = 0.62;

let runningAxisMax = getTargetAxisMax(Math.max(0.1, initialVals[0]?.val ?? 0.1));
let runningAxisMin = Math.max(0, (initialVals[Math.min(MAX_BARS - 1, initialVals.length - 1)]?.val ?? 0) * 0.9);
let runningAlpha = LINEAR_ALPHA;

for (let f = 0; f < TOTAL_RACE_FRAMES; f++) {
  for (let p = 0; p < P; p++) {
    frameItems[p].pIdx = p;
    frameItems[p].val = getContinuousValue(p, f);
  }
  // Stable sort with hysteresis deadband so nearly-equal bars never swap/flicker rapidly
  frameItems.sort((a, b) => {
    const diff = b.val - a.val;
    if (Math.abs(diff) > 0.05) return diff;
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
    // Smooth rank tracking with snap-to-integer deadband so settled bars stay rock-solid
    const delta = r - currentVisualRank[p];
    if (Math.abs(delta) < 0.002) {
      currentVisualRank[p] = r;
    } else {
      currentVisualRank[p] += delta * 0.065;
    }
    smoothRanks[base + p] = currentVisualRank[p];
  }

  const leaderVal = Math.max(0.1, frameItems[0]?.val ?? 0.1);
  const tenthIdx = Math.min(MAX_BARS - 1, frameItems.length - 1);
  const tenthVal = Math.max(0, frameItems[tenthIdx]?.val ?? 0);
  const targetAxisMax = getTargetAxisMax(leaderVal);
  const targetAxisMin = tenthVal * 0.92;

  // Smooth continuous tracking with zero step jumps so bars continuously expand/contract
  runningAxisMax += (targetAxisMax - runningAxisMax) * 0.015;
  if (runningAxisMax < leaderVal * 1.02) {
    runningAxisMax = leaderVal * 1.02;
  }
  runningAxisMin += (targetAxisMin - runningAxisMin) * 0.015;

  smoothAxisMaxArray[f] = runningAxisMax;
  smoothAxisMinArray[f] = runningAxisMin;

  // Constant exponent keeps every bar's relative speed smooth and predictable
  smoothAlphaArray[f] = runningAlpha;
}

const getSmoothAxisMax = (frame: number): number => {
  const cf = Math.max(0, Math.min(TOTAL_RACE_FRAMES - 1, Math.round(frame)));
  return smoothAxisMaxArray[cf];
};

const getSmoothAxisMin = (frame: number): number => {
  const cf = Math.max(0, Math.min(TOTAL_RACE_FRAMES - 1, Math.round(frame)));
  return smoothAxisMinArray[cf];
};

const getSmoothAlpha = (frame: number): number => {
  const cf = Math.max(0, Math.min(TOTAL_RACE_FRAMES - 1, Math.round(frame)));
  return smoothAlphaArray[cf];
};

const getSmoothedRank = (pIndex: number, frame: number): number => {
  const cf = Math.max(0, Math.min(TOTAL_RACE_FRAMES - 1, Math.round(frame)));
  return smoothRanks[cf * P + pIndex];
};

const getInstantaneousRank = (pIndex: number, frame: number): number => {
  const cf = Math.max(0, Math.min(TOTAL_RACE_FRAMES - 1, Math.round(frame)));
  return rawRanks[cf * P + pIndex];
};

// ─── First-Time Top 7 Breakout Spotlight (4 Seconds / 240 Frames) ─────────────
export interface BreakoutSpotlight {
  pIdx: number;
  participant: Participant;
  startFrame: number;
  endFrame: number;
  rank: number; // 1..7
}

const SPOTLIGHT_DURATION_FRAMES = 210; // 3.5 seconds at 60 FPS

export const breakoutSpotlights: BreakoutSpotlight[] = [];
const seenTop7 = new Set<number>();

// Seed only participants already active (> 0) in Top 5 at frame 0
for (let pIdx = 0; pIdx < P; pIdx++) {
  if (rawRanks[pIdx] <= 4 && getContinuousValue(pIdx, 0) > 0) {
    seenTop7.add(pIdx);
  }
}

for (let f = 30; f < RACE_MOTION_DURATION_FRAMES; f++) {
  const base = f * P;
  for (let pIdx = 0; pIdx < P; pIdx++) {
    const r = rawRanks[base + pIdx];
    // Trigger when an active movie enters Top 5 (#1 - #5) for the first time
    if (r <= 4 && !seenTop7.has(pIdx) && getContinuousValue(pIdx, f) > 0) {
      seenTop7.add(pIdx);
      const participant = masterParticipants[pIdx];
      // Trim previous spotlight if overlapping so the new Top 5 entrant shows immediately
      if (breakoutSpotlights.length > 0) {
        const prev = breakoutSpotlights[breakoutSpotlights.length - 1];
        if (prev.endFrame > f) prev.endFrame = f;
      }
      breakoutSpotlights.push({
        pIdx,
        participant,
        startFrame: f,
        endFrame: Math.min(RACE_MOTION_DURATION_FRAMES, f + SPOTLIGHT_DURATION_FRAMES),
        rank: r + 1,
      });
    }
  }
}

const getActiveSpotlight = (frame: number): { spotlight: BreakoutSpotlight; progress: number } | null => {
  for (let i = 0; i < breakoutSpotlights.length; i++) {
    const s = breakoutSpotlights[i];
    if (frame >= s.startFrame && frame < s.endFrame) {
      return { spotlight: s, progress: (frame - s.startFrame) / SPOTLIGHT_DURATION_FRAMES };
    }
  }
  return null;
};

// MAIN COMPOSITION
// =============================================================================
export const MyComposition: React.FC = () => {
  const frame = useCurrentFrame();

  const raceDuration = TOTAL_RACE_DURATION_FRAMES;
  const totalDuration = raceDuration + OUTRO_DURATION_IN_FRAMES;

  const isRaceVisible = frame < raceDuration + 15;
  const isOutroVisible = frame >= raceDuration - 15;

  const raceOpacity = interpolate(
    frame,
    [raceDuration - 15, raceDuration],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const outroOpacity = interpolate(
    frame,
    [raceDuration - 15, raceDuration],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Intro smooth bar expansion from left (0 to 60 frames)
  const introExpansion = interpolate(frame, [0, 60], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Continuous year & month across historical timeline knots
  const MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  const totalSteps = raceData.length;
  const stepProgress = getHistoricalProgress(frame);
  const stepIdx = Math.min(totalSteps - 1, Math.floor(stepProgress));
  const currentStep = raceData[stepIdx];
  const localT = Math.max(0, Math.min(1, stepProgress - stepIdx));
  const currentYear = `${currentStep.year}`;
  const isAtEndHold = frame >= RACE_MOTION_DURATION_FRAMES;
  const monthIndex = isAtEndHold ? 11 : Math.min(11, Math.floor(localT * 12));
  const currentMonth = MONTHS[monthIndex];

  // Map and evaluate all participants for current frame
  const allBars = masterParticipants.map((participant, pIdx) => {
    const smoothedRank = getSmoothedRank(pIdx, frame);
    const instantaneousRank = getInstantaneousRank(pIdx, frame);
    const continuousValue = getContinuousValue(pIdx, frame);
    return {
      participant,
      smoothedRank,
      instantaneousRank,
      continuousValue,
    };
  });

  // Sorted bars with graceful sliding inclusion for entering & exiting bars
  const sortedBars = [...allBars].sort((a, b) => a.smoothedRank - b.smoothedRank);
  const visibleBars = sortedBars
    .filter((b) => b.smoothedRank < MAX_BARS + 0.85)
    .map((b) => ({ ...b }));

  // Instantaneous leader, smooth continuous ceiling & Top-10 floor for dynamic breathing bars
  const topRankItem = allBars.find((b) => b.instantaneousRank === 0) ?? visibleBars[0];
  const topLeaderValue = Math.max(0.1, topRankItem?.continuousValue ?? 0.1);
  const smoothAxisMax = Math.max(topLeaderValue, getSmoothAxisMax(frame));
  const smoothAxisMin = Math.min(smoothAxisMax * 0.75, getSmoothAxisMin(frame));
  const smoothAlpha = getSmoothAlpha(frame);

  // Subtle macro-growth cap: #1 bar itself visibly creeps forward across decades (1030px -> 1140px)
  // even during long multi-year reigns while values keep climbing
  const raceProgress = Math.max(0, Math.min(1, frame / Math.max(1, RACE_MOTION_DURATION_FRAMES)));
  const dynamicMaxBarWidth = 1030 + raceProgress * (MAX_BAR_WIDTH - 1030);

  // Current #1 leader participant & high-res showcase image
  const leaderParticipant = topRankItem.participant;

  // When a new game reaches Top 3 for the first time, showcase its name, earnings, and image for 6 seconds!
  const activeSpotlightData = getActiveSpotlight(frame);
  const showcaseParticipant = activeSpotlightData
    ? activeSpotlightData.spotlight.participant
    : leaderParticipant;
  const showcaseValue = activeSpotlightData
    ? getContinuousValue(activeSpotlightData.spotlight.pIdx, frame)
    : topLeaderValue;

  // Render the visible bars
  const renderedBars = visibleBars.map(
    ({ participant, smoothedRank, instantaneousRank, continuousValue }) => {
      const isLeader = instantaneousRank === 0;
      const animY = getYForRank(smoothedRank);

      // Blend global ratio + live Top-10 spread ratio so EVERY bar visibly expands & contracts
      // as both the ceiling (#1) and floor (#10) move — never stuck/locked at a fixed pixel width!
      const globalRatio = toDynamicRatio(continuousValue, smoothAxisMax, smoothAlpha);
      const spreadDenom = Math.max(1, smoothAxisMax - smoothAxisMin);
      const spreadRaw = Math.max(0, Math.min(1, (continuousValue - smoothAxisMin) / spreadDenom));
      const spreadRatio = Math.pow(spreadRaw, 0.72);
      const valueRatio = 0.35 * globalRatio + 0.65 * spreadRatio;

      // Smooth dynamic continuous bar width scaling; ONLY #1 leader extends smoothly up to 1400 px
      const baseBarWidth = MIN_BAR_WIDTH + valueRatio * (dynamicMaxBarWidth - MIN_BAR_WIDTH);
      const LEADER_TARGET_WIDTH = 1400;
      const leaderExtra = Math.max(0, 1 - smoothedRank) * Math.max(0, LEADER_TARGET_WIDTH - baseBarWidth);
      const targetBarWidth = baseBarWidth + leaderExtra;

      const barWidth = MIN_BAR_WIDTH + (targetBarWidth - MIN_BAR_WIDTH) * introExpansion;

      // Smooth fade out for bars moving below 10th position
      let opacity = 1;
      if (smoothedRank > MAX_BARS - 1) {
        opacity = Math.max(0, Math.min(1, 1 - (smoothedRank - (MAX_BARS - 1))));
      }

      const isClimbing = instantaneousRank < smoothedRank;
      const barZIndex = isLeader ? 50 : Math.max(1, 35 - instantaneousRank) + (isClimbing ? 10 : 0);

      const barAvatar = participant.avatar;

      return (
        <Bar
          key={participant.id}
          id={participant.id}
          name={participant.name}
          ticker={participant.ticker}
          glyph={participant.glyph}
          title={participant.title}
          country={participant.country}
          color={participant.color}
          avatar={barAvatar}
          value={continuousValue}
          width={barWidth}
          translateY={animY}
          opacity={opacity}
          height={BAR_HEIGHT}
          isLeader={isLeader}
          zIndex={barZIndex}
          rank={instantaneousRank}
          smoothedRank={smoothedRank}
          frame={frame}
          rating={participant.rating ?? participant.glyph}
        />
      );
    }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#ffffff",
        fontFamily: UNIFIED_FONT,
        overflow: "hidden",
      }}
    >
      {/* Clean pure white background (no grid lines) */}

      {/* ── Main Bar Chart Race Scene ── */}
      {isRaceVisible && (
        <div style={{ position: 'absolute', inset: 0, opacity: raceOpacity }}>
          {/* Left Side: Visible Bars Covering Screen Height */}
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

          {/* ── Right Side Panel: Clean Minimalist Layout (Year, Large Month + Game Name, Earning & Extra-Large Artwork) ── */}
          <div
            style={{
              position: 'absolute',
              top: '28px',
              right: '36px',
              width: '620px',
              bottom: '36px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              textAlign: 'right',
              zIndex: 30,
            }}
          >
            {/* ── TOP SECTION: Clean Big Font Year & Era ── */}
            <div
              style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                textAlign: 'right',
                marginTop: '54px',
              }}
            >
              <div
                style={{
                  fontSize: '124px',
                  fontWeight: 950,
                  color: '#0f172a',
                  lineHeight: 0.9,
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
                  fontSize: '68px',
                  fontWeight: 900,
                  color: '#1e293b',
                  lineHeight: 1.05,
                  letterSpacing: '-0.5px',
                  marginTop: '6px',
                  fontFamily: UNIFIED_FONT,
                  textAlign: 'right',
                }}
              >
                {currentMonth}
              </div>
            </div>

            {/* ── BOTTOM SECTION: Movie Name, Value & Poster Image ── */}
            <div
              style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                textAlign: 'right',
              }}
            >
              {/* 1. Movie Name */}
              <div
                style={{
                  fontSize: showcaseParticipant.name.length > 22 ? '46px' : showcaseParticipant.name.length > 14 ? '54px' : '62px',
                  fontWeight: 950,
                  color: '#0f172a',
                  lineHeight: 1.06,
                  letterSpacing: '-1px',
                  fontFamily: UNIFIED_FONT,
                  marginBottom: '6px',
                  textAlign: 'right',
                  width: '100%',
                  maxWidth: '620px',
                }}
              >
                {showcaseParticipant.name}
              </div>

              {/* 2. Worldwide Box Office Gross */}
              <div
                style={{
                  fontSize: '40px',
                  fontWeight: 950,
                  color: '#dc2626',
                  fontVariantNumeric: 'tabular-nums',
                  letterSpacing: '-1px',
                  fontFamily: UNIFIED_FONT,
                  lineHeight: 1.1,
                  marginBottom: '12px',
                  textAlign: 'right',
                  width: '100%',
                }}
              >
                {formatMarketCap(showcaseValue)}
              </div>

              {/* 3. Borderless Showcase Movie Poster */}
              <div
                style={{
                  width: '500px',
                  height: '580px',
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
          <Outro frame={frame - (raceDuration - 30)} />
        </div>
      )}

      {/* ── Background Music from public/audio/ ── */}
      <Audio
        src={staticFile('audio/bgm.mp3')}
        loop
        volume={(f) =>
          interpolate(
            f,
            [0, 45, totalDuration - 60, totalDuration],
            [0, 0.75, 0.75, 0],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          )
        }
      />
    </AbsoluteFill>
  );
};
