import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildQuickWhatsAppUrl } from '../../services/whatsapp';
import { track } from '../../lib/track';

interface WhatsAppButtonProps {
  topic?: string;
  label?: string;
  className?: string;
  variant?: 'floating' | 'inline' | 'outline';
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  topic,
  label = 'WhatsApp us',
  className = '',
  variant = 'inline',
}) => {
  const href = buildQuickWhatsAppUrl(topic);

  if (variant === 'floating') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message Dreamland Kids Studio on WhatsApp"
        onClick={() => track('whatsapp_click', { location: 'floating' })}
        className={`hidden lg:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2 rounded-pill bg-cocoa text-cream px-5 py-3.5 shadow-float font-semibold text-btn transition-transform duration-fast ease-studio hover:-translate-y-1 ${className}`}
      >
        <MessageCircle className="w-5 h-5 text-mint" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    );
  }

  const style =
    variant === 'outline'
      ? 'bg-transparent text-cocoa border border-cocoa/35 hover:bg-bg-soft hover:border-cocoa'
      : 'bg-cocoa text-cream hover:bg-cocoa/90';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('whatsapp_click', { location: topic ?? 'inline' })}
      className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-pill font-semibold text-btn shadow-soft transition-all duration-fast ease-studio hover:-translate-y-0.5 ${style} ${className}`}
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
};
