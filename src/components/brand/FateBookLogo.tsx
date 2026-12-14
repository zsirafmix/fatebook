import React from 'react';

/**
 * FateBook logó (docs/dizajnterv.md): nyitott könyv, lapjaiból életfa nő ki.
 * Ágak = életszakaszok, levelek = emlékek.
 * Változatok: arany prémium (alap), monokróm, önálló szimbólum / teljes felirat.
 */
interface FateBookLogoProps {
  size?: number;
  /** 'gold' arany prémium, 'mono' monokróm (currentColor), 'green' erdőzöld */
  variant?: 'gold' | 'mono' | 'green';
  /** Teljes felirat szlogennel */
  withWordmark?: boolean;
  slogan?: string;
  className?: string;
}

const COLORS = {
  gold: { stroke: '#C4A46C', leaf: '#C4A46C', text: '#C4A46C' },
  mono: { stroke: 'currentColor', leaf: 'currentColor', text: 'currentColor' },
  green: { stroke: '#243D35', leaf: '#A6B5A0', text: '#243D35' },
};

export const FateBookMark: React.FC<{ size?: number; variant?: 'gold' | 'mono' | 'green'; className?: string }> = ({
  size = 40,
  variant = 'gold',
  className,
}) => {
  const c = COLORS[variant];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      role="img"
      aria-label="FateBook logó: nyitott könyvből növő életfa"
      className={className}
    >
      {/* Nyitott könyv */}
      <path
        d="M50 82 C38 74 25 71 13 74 L13 44 C25 41 38 44 50 53 C62 44 75 41 87 44 L87 74 C75 71 62 74 50 82 Z"
        stroke={c.stroke}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M50 82 L50 53" stroke={c.stroke} strokeWidth="3.5" strokeLinecap="round" />
      {/* Lapvonalak */}
      <path d="M21 54 C30 52 39 54 45 58" stroke={c.stroke} strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
      <path d="M79 54 C70 52 61 54 55 58" stroke={c.stroke} strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
      {/* Életfa törzs és ágak */}
      <path
        d="M50 53 C50 44 47 37 39 32 M50 49 C50 40 53 33 61 28 M50 45 L50 26 M50 38 C46 33 42 30 36 29 M50 36 C54 31 58 28 64 27"
        stroke={c.stroke}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Levelek = emlékek */}
      <g fill={c.leaf}>
        <circle cx="50" cy="20" r="5" />
        <circle cx="36" cy="27" r="4.2" />
        <circle cx="64" cy="25" r="4.2" />
        <circle cx="30" cy="36" r="3.4" />
        <circle cx="70" cy="34" r="3.4" />
        <circle cx="42" cy="34" r="3" opacity="0.8" />
        <circle cx="58" cy="32" r="3" opacity="0.8" />
      </g>
    </svg>
  );
};

export const FateBookLogo: React.FC<FateBookLogoProps> = ({
  size = 44,
  variant = 'gold',
  withWordmark = false,
  slogan = 'Az életedből folyamatosan könyv lesz',
  className,
}) => {
  if (!withWordmark) {
    return <FateBookMark size={size} variant={variant} className={className} />;
  }
  const c = COLORS[variant];
  return (
    <div className={`flex flex-col items-center text-center ${className ?? ''}`}>
      <FateBookMark size={size} variant={variant} />
      <div
        className="font-logo font-semibold tracking-wide leading-none mt-2"
        style={{ color: c.text, fontSize: Math.max(28, size * 0.62) }}
      >
        FateBook
      </div>
      {slogan && (
        <div className="font-book italic mt-1.5" style={{ color: c.text, opacity: 0.85, fontSize: Math.max(13, size * 0.22) }}>
          {slogan}
        </div>
      )}
    </div>
  );
};

export default FateBookLogo;
