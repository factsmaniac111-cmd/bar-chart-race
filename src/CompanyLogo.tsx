import React from 'react';
import { Img, staticFile } from 'remotion';

interface CompanyLogoProps {
  company: string;
  size?: number;
}

const FILE_LOGOS: Record<string, string> = {
  tesla: 'tesla.png',
  spacex: 'tesla.png',
  microsoft: 'microsoft.png',
  amazon: 'amazon.png',
  meta: 'meta.png',
  facebook: 'meta.png',
  nvidia: 'nvidia.png',
  oracle: 'oracle.png',
  lvmh: 'lvmh.jpg',
  'louis vuitton': 'lvmh.jpg',
  'louis voitton': 'lvmh.jpg',
  google: 'google.png',
  alphabet: 'google.png',
  walmart: 'walmart.png',
  américa: 'telmex.png',
  america: 'telmex.png',
  telmex: 'telmex.png',
  zara: 'zara.png',
  inditex: 'zara.png',
  reliance: 'reliance.jpg',
  adani: 'adani.png',
  dell: 'dell.png',
  bloomberg: 'bloomberg.png',
  ikea: 'ikea.png',
  aldi: 'aldi.png',
  arcelormittal: 'arcelormittal.png',
  mittal: 'arcelormittal.png',
  softbank: 'softbank.png',
  alibaba: 'alibaba.png',
  koch: 'koch.png',
  sands: 'sands.png',
  kingdom: 'kingdom.png',
  ebx: 'ebx.png',
};

