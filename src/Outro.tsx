import React from 'react';
import { interpolate, Easing } from 'remotion';

interface OutroProps {
  frame: number;
}

export const Outro: React.FC<OutroProps> = ({ frame }) => {
  // Smooth entrance scale & opacity
  const opacity = interpolate(frame, [0, 25], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const scale = interpolate(
    frame,
    [0, 25, 75, 80, 90],
    [0.75, 1, 1, 0.93, 1],
    {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Transition to 'SUBSCRIBED' state with a click pulse
  const isSubscribed = frame >= 80;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#ffffff',
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 50,
      }}
    >
      {/* Big Subscribe Button at Centre */}
      <div
        style={{
          opacity,
          transform: `scale(${scale})`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '20px',
          padding: '28px 72px',
          minWidth: '500px',
          borderRadius: '100px',
          backgroundColor: isSubscribed ? '#0f172a' : '#dc2626',
          color: '#ffffff',
          boxShadow: isSubscribed
            ? '0 16px 40px rgba(15, 23, 42, 0.25)'
            : '0 20px 50px rgba(220, 38, 38, 0.4), 0 6px 16px rgba(220, 38, 38, 0.25)',
          cursor: 'pointer',
          userSelect: 'none',
        }}
      >
        {/* Bell / Icon */}
        <svg
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill={isSubscribed ? '#ffffff' : 'none'}
          stroke="#ffffff"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {isSubscribed ? (
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          ) : (
            <>
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </>
          )}
        </svg>

        {/* Text */}
        <span
          style={{
            fontSize: '44px',
            fontWeight: 900,
            letterSpacing: '3px',
            textTransform: 'uppercase',
            lineHeight: 1,
          }}
        >
          {isSubscribed ? 'Subscribed' : 'Subscribe'}
        </span>
      </div>
    </div>
  );
};
