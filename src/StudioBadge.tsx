import React from 'react';

interface StudioBadgeProps {
  studio: string;
  size?: number;
}

interface StudioStyle {
  bg: string;
  color: string;
  border?: string;
  short: string;
}

const STUDIO_MAP: Record<string, StudioStyle> = {
  MAPPA: { bg: '#1c1e24', color: '#ffffff', border: '#444a59', short: 'MAPPA' },
  ufotable: { bg: '#880e4f', color: '#ffffff', border: '#ad1457', short: 'ufotable' },
  Madhouse: { bg: '#0d47a1', color: '#ffffff', border: '#1976d2', short: 'Madhouse' },
  Bones: { bg: '#e65100', color: '#ffffff', border: '#f57c00', short: 'Bones' },
  'Wit Studio': { bg: '#1b5e20', color: '#ffffff', border: '#2e7d32', short: 'Wit' },
  'Toei Animation': { bg: '#ff8f00', color: '#111111', border: '#ffa000', short: 'Toei' },
  Toei: { bg: '#ff8f00', color: '#111111', border: '#ffa000', short: 'Toei' },
  'Studio Pierrot': { bg: '#b71c1c', color: '#ffffff', border: '#c62828', short: 'Pierrot' },
  Pierrot: { bg: '#b71c1c', color: '#ffffff', border: '#c62828', short: 'Pierrot' },
  'A-1 Pictures': { bg: '#4a148c', color: '#ffffff', border: '#6a1b9a', short: 'A-1' },
  CloverWorks: { bg: '#00695c', color: '#ffffff', border: '#00897b', short: 'Clover' },
  Sunrise: { bg: '#bf360c', color: '#ffffff', border: '#d84315', short: 'Sunrise' },
  Trigger: { bg: '#c2185b', color: '#ffffff', border: '#e91e63', short: 'Trigger' },
  'White Fox': { bg: '#37474f', color: '#80d8ff', border: '#546e7a', short: 'White Fox' },
  'Production I.G': { bg: '#263238', color: '#ffcc80', border: '#37474f', short: 'Prod. I.G' },
  'Science SARU': { bg: '#004d40', color: '#a7ffeb', border: '#00695c', short: 'Sci SARU' },
  'Doga Kobo': { bg: '#880e4f', color: '#f8bbd0', border: '#ad1457', short: 'Doga Kobo' },
  Gainax: { bg: '#311b92', color: '#ffffff', border: '#4527a0', short: 'Gainax' },
  OLM: { bg: '#e65100', color: '#ffffff', border: '#ff6d00', short: 'OLM' },
  'Studio Gallop': { bg: '#4e342e', color: '#ffffff', border: '#6d4c41', short: 'Gallop' },
  'Studio Deen': { bg: '#b71c1c', color: '#ffffff', border: '#c62828', short: 'Deen' },
  Gonzo: { bg: '#006064', color: '#80deea', border: '#00838f', short: 'Gonzo' },
  Manglobe: { bg: '#212121', color: '#ffb300', border: '#424242', short: 'Manglobe' },
  'Studio Comet': { bg: '#1a237e', color: '#ffffff', border: '#283593', short: 'Comet' },
  'TMS Entertainment': { bg: '#b71c1c', color: '#ffffff', border: '#d32f2f', short: 'TMS' },
  'Nippon Animation': { bg: '#1565c0', color: '#ffffff', border: '#1e88e5', short: 'Nippon' },
};

export const StudioBadge: React.FC<StudioBadgeProps> = ({ studio, size = 36 }) => {
  const matched =
    STUDIO_MAP[studio] ||
    Object.entries(STUDIO_MAP).find(([k]) => studio.toLowerCase().includes(k.toLowerCase()))?.[1] || {
      bg: '#212121',
      color: '#ffffff',
      border: '#424242',
      short: studio.length > 8 ? studio.slice(0, 7) + '..' : studio,
    };

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2px 10px',
        height: `${size}px`,
        backgroundColor: matched.bg,
        color: matched.color,
        border: `1.5px solid ${matched.border || matched.bg}`,
        borderRadius: '6px',
        fontSize: '22px',
        fontWeight: 750,
        fontFamily: 'Inter, system-ui, -apple-system, Arial, sans-serif',
        letterSpacing: '0.4px',
        textTransform: 'uppercase',
        boxShadow: '0 2px 5px rgba(0,0,0,0.18)',
        whiteSpace: 'nowrap',
      }}
    >
      {matched.short}
    </div>
  );
};
