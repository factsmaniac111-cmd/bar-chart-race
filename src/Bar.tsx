import React from 'react';
import { Img, staticFile } from 'remotion';
import { Flag } from './Flag';

export interface BarProps {
  id: string;
  name: string;
  ticker?: string;
  glyph?: string;
  symbolDesc?: string;
  title?: string;
  country?: string;
  color: string;
  avatar?: string;
  teamLogo?: string;
  value?: number;
  width: number;
  translateY: number;
  opacity: number;
  height?: number;
  logoScale?: number;
  imageScale?: number;
  isLeader?: boolean;
  zIndex?: number;
  rank?: number;
  smoothedRank?: number;
  frame?: number;
  numberColor?: string;
  nameFontSize?: string;
  simpleColor?: boolean;
  imagePosition?: string;
  rating?: string;
  yearBadge?: string;
  subtitle?: string;
  formatValue?: (val: number) => string;
  hideBadge?: boolean;
  outsideText?: string;
  outsideFontSize?: number;
  ratingFontSize?: number;
}

export const UNIFIED_FONT =
  'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

// Global cumulative revenue / value formatted as full USD integers with commas (e.g. $3,820,000,000)
export function formatMarketCap(val: number): string {
  if (!val || val <= 0) return '$0';
  return `$${Math.round(val * 1_000_000).toLocaleString('en-US')}`;
}

export const formatCelebrants = formatMarketCap;
export const formatConsoleSales = formatMarketCap;
export const formatNetWorth = formatMarketCap;
export const formatPopularityNumber = formatMarketCap;
export const formatRating = formatMarketCap;
export const formatPopulation = formatMarketCap;

