import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS, type FaqItem } from '../../data/faqs';

interface FaqListProps {
  items?: FaqItem[];
  showUnconfirmed?: boolean;
}

export const FaqList: React.FC<FaqListProps> = ({ items = FAQS, showUnconfirmed = true }) => {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const visible = showUnconfirmed ? items : items.filter((f) => f.confirmed);

  return (
    <div className="flex flex-col divide-y divide-border rounded-lg border border-border bg-white shadow-soft overflow-hidden">
      {visible.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-bg-soft transition-colors min-h-[56px]"
            >
              <span className="font-semibold text-body text-cocoa">{item.question}</span>
              <ChevronDown
                className={`w-5 h-5 shrink-0 text-coral-deep transition-transform duration-fast ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 pt-1 text-caption text-cocoa-soft leading-relaxed">
                {item.confirmed ? (
                  <p>{item.answer}</p>
                ) : (
                  <p className="inline-flex flex-wrap items-center gap-2 rounded-sm bg-bg-soft border border-border px-3 py-2 text-cocoa-soft">
                    <span className="font-semibold text-coral-deep">Pending studio confirmation:</span>
                    <span>Please ask us on WhatsApp while we confirm this detail.</span>
                  </p>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
