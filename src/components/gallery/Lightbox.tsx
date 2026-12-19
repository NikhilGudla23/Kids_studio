import React, { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { PortfolioItem } from '../../data/portfolio';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { CloudSvg } from '../ui/DecorativeSvg';

interface LightboxProps {
  items: PortfolioItem[];
  activeIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  items,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  const item = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    // Preload adjacent images when real files exist
    const nextItem = items[(activeIndex + 1) % items.length];
    const prevItem = items[(activeIndex - 1 + items.length) % items.length];
    [nextItem, prevItem].forEach((adj) => {
      if (adj?.hasRealImage) {
        const img = new Image();
        img.src = `${adj.src}-1600.webp`;
      }
    });

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [activeIndex, items]);

  if (activeIndex === null || !item) return null;

  const bookingType =
    item.type === 'themed' ? 'kids-portrait' : item.type === 'outdoor' ? 'outdoor' : item.type;
  const bookingPkg = item.type === 'outdoor' ? 'outdoor' : 'indoor';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.caption} gallery view`}
      className="fixed inset-0 z-50 bg-cocoa/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const delta = e.changedTouches[0].clientX - touchStartX.current;
          if (delta > 50) onPrev();
          if (delta < -50) onNext();
          touchStartX.current = null;
        }}
        className="relative w-full max-w-4xl bg-cream rounded-lg shadow-float overflow-hidden border border-border grid grid-cols-1 md:grid-cols-12 max-h-[90vh]"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute top-3 right-3 z-10 inline-flex items-center justify-center w-11 h-11 rounded-pill bg-cream/95 border border-border text-cocoa hover:bg-bg-soft"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Image side */}
        <div className="md:col-span-8 relative bg-bg-soft flex items-center justify-center min-h-[280px] sm:min-h-[380px] md:min-h-[480px]">
          {item.hasRealImage ? (
            <img
              src={`${item.src}-1600.webp`}
              srcSet={`${item.src}-800.webp 800w, ${item.src}-1600.webp 1600w`}
              sizes="(max-width: 768px) 100vw, 66vw"
              alt={item.alt}
              width={1200}
              height={1200}
              style={{ objectPosition: item.focus }}
              className="w-full h-full max-h-[65vh] md:max-h-[80vh] object-contain"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-center p-8">
              <CloudSvg className="w-24 h-14 mb-4" />
              <p className="font-display font-bold text-2xl text-cocoa">{item.caption}</p>
              <p className="text-caption text-cocoa-soft mt-2 max-w-xs">
                Placeholder preview. Replace with the original consent-cleared WebP export in{' '}
                <code className="text-xs bg-white px-1.5 py-0.5 rounded border border-border">
                  {item.src}-1600.webp
                </code>
              </p>
            </div>
          )}

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-pill bg-cream/95 border border-border text-cocoa shadow-soft hover:bg-white"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-pill bg-cream/95 border border-border text-cocoa shadow-soft hover:bg-white"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {/* Details side */}
        <div className="md:col-span-4 p-6 flex flex-col justify-between gap-6 overflow-y-auto">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-2">
              <Badge tone="mint">{item.type.replace('-', ' ')}</Badge>
              <span className="text-caption text-cocoa-soft self-center">
                {activeIndex + 1} / {items.length}
              </span>
            </div>
            <h2 className="font-display font-bold text-2xl text-cocoa">{item.caption}</h2>
            <p className="text-caption text-cocoa-soft leading-relaxed">{item.alt}</p>
          </div>

          <div className="flex flex-col gap-2.5 pt-4 border-t border-border">
            <Button to={`/book?package=${bookingPkg}&type=${bookingType}`} className="w-full">
              Book this theme
            </Button>
            <Button variant="secondary" onClick={onClose} className="w-full">
              Back to gallery
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
