import React from 'react';

type BadgeTone = 'neutral' | 'mint' | 'aqua' | 'coral' | 'gold';

const TONES: Record<BadgeTone, string> = {
  neutral: 'bg-bg-soft text-cocoa border-border',
  mint: 'bg-mint-tint text-cocoa border-mint',
  aqua: 'bg-aqua-tint text-cocoa border-aqua',
  coral: 'bg-coral/25 text-cocoa border-coral/60',
  gold: 'bg-cloud text-cocoa border-gold',
};

interface BadgeProps {
  tone?: BadgeTone;
  className?: string;
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({ tone = 'neutral', className = '', children }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-pill border px-3 py-1 text-caption font-medium ${TONES[tone]} ${className}`}
  >
    {children}
  </span>
);