export const CompanyLogo: React.FC<CompanyLogoProps> = ({ company, size = 62 }) => {
  const norm = company.toLowerCase();

  // 1. Berkshire Hathaway custom typography
  if (norm.includes('berkshire')) {
    return (
      <div
        style={{
          height: `${size}px`,
          maxWidth: `${Math.round(size * 2.4)}px`,
          display: 'inline-flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          lineHeight: 1.05,
          flexShrink: 0,
        }}
      >
        <span
          style={{
            fontSize: '13px',
            fontWeight: 900,
            fontFamily: 'Georgia, "Times New Roman", serif',
            color: '#0f172a',
            letterSpacing: '0.6px',
          }}
        >
          BERKSHIRE
        </span>
        <span
          style={{
            fontSize: '13px',
            fontWeight: 900,
            fontFamily: 'Georgia, "Times New Roman", serif',
            color: '#0f172a',
            letterSpacing: '0.6px',
          }}
        >
          HATHAWAY
        </span>
      </div>
    );
  }

  // 2. Original Historical Logos for Starting Era Companies (Rendered via authentic vector SVGs)
  const h = size;
  const renderSvgLogo = () => {
    // Ford Motor Company - Iconic Blue Oval with cursive script
    if (norm.includes('ford')) {
      const w = Math.round(h * 1.85);
      return (
        <svg viewBox="0 0 120 54" width={w} height={h}>
          <ellipse cx="60" cy="27" rx="57" ry="24" fill="#002c6c" stroke="#ffffff" strokeWidth="2.5" />
          <ellipse cx="60" cy="27" rx="53" ry="20" fill="none" stroke="#60a5fa" strokeWidth="1" />
          <text
            x="60"
            y="35"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="cursive, 'Brush Script MT', 'Segoe Script', Georgia"
            fontSize="31"
            fontStyle="italic"
            fontWeight="bold"
          >
            Ford
          </text>
        </svg>
      );
    }

    // Standard Oil - Historic Torch & Shield with bold block capitals
    if (norm.includes('standard')) {
      const w = Math.round(h * 2.1);
      return (
        <svg viewBox="0 0 136 54" width={w} height={h}>
          <rect x="2" y="2" width="132" height="50" rx="8" fill="#002b66" stroke="#cc0000" strokeWidth="2.5" />
          <path d="M68 6 C62 12, 60 16, 68 22 C76 16, 74 12, 68 6 Z" fill="#e11d48" />
          <path d="M68 10 C64 14, 63 16, 68 20 C73 16, 72 14, 68 10 Z" fill="#fbbf24" />
          <text
            x="68"
            y="41"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="Arial, 'Helvetica Neue', sans-serif"
            fontSize="15"
            fontWeight="900"
            letterSpacing="1.2"
          >
            STANDARD
          </text>
        </svg>
      );
    }

    // DuPont - Legendary Red Oval with QU PONT
    if (norm.includes('dupont')) {
      const w = Math.round(h * 1.85);
      return (
        <svg viewBox="0 0 120 54" width={w} height={h}>
          <ellipse cx="60" cy="27" rx="56" ry="24" fill="#d9232e" stroke="#ffffff" strokeWidth="2.5" />
          <ellipse cx="60" cy="27" rx="51" ry="19" fill="none" stroke="#ffffff" strokeWidth="1" />
          <text
            x="60"
            y="34"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="'Times New Roman', Georgia, serif"
            fontSize="18"
            fontWeight="900"
            letterSpacing="0.8"
          >
            QU PONT
          </text>
        </svg>
      );
    }

    // General Motors - Official GM Blue Rounded Square with underline
    if (norm.includes('general motors') || norm === 'gm') {
      const w = Math.round(h * 1.25);
      return (
        <svg viewBox="0 0 66 54" width={w} height={h}>
          <rect x="4" y="2" width="58" height="50" rx="10" fill="#005aa9" stroke="#ffffff" strokeWidth="1.5" />
          <text
            x="33"
            y="33"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="Arial, Helvetica, sans-serif"
            fontSize="26"
            fontWeight="900"
            letterSpacing="-0.5"
          >
            GM
          </text>
          <rect x="17" y="38" width="32" height="3" fill="#ffffff" rx="1.5" />
        </svg>
      );
    }

    // Getty Oil - Red circular disc with bold white geometric getty
    if (norm.includes('getty')) {
      const w = Math.round(h * 1.7);
      return (
        <svg viewBox="0 0 110 54" width={w} height={h}>
          <rect x="2" y="4" width="106" height="46" rx="8" fill="#d9232e" stroke="#fbbf24" strokeWidth="2" />
          <text
            x="55"
            y="36"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="Arial Black, Impact, sans-serif"
            fontSize="24"
            fontWeight="900"
            letterSpacing="1"
          >
            getty
          </text>
        </svg>
      );
    }

    // Hearst Corporation - Historic serif plaque
    if (norm.includes('hearst')) {
      const w = Math.round(h * 1.8);
      return (
        <svg viewBox="0 0 116 54" width={w} height={h}>
          <rect x="2" y="6" width="112" height="42" rx="4" fill="#0f172a" />
          <text
            x="58"
            y="33"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="Georgia, 'Times New Roman', serif"
            fontSize="20"
            fontWeight="800"
            letterSpacing="2.5"
          >
            HEARST
          </text>
          <line x1="20" y1="39" x2="96" y2="39" stroke="#94a3b8" strokeWidth="1.2" />
        </svg>
      );
    }

    // Mellon - Emerald green seal with triangle monogram and serif MELLON
    if (norm.includes('mellon')) {
      const w = Math.round(h * 1.85);
      return (
        <svg viewBox="0 0 120 54" width={w} height={h}>
          <rect x="2" y="4" width="116" height="46" rx="6" fill="#0f766e" stroke="#2dd4bf" strokeWidth="1.5" />
          <polygon points="18,14 26,38 10,38" fill="#ffffff" opacity="0.9" />
          <polygon points="22,20 28,38 16,38" fill="#0f766e" />
          <text
            x="70"
            y="34"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="Georgia, 'Times New Roman', serif"
            fontSize="18"
            fontWeight="800"
            letterSpacing="1.2"
          >
            MELLON
          </text>
        </svg>
      );
    }

    // F.W. Woolworth - Iconic red diamond with gold border
    if (norm.includes('woolworth')) {
      const w = Math.round(h * 1.85);
      return (
        <svg viewBox="0 0 120 54" width={w} height={h}>
          <polygon points="60,3 116,27 60,51 4,27" fill="#b91c1c" stroke="#f59e0b" strokeWidth="2.5" />
          <text
            x="60"
            y="33"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="Impact, Arial Black, sans-serif"
            fontSize="15"
            fontWeight="900"
            letterSpacing="0.8"
          >
            WOOLWORTH
          </text>
        </svg>
      );
    }

    // Hunt Oil - Green emblem with Texas gold star
    if (norm.includes('hunt')) {
      const w = Math.round(h * 1.7);
      return (
        <svg viewBox="0 0 110 54" width={w} height={h}>
          <rect x="2" y="4" width="106" height="46" rx="6" fill="#15803d" stroke="#f59e0b" strokeWidth="1.8" />
          <polygon points="20,15 22,23 29,23 23,27 25,35 20,30 15,35 17,27 11,23 18,23" fill="#f59e0b" />
          <text
            x="64"
            y="34"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="Arial Black, Impact, sans-serif"
            fontSize="18"
            fontWeight="900"
            letterSpacing="1"
          >
            HUNT
          </text>
        </svg>
      );
    }

    // Hughes Aircraft - Aerospace globe & wings insignia
    if (norm.includes('hughes')) {
      const w = Math.round(h * 1.8);
      return (
        <svg viewBox="0 0 114 54" width={w} height={h}>
          <rect x="2" y="4" width="110" height="46" rx="6" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="1.5" />
          <circle cx="20" cy="27" r="11" fill="none" stroke="#60a5fa" strokeWidth="1.5" />
          <path d="M10 27 Q20 18 30 27" fill="none" stroke="#fbbf24" strokeWidth="1.5" />
          <path d="M10 27 Q20 36 30 27" fill="none" stroke="#fbbf24" strokeWidth="1.5" />
          <text
            x="68"
            y="34"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="Arial, Helvetica, sans-serif"
            fontSize="17"
            fontWeight="900"
            letterSpacing="1.2"
          >
            HUGHES
          </text>
        </svg>
      );
    }

    // Astor Real Estate - Deep purple crest with gold lettering
    if (norm.includes('astor')) {
      const w = Math.round(h * 1.7);
      return (
        <svg viewBox="0 0 110 54" width={w} height={h}>
          <rect x="2" y="4" width="106" height="46" rx="6" fill="#581c87" stroke="#eab308" strokeWidth="1.8" />
          <text
            x="55"
            y="34"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="Georgia, serif"
            fontSize="20"
            fontWeight="900"
            letterSpacing="2"
          >
            ASTOR
          </text>
        </svg>
      );
    }

    // National Bulk Carriers - Ludwig's NBC red-star maritime house flag
    if (norm.includes('national bulk') || norm.includes('bulk carriers') || norm.includes('nbc')) {
      const w = Math.round(h * 1.7);
      return (
        <svg viewBox="0 0 110 54" width={w} height={h}>
          <rect x="2" y="4" width="106" height="46" rx="6" fill="#0f172a" stroke="#dc2626" strokeWidth="2" />
          <polygon points="22,17 24,23 30,23 25,27 27,33 22,29 17,33 19,27 14,23 20,23" fill="#dc2626" />
          <text
            x="64"
            y="34"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="Impact, Arial Black, sans-serif"
            fontSize="20"
            fontWeight="900"
            letterSpacing="1.5"
          >
            NBC
          </text>
        </svg>
      );
    }

    // Mars, Incorporated - Famous black oval badge with red Mars script & yellow outline
    if (norm.includes('mars')) {
      const w = Math.round(h * 1.6);
      return (
        <svg viewBox="0 0 100 54" width={w} height={h}>
          <rect x="2" y="5" width="96" height="44" rx="8" fill="#000000" stroke="#facc15" strokeWidth="1.5" />
          <text
            x="50"
            y="35"
            textAnchor="middle"
            fill="#e11d48"
            stroke="#facc15"
            strokeWidth="1.2"
            fontFamily="cursive, Impact, sans-serif"
            fontSize="27"
            fontStyle="italic"
            fontWeight="900"
          >
            Mars
          </text>
        </svg>
      );
    }

    // Olympic Maritime - Aristotle Onassis's Aegean blue house flag with gold anchor
    if (norm.includes('olympic')) {
      const w = Math.round(h * 1.85);
      return (
        <svg viewBox="0 0 116 54" width={w} height={h}>
          <rect x="2" y="4" width="112" height="46" rx="6" fill="#0d5eaf" stroke="#ffffff" strokeWidth="1.5" />
          <circle cx="19" cy="27" r="10" fill="none" stroke="#fbbf24" strokeWidth="2" />
          <path d="M19 19 L19 35 M14 27 L24 27" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />
          <text
            x="68"
            y="34"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="Arial, Helvetica, sans-serif"
            fontSize="16"
            fontWeight="900"
            letterSpacing="0.8"
          >
            OLYMPIC
          </text>
        </svg>
      );
    }

    // Thomson Reuters / Thomson - Iconic orange and white mark
    if (norm.includes('thomson')) {
      const w = Math.round(h * 1.85);
      return (
        <svg viewBox="0 0 120 54" width={w} height={h}>
          <rect x="2" y="4" width="116" height="46" rx="6" fill="#ea580c" />
          <text
            x="60"
            y="33"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="Arial Black, Impact, sans-serif"
            fontSize="17"
            fontWeight="900"
            letterSpacing="0.5"
          >
            THOMSON
          </text>
        </svg>
      );
    }

    // Tetra Pak - Official blue interlocking package triangles
    if (norm.includes('tetra')) {
      const w = Math.round(h * 1.85);
      return (
        <svg viewBox="0 0 120 54" width={w} height={h}>
          <rect x="2" y="4" width="116" height="46" rx="6" fill="#0058a3" stroke="#ffffff" strokeWidth="1.5" />
          <polygon points="12,38 22,14 32,38" fill="#ffffff" />
          <polygon points="20,38 30,14 40,38" fill="#0058a3" stroke="#ffffff" strokeWidth="1.5" />
          <text
            x="74"
            y="33"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="Arial, Helvetica, sans-serif"
            fontSize="14"
            fontWeight="900"
            letterSpacing="0.5"
          >
            TETRA PAK
          </text>
        </svg>
      );
    }

    // CK Hutchison - Li Ka-shing's red square badge with geometric monogram
    if (norm.includes('hutchison') || norm.includes('ck')) {
      const w = Math.round(h * 1.9);
      return (
        <svg viewBox="0 0 124 54" width={w} height={h}>
          <rect x="2" y="4" width="120" height="46" rx="6" fill="#dc2626" />
          <rect x="10" y="14" width="18" height="18" fill="none" stroke="#ffffff" strokeWidth="2.5" />
          <rect x="15" y="19" width="8" height="8" fill="#ffffff" />
          <text
            x="72"
            y="33"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="Arial, Helvetica, sans-serif"
            fontSize="13"
            fontWeight="900"
            letterSpacing="0.3"
          >
            CK HUTCHISON
          </text>
        </svg>
      );
    }

    // Seibu Group - Official emerald emblem
    if (norm.includes('seibu')) {
      const w = Math.round(h * 1.7);
      return (
        <svg viewBox="0 0 110 54" width={w} height={h}>
          <rect x="2" y="4" width="106" height="46" rx="6" fill="#059669" stroke="#ffffff" strokeWidth="1.5" />
          <circle cx="20" cy="27" r="11" fill="#ffffff" />
          <circle cx="20" cy="27" r="7" fill="#059669" />
          <text
            x="64"
            y="34"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="Arial Black, sans-serif"
            fontSize="18"
            fontWeight="900"
            letterSpacing="1"
          >
            SEIBU
          </text>
        </svg>
      );
    }

    // Mori Building - Tokyo skyscraper hexagon tower
    if (norm.includes('mori')) {
      const w = Math.round(h * 1.85);
      return (
        <svg viewBox="0 0 120 54" width={w} height={h}>
          <rect x="2" y="4" width="116" height="46" rx="6" fill="#2563eb" stroke="#ffffff" strokeWidth="1.5" />
          <polygon points="12,27 18,14 30,14 36,27 30,40 18,40" fill="none" stroke="#ffffff" strokeWidth="2" />
          <rect x="21" y="20" width="6" height="14" fill="#ffffff" />
          <text
            x="74"
            y="33"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="Arial, Helvetica, sans-serif"
            fontSize="15"
            fontWeight="900"
            letterSpacing="0.5"
          >
            MORI BLDG
          </text>
        </svg>
      );
    }

    return null;
  };

  const svgContent = renderSvgLogo();
  if (svgContent) {
    return (
      <div
        style={{
          height: `${size}px`,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          backgroundColor: 'transparent',
        }}
      >
        {svgContent}
      </div>
    );
  }

  // 3. Fallback to image files in public/logos/ for modern companies
  let matchedFile: string | null = null;
  for (const [key, file] of Object.entries(FILE_LOGOS)) {
    if (norm.includes(key)) {
      matchedFile = file;
      break;
    }
  }

  if (matchedFile) {
    return (
      <div
        style={{
          height: `${size}px`,
          maxWidth: `${Math.round(size * 2.2)}px`,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          backgroundColor: 'transparent',
        }}
      >
        <Img
          src={staticFile(`logos/${matchedFile}`)}
          alt={company}
          style={{
            height: `${size}px`,
            maxWidth: `${Math.round(size * 2.2)}px`,
            width: 'auto',
            objectFit: 'contain',
            display: 'block',
          }}
        />
      </div>
    );
  }

  // 4. Clean branded text tag fallback
  return (
    <div
      style={{
        height: `${size}px`,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <div
        style={{
          height: `${Math.round(size * 0.65)}px`,
          padding: '0 10px',
          backgroundColor: '#0f172a',
          borderRadius: '6px',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
        }}
      >
        <span
          style={{
            fontSize: `${Math.round(size * 0.28)}px`,
            fontWeight: 800,
            color: '#f8fafc',
            fontFamily: 'Inter, system-ui, sans-serif',
            letterSpacing: '0.5px',
          }}
        >
          {company.toUpperCase()}
        </span>
      </div>
    </div>
  );
};
