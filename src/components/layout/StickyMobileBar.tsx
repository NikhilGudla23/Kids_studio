import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Calendar, MessageCircle, Phone } from 'lucide-react';
import { STUDIO } from '../../data/studio';
import { buildQuickWhatsAppUrl } from '../../services/whatsapp';
import { track } from '../../lib/track';

/**
 * Sticky bottom conversion bar on mobile/tablet (< lg).
 * Automatically hides on /book so the booking stepper stays unobstructed.
 */
export const StickyMobileBar: React.FC = () => {
  const { pathname } = useLocation();
  if (pathname.startsWith('/book')) return null;

  return (
    <nav
      aria-label="Quick actions"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-cream/95 backdrop-blur-sm border-t border-border shadow-float"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="grid grid-cols-3 gap-2 px-3 py-2.5">
        <Link
          to="/book"
          onClick={() => track('book_click', { location: 'sticky_mobile_bar' })}
          className="inline-flex items-center justify-center gap-1.5 min-h-[46px] rounded-pill bg-coral text-cocoa font-semibold text-caption shadow-soft active:scale-[0.98]"
        >
          <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Book</span>
        </Link>
        <a
          href={buildQuickWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('whatsapp_click', { location: 'sticky_mobile_bar' })}
          className="inline-flex items-center justify-center gap-1.5 min-h-[46px] rounded-pill bg-cocoa text-cream font-semibold text-caption active:scale-[0.98]"
        >
          <MessageCircle className="w-4 h-4 shrink-0 text-mint" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <a
          href={STUDIO.phoneHref}
          onClick={() => track('call_tap', { location: 'sticky_mobile_bar' })}
          className="inline-flex items-center justify-center gap-1.5 min-h-[46px] rounded-pill border border-cocoa/30 text-cocoa font-semibold text-caption active:scale-[0.98]"
        >
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Call</span>
        </a>
      </div>
    </nav>
  );
};
