import React from 'react';
import { Img, staticFile } from 'remotion';

interface FlagProps {
  country: string;
  size?: number;
  width?: number;
  height?: number;
}

const COUNTRY_FLAG_MAP: Record<string, string> = {
  'united kingdom': 'uk',
  'great britain': 'uk',
  'britain': 'uk',
  'uk': 'uk',
  'gb': 'uk',
  'united states': 'usa',
  'united states of america': 'usa',
  'us': 'usa',
  'usa': 'usa',
  'ireland': 'ireland',
  'irl': 'ireland',
  'new zealand': 'nzl',
  'nzl': 'nzl',
  'south korea': 'south_korea',
  'korea': 'south_korea',
  'trinidad and tobago': 'trinidad',
  'trinidad': 'trinidad',
  'colombia': 'colombia',
  'cuba': 'cuba',
  'barbados': 'barbados',
  'australia': 'australia',
  'canada': 'canada',
};

export const Flag: React.FC<FlagProps> = ({
  country,
  size = 48,
  width,
  height,
}) => {
  const rawNormalized = (country || 'USA').toLowerCase().trim();
  const normalized = COUNTRY_FLAG_MAP[rawNormalized] || rawNormalized;
  const flagW = width || size;
  const flagH = height || Math.round((flagW * 2) / 3); // Standard 3:2 flag proportion

  return (
    <div
      style={{
        width: `${flagW}px`,
        height: `${flagH}px`,
        borderRadius: '7px',
        overflow: 'hidden',
        boxShadow: '0 3px 10px rgba(0, 0, 0, 0.4)',
        border: '2.5px solid rgba(255, 255, 255, 0.95)',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f1f5f9',
        flexShrink: 0,
      }}
    >
      <Img
        src={staticFile(`flags/${normalized}.png`)}
        alt={country}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
        }}
      />
    </div>
  );
};