export const Bar: React.FC<BarProps> = React.memo(({
  id,
  name,
  country,
  color = '#2563eb',
  avatar,
  teamLogo,
  value = 0,
  width,
  translateY,
  opacity,
  height = 90,
  logoScale,
  imageScale = 1,
  isLeader = false,
  zIndex = 1,
  numberColor,
  nameFontSize,
  imagePosition = 'center 20%',
  rating,
  yearBadge,
  subtitle,
  formatValue,
  hideBadge = false,
  outsideText,
  outsideFontSize,
  ratingFontSize,
}) => {
  const displayValue = outsideText ?? (formatValue ?? formatMarketCap)(value);
  const resolvedRatingSize = ratingFontSize ?? Math.round(height * 0.56);
  // On white background: crisp dark slate for standard bars, rich amber for leader
  const textColor = numberColor || (isLeader ? '#b45309' : '#0f172a');

  // Gradient for the bar: luminous, vibrant, solid 100% opaque
  const barGradient = `linear-gradient(90deg, ${color} 0%, ${color} 100%)`;

  // Bar length strictly represents the actual value
  const barWidth = Math.max(0, width);

  // Fixed, consistent sizing so elements NEVER snap or wobble as barWidth changes
  const logoHeight = height;
  const logoWidth = logoScale ? Math.round(height * logoScale) : height;

  // Country flag inside bar (3:2 ratio) - fixed size to prevent layout jumps
  const flagHeight = 52;
  const flagWidth = Math.round((flagHeight * 3) / 2);

  // Larger, bold movie name text inside every bar
  const nameLen = name.length;
  const uniformNameFontSize = `${
    nameLen > 16 ? 40 : nameLen > 13 ? 46 : nameLen > 11 ? 52 : 58
  }px`;

  // Very big numerical value outside the bar
  const valueFontSize = Math.round(height * 0.52);

  // Smooth sub-pixel horizontal bar offset prevents 1px stepping during slow 8s/year motion;
  // vertical rank position stays integer-snapped so settled bars remain rock-solid
  const FULL_BAR_WIDTH = 1920;
  const smoothBarWidth = Number(barWidth.toFixed(2));
  const roundedTranslateY = Math.round(translateY);
  const barOffsetX = Number((smoothBarWidth - FULL_BAR_WIDTH).toFixed(2));

  return (
    <div
      id={`bar-${id}`}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '1920px',
        height: `${height}px`,
        transform: `translate3d(0px, ${roundedTranslateY}px, 0px)`,
        opacity,
        zIndex,
        pointerEvents: 'none',
      }}
    >
      {/* ── 1. Main Solid Bar (Integer-snapped single horizontal transform, fixed inner layer so content NEVER wobbles) ── */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: `${FULL_BAR_WIDTH}px`,
          height: `${height}px`,
          transform: `translate3d(${barOffsetX}px, 0px, 0px)`,
          backfaceVisibility: 'hidden',
          background: barGradient,
          borderRadius: '0 20px 20px 0',
          boxSizing: 'border-box',
          overflow: 'hidden',
          border: isLeader
            ? '2.5px solid #f59e0b'
            : '1px solid rgba(0, 0, 0, 0.08)',
          borderLeft: 'none',
          boxShadow: isLeader
            ? `0 4px 16px rgba(245, 158, 11, 0.35)`
            : `0 2px 6px rgba(0, 0, 0, 0.07)`,
        }}
      >
        {/* Subtle glass reflection highlight */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '40%',
            background: 'linear-gradient(180deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0) 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* Fixed Right-Pinned Content Layer (NEVER reflows as bar grows) */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            height: `${height}px`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: '14px',
            zIndex: 2,
            whiteSpace: 'nowrap',
            transform: 'translateZ(0)',
          }}
        >
          {/* 1. Optional Team Logo / Rating / Year Badge / Flag */}
          {hideBadge ? null : teamLogo ? (
            <div
              style={{
                width: `${Math.round(height * 0.72)}px`,
                height: `${Math.round(height * 0.72)}px`,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 0,
                boxSizing: 'border-box',
                flexShrink: 0,
                marginRight: '2px',
              }}
            >
              <Img
                src={staticFile(teamLogo)}
                alt={`${name} team logo`}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  display: 'block',
                  filter:
                    'drop-shadow(0 0 1.5px rgba(255, 255, 255, 0.95)) drop-shadow(0 0 1.5px rgba(255, 255, 255, 0.95)) drop-shadow(0 2px 5px rgba(0, 0, 0, 0.45))',
                }}
              />
            </div>
          ) : rating ? (
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: 0,
                marginRight: '8px',
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  color: '#fbbf24',
                  fontSize: `${resolvedRatingSize}px`,
                  lineHeight: 1,
                  textShadow: '0 2px 5px rgba(0,0,0,0.45)',
                }}
              >
                ★
              </span>
              <span
                style={{
                  color: '#ffffff',
                  fontSize: `${resolvedRatingSize}px`,
                  fontWeight: 950,
                  fontFamily: UNIFIED_FONT,
                  fontVariantNumeric: 'tabular-nums',
                  lineHeight: 1,
                  textShadow: '0 2px 5px rgba(0,0,0,0.45)',
                }}
              >
                {rating}
              </span>
            </div>
          ) : yearBadge ? (
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '6px 12px',
                borderRadius: '10px',
                backgroundColor: 'rgba(255, 255, 255, 0.22)',
                border: '1.5px solid rgba(255, 255, 255, 0.45)',
                color: '#ffffff',
                fontSize: `${Math.round(height * 0.30)}px`,
                fontWeight: 900,
                fontFamily: UNIFIED_FONT,
                fontVariantNumeric: 'tabular-nums',
                letterSpacing: '0.2px',
                lineHeight: 1,
                flexShrink: 0,
                textShadow: '0 1px 3px rgba(0,0,0,0.3)',
              }}
            >
              {yearBadge}
            </div>
          ) : (
            <Flag country={country || 'USA'} width={flagWidth} height={flagHeight} />
          )}

          {/* 2. Name (optional stacked subtitle) — crisp, non-wobbling fixed typography */}
          {subtitle ? (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                justifyContent: 'center',
                gap: '4px',
                paddingLeft: '24px',
                marginRight: '4px',
              }}
            >
              <span
                style={{
                  color: '#ffffff',
                  fontSize: nameFontSize || `${nameLen > 16 ? 38 : nameLen > 13 ? 42 : 46}px`,
                  fontWeight: 900,
                  fontFamily: UNIFIED_FONT,
                  letterSpacing: '-0.5px',
                  lineHeight: 0.98,
                  whiteSpace: 'nowrap',
                  textShadow: '0 2px 6px rgba(0,0,0,0.58), 0 0 2px rgba(0,0,0,0.35)',
                  userSelect: 'none',
                  WebkitFontSmoothing: 'antialiased',
                  textRendering: 'geometricPrecision',
                }}
              >
                {name}
              </span>
              <span
                style={{
                  color: 'rgba(255, 255, 255, 0.94)',
                  fontSize: '21px',
                  fontWeight: 700,
                  fontFamily: UNIFIED_FONT,
                  letterSpacing: '0.2px',
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                  textShadow: '0 1px 5px rgba(0,0,0,0.62), 0 0 2px rgba(0,0,0,0.35)',
                  userSelect: 'none',
                  WebkitFontSmoothing: 'antialiased',
                }}
              >
                {subtitle}
              </span>
            </div>
          ) : (
            <span
              style={{
                color: '#ffffff',
                fontSize: nameFontSize || uniformNameFontSize,
                fontWeight: 900,
                fontFamily: UNIFIED_FONT,
                letterSpacing: '-0.4px',
                lineHeight: 1,
                whiteSpace: 'nowrap',
                textShadow: '0 2px 4px rgba(0,0,0,0.45)',
                userSelect: 'none',
                WebkitFontSmoothing: 'antialiased',
                textRendering: 'geometricPrecision',
              }}
            >
              {name}
            </span>
          )}

          {/* 3. Artist Portrait Badge (Completely at the right edge of the bar) */}
          <div
            style={{
              width: `${logoWidth}px`,
              height: `${logoHeight}px`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              backgroundColor: 'rgba(255, 255, 255, 0.14)',
              padding: 0,
              margin: 0,
              borderRadius: '0 18px 18px 0',
              overflow: 'hidden',
              zIndex: 2,
            }}
          >
            <Img
              src={staticFile(avatar || `brad_pitt_movies/${id}.jpg`)}
              alt={name}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: imagePosition,
                transform: imageScale !== 1 ? `scale(${imageScale})` : undefined,
                transformOrigin: 'center 38%',
                display: 'block',
              }}
            />
          </div>
        </div>
      </div>

      {/* ── 2. Outside Bar: Sales Value in Crisp Tabular Numbers (Integer GPU-translated) ── */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          transform: `translate3d(${(smoothBarWidth + 16).toFixed(2)}px, 0px, 0px)`,
          backfaceVisibility: 'hidden',
          display: 'flex',
          alignItems: 'center',
          height: `${height}px`,
          whiteSpace: 'nowrap',
        }}
      >
        <span
          style={{
            color: textColor,
            fontSize: `${outsideFontSize ?? valueFontSize}px`,
            fontWeight: 950,
            fontFamily: UNIFIED_FONT,
            fontVariantNumeric: 'tabular-nums',
            letterSpacing: outsideText ? '-0.6px' : '-0.5px',
            userSelect: 'none',
            WebkitFontSmoothing: 'antialiased',
            textShadow: isLeader && !outsideText
              ? '0 1px 2px rgba(245, 158, 11, 0.18)'
              : 'none',
          }}
        >
          {displayValue}
        </span>
      </div>
    </div>
  );
});
