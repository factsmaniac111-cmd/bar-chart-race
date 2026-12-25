import React from 'react';

interface CompanyBadgeProps {
  company: string;
  size?: number;
}

interface CompanyStyle {
  bg: string;
  color: string;
  border?: string;
  short: string;
}

const COMPANY_MAP: Record<string, CompanyStyle> = {
  Tesla: { bg: '#e82127', color: '#ffffff', border: '#ff4d4f', short: 'TESLA' },
  'Tesla / SpaceX': { bg: '#e82127', color: '#ffffff', border: '#ff4d4f', short: 'TESLA' },
  Amazon: { bg: '#ff9900', color: '#111827', border: '#fbbf24', short: 'AMAZON' },
  LVMH: { bg: '#854d0e', color: '#fef08a', border: '#ca8a04', short: 'LVMH' },
  Microsoft: { bg: '#0284c7', color: '#ffffff', border: '#38bdf8', short: 'MICROSOFT' },
  'Berkshire Hathaway': { bg: '#1e3a8a', color: '#ffffff', border: '#3b82f6', short: 'BERKSHIRE' },
  Berkshire: { bg: '#1e3a8a', color: '#ffffff', border: '#3b82f6', short: 'BERKSHIRE' },
  Oracle: { bg: '#dc2626', color: '#ffffff', border: '#ef4444', short: 'ORACLE' },
  Meta: { bg: '#0284c7', color: '#ffffff', border: '#38bdf8', short: 'META' },
  Facebook: { bg: '#1877f2', color: '#ffffff', border: '#3b82f6', short: 'META' },
  Nvidia: { bg: '#65a30d', color: '#ffffff', border: '#84cc16', short: 'NVIDIA' },
  Google: { bg: '#1e40af', color: '#ffffff', border: '#60a5fa', short: 'GOOGLE' },
  Alphabet: { bg: '#1e40af', color: '#ffffff', border: '#60a5fa', short: 'GOOGLE' },
  'América Móvil': { bg: '#0369a1', color: '#ffffff', border: '#38bdf8', short: 'TELMEX' },
  Telmex: { bg: '#0369a1', color: '#ffffff', border: '#38bdf8', short: 'TELMEX' },
  'Inditex / Zara': { bg: '#18181b', color: '#ffffff', border: '#52525b', short: 'ZARA' },
  Zara: { bg: '#18181b', color: '#ffffff', border: '#52525b', short: 'ZARA' },
  Reliance: { bg: '#1d4ed8', color: '#ffffff', border: '#60a5fa', short: 'RELIANCE' },
  'Reliance Industries': { bg: '#1d4ed8', color: '#ffffff', border: '#60a5fa', short: 'RELIANCE' },
  Adani: { bg: '#0f766e', color: '#ccfbf1', border: '#14b8a6', short: 'ADANI' },
  'Adani Group': { bg: '#0f766e', color: '#ccfbf1', border: '#14b8a6', short: 'ADANI' },
  Bloomberg: { bg: '#b45309', color: '#ffffff', border: '#f59e0b', short: 'BLOOMBERG' },
  Dell: { bg: '#0369a1', color: '#ffffff', border: '#38bdf8', short: 'DELL' },
  'Dell Technologies': { bg: '#0369a1', color: '#ffffff', border: '#38bdf8', short: 'DELL' },
  Walmart: { bg: '#0284c7', color: '#fef08a', border: '#eab308', short: 'WALMART' },
  Koch: { bg: '#334155', color: '#ffffff', border: '#64748b', short: 'KOCH' },
  'Koch Industries': { bg: '#334155', color: '#ffffff', border: '#64748b', short: 'KOCH' },
  'Las Vegas Sands': { bg: '#b45309', color: '#fef3c7', border: '#d97706', short: 'SANDS' },
  IKEA: { bg: '#1d4ed8', color: '#facc15', border: '#3b82f6', short: 'IKEA' },
  Aldi: { bg: '#1e3a8a', color: '#67e8f9', border: '#0284c7', short: 'ALDI' },
  'Kingdom Holding': { bg: '#15803d', color: '#ffffff', border: '#22c55e', short: 'KINGDOM' },
  ArcelorMittal: { bg: '#c2410c', color: '#ffffff', border: '#f97316', short: 'MITTAL' },
  Alibaba: { bg: '#ea580c', color: '#ffffff', border: '#fb923c', short: 'ALIBABA' },
  SoftBank: { bg: '#475569', color: '#ffffff', border: '#94a3b8', short: 'SOFTBANK' },
  EBX: { bg: '#047857', color: '#ffffff', border: '#10b981', short: 'EBX' },
};

export const CompanyBadge: React.FC<CompanyBadgeProps> = ({ company, size = 32 }) => {
  const matched =
    COMPANY_MAP[company] ||
    Object.entries(COMPANY_MAP).find(([k]) => company.toLowerCase().includes(k.toLowerCase()))?.[1] || {
      bg: '#334155',
      color: '#ffffff',
      border: '#64748b',
      short: company.length > 9 ? company.slice(0, 8).toUpperCase() : company.toUpperCase(),
    };

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2px 9px',
        height: `${size}px`,
        backgroundColor: matched.bg,
        color: matched.color,
        border: `1.5px solid ${matched.border || matched.bg}`,
        borderRadius: '6px',
        fontSize: '20px',
        fontWeight: 800,
        fontFamily: 'Inter, system-ui, -apple-system, Arial, sans-serif',
        letterSpacing: '0.4px',
        textTransform: 'uppercase',
        boxShadow: '0 2px 4px rgba(0,0,0,0.15)',
        whiteSpace: 'nowrap',
      }}
    >
      {matched.short}
    </div>
  );
};
