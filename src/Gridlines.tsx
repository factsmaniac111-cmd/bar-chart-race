import React from 'react';
import { UNIFIED_FONT } from './Bar';

export interface GridlinesProps {
  topValue: number;
  chartWidth?: number;
  minBarWidth?: number;
  alpha?: number;
  height?: number;
}

export function toDynamicRatio(val: number, maxVal: number, alpha = 1): number {
  if (val <= 0 || maxVal <= 0) return 0;
  return Math.max(0, Math.min(1, Math.pow(val / maxVal, alpha)));
}

const LOG_TICKS = [
  5, 10, 15, 20, 25, 30, 40, 50, 60, 70, 80, 90, 100, 120,
];

export function formatTickLabel(val: number): string {
  return `${Math.round(val)}M`;
}

export const Gridlines: React.FC<GridlinesProps> = React.memo(({
  topValue,
  chartWidth = 1100,
  minBarWidth = 240,
  alpha = 1,
  height = 1080,
}) => {
  const safeTop = Math.max(20, topValue);
  const ticks: { val: number; x: number; opacity: number }[] = [];
  let lastX = -999;

  for (let i = 0; i < LOG_TICKS.length; i++) {
    const val = LOG_TICKS[i];
    if (val > safeTop * 1.02) continue;

    const ratio = toDynamicRatio(val, safeTop, alpha);
    const x = minBarWidth + ratio * (chartWidth - minBarWidth);

    if (x < minBarWidth + 20 || x > chartWidth + 10) continue;
    // Ensure labels don't crowd each other horizontally
    if (x - lastX < 95) continue;
    lastX = x;

    let edgeOpacity = 1;
    if (x > chartWidth - 70) {
      edgeOpacity = Math.max(0, (chartWidth - x) / 70);
    } else if (x < minBarWidth + 80) {
      edgeOpacity = Math.max(0, (x - minBarWidth) / 80);
    }

    if (edgeOpacity > 0.02) {
      ticks.push({ val, x, opacity: edgeOpacity });
    }
  }

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: `${chartWidth}px`,
        height: `${height}px`,
        pointerEvents: 'none',
        zIndex: 5,
      }}
    >
      {/* ── Subtle baseline X-axis track at bottom ── */}
      <div
        style={{
          position: 'absolute',
          bottom: '36px',
          left: 0,
          width: `${chartWidth}px`,
          height: '2px',
          backgroundColor: 'rgba(203, 213, 225, 0.7)',
        }}
      />

      {/* ── Dynamic Animated Moving Gridlines & Tick Badges ── */}
      {ticks.map((tick) => {
        const label = formatTickLabel(tick.val);

        return (
          <React.Fragment key={tick.val}>
            {/* 1. Full-Height Dashed Vertical Gridline */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: '36px',
                left: `${tick.x.toFixed(2)}px`,
                width: '1px',
                borderLeft: '1.5px dashed rgba(100, 116, 139, 0.22)',
                opacity: tick.opacity,
              }}
            />

            {/* 2. Top Pip Tick Marker */}
            <div
              style={{
                position: 'absolute',
                top: '2px',
                left: `${tick.x.toFixed(2)}px`,
                transform: 'translateX(-50%)',
                opacity: tick.opacity * 0.9,
                fontSize: '11px',
                fontWeight: 800,
                color: '#64748b',
                fontFamily: UNIFIED_FONT,
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                padding: '1px 5px',
                borderRadius: '4px',
                border: '1px solid rgba(203, 213, 225, 0.8)',
                letterSpacing: '0.2px',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
                whiteSpace: 'nowrap',
              }}
            >
              {label}
            </div>

            {/* 3. Bottom X-Axis Tick Badge */}
            <div
              style={{
                position: 'absolute',
                bottom: '6px',
                left: `${tick.x.toFixed(2)}px`,
                transform: 'translateX(-50%)',
                opacity: tick.opacity,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                whiteSpace: 'nowrap',
              }}
            >
              {/* Little upward indicator tick */}
              <div
                style={{
                  width: '2px',
                  height: '6px',
                  backgroundColor: '#94a3b8',
                  marginBottom: '2px',
                }}
              />
              <div
                style={{
                  padding: '3px 9px',
                  backgroundColor: '#ffffff',
                  border: '1.5px solid #cbd5e1',
                  borderRadius: '7px',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
                  color: '#334155',
                  fontSize: '14px',
                  fontWeight: 900,
                  fontFamily: UNIFIED_FONT,
                  letterSpacing: '-0.2px',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {label}
              </div>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
});
