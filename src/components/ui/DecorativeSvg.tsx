import React from 'react';

interface MotifProps {
  className?: string;
}

/**
 * Hand-drawn logo-world SVG motifs matching Dreamland Kids Studio's badge:
 * Rainbow arch order: coral -> gold -> mint -> aqua.
 * Crescent moon in deep gold, cream clouds, four-point gold sparkles.
 */
export const RainbowArchSvg: React.FC<MotifProps> = ({ className = 'w-40 h-auto' }) => (
  <svg
    viewBox="0 0 220 118"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M16 108 A94 94 0 0 1 204 108"
      stroke="var(--coral)"
      strokeWidth="12"
      strokeLinecap="round"
    />
    <path
      d="M32 108 A78 78 0 0 1 188 108"
      stroke="var(--gold)"
      strokeWidth="11"
      strokeLinecap="round"
    />
    <path
      d="M48 108 A62 62 0 0 1 172 108"
      stroke="var(--mint)"
      strokeWidth="11"
      strokeLinecap="round"
    />
    <path
      d="M64 108 A46 46 0 0 1 156 108"
      stroke="var(--aqua)"
      strokeWidth="10"
      strokeLinecap="round"
    />
  </svg>
);

export const RainbowDividerSvg: React.FC<MotifProps> = ({ className = 'w-44 h-6' }) => (
  <svg
    viewBox="0 0 180 28"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path d="M10 24 Q90 -6 170 24" stroke="var(--coral)" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M26 24 Q90 2 154 24" stroke="var(--gold)" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M44 24 Q90 10 136 24" stroke="var(--mint)" strokeWidth="2" strokeLinecap="round" />
    <path d="M62 24 Q90 16 118 24" stroke="var(--aqua)" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const CrescentMoonSvg: React.FC<MotifProps> = ({ className = 'w-10 h-10' }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M21 6 C9 12, 7 29, 19 38 C29 45, 42 40, 44 29 C37 34, 26 33, 21 26 C17 20, 17 12, 21 6 Z"
      fill="var(--gold-deep)"
      stroke="var(--cocoa)"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
  </svg>
);

export const SparkleSvg: React.FC<MotifProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M14 2 C15 9, 19 13, 26 14 C19 15, 15 19, 14 26 C13 19, 9 15, 2 14 C9 13, 13 9, 14 2 Z"
      fill="var(--gold-deep)"
    />
  </svg>
);

export const CloudSvg: React.FC<MotifProps> = ({ className = 'w-20 h-11' }) => (
  <svg
    viewBox="0 0 96 52"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M18 44 H78 C86 44 90 38 89 31 C88 25 82 21 76 22 C73 12 63 7 54 11 C46 5 33 8 29 19 C20 18 12 24 12 33 C12 39 14 44 18 44 Z"
      fill="var(--cloud)"
      stroke="var(--border)"
      strokeWidth="1.5"
    />
  </svg>
);

/**
 * Compact navbar emblem combining the logo's rainbow arch + golden moon + sparkle.
 * Keeps the header lockup crisp at small sizes (Section 17.1).
 */
export const BrandEmblemSvg: React.FC<MotifProps> = ({ className = 'w-10 h-10' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <circle cx="32" cy="32" r="30.5" fill="var(--cream)" stroke="var(--border)" strokeWidth="1.5" />
    <path d="M12 37 A20 20 0 0 1 52 37" stroke="var(--coral)" strokeWidth="4" strokeLinecap="round" />
    <path d="M17 37 A15 15 0 0 1 47 37" stroke="var(--gold)" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M22 37 A10 10 0 0 1 42 37" stroke="var(--mint)" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M27 37 A5 5 0 0 1 37 37" stroke="var(--aqua)" strokeWidth="3" strokeLinecap="round" />
    <path
      d="M26 24 C17 29, 17 44, 28 50 C37 54, 47 49, 49 41 C43 45, 34 45, 29 39 C25 34, 25 28, 26 24 Z"
      fill="var(--gold-deep)"
      stroke="var(--cocoa)"
      strokeWidth="1.15"
      strokeLinejoin="round"
    />
    <path
      d="M47 18 L48.3 21.7 L52 23 L48.3 24.3 L47 28 L45.7 24.3 L42 23 L45.7 21.7 Z"
      fill="var(--gold)"
    />
  </svg>
);

export const GoogleBadgeSvg: React.FC<MotifProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
    />
  </svg>
);
