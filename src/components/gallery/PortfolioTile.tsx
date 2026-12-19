import React, { useState } from 'react';
import { Camera } from 'lucide-react';
import type { PortfolioItem } from '../../data/portfolio';
import { CloudSvg, SparkleSvg } from '../ui/DecorativeSvg';
import logoBadge from '../../assets/logo-badge.jpg';

const RATIO_CLASS: Record<PortfolioItem['ratio'], string> = {
  '3:4': 'aspect-[3/4]',
  '1:1': 'aspect-square',
  '4:3': 'aspect-[4/3]',
};

const RATIO_DIMS: Record<PortfolioItem['ratio'], { w: number; h: number }> = {
  '3:4': { w: 600, h: 800 },
  '1:1': { w: 800, h: 800 },
  '4:3': { w: 800, h: 600 },
};

const TINT_CLASS: Record<PortfolioItem['tint'], string> = {
  cream: 'bg-cream',
  'bg-soft': 'bg-bg-soft',
  'mint-tint': 'bg-mint-tint',
  'aqua-tint': 'bg-aqua-tint',
  cloud: 'bg-cloud',
};

interface PortfolioTileProps {
  item: PortfolioItem;
  onClick?: () => void;
  showCaption?: boolean;
  priority?: boolean;
  className?: string;
}

export const PortfolioTile: React.FC<PortfolioTileProps> = ({
  item,
  onClick,
  showCaption = true,
  priority = false,
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);
  const dims = RATIO_DIMS[item.ratio];
  const canRenderReal = item.hasRealImage && !imgError;

  const content = (
    <div
      className={`group relative w-full overflow-hidden rounded-md border border-border bg-white p-2 shadow-soft transition-shadow duration-base ease-studio hover:shadow-card ${className}`}
    >
      <div
        className={`relative w-full overflow-hidden rounded-sm ${RATIO_CLASS[item.ratio]} ${TINT_CLASS[item.tint]}`}
      >
        {canRenderReal ? (
          <img
            src={`${item.src}-800.webp`}
            srcSet={`${item.src}-400.webp 400w, ${item.src}-800.webp 800w, ${item.src}-1600.webp 1600w`}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            alt={item.alt}
            width={dims.w}
            height={dims.h}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            onError={() => setImgError(true)}
            style={{ objectPosition: item.focus }}
            className="w-full h-full object-cover transition-transform duration-slow ease-studio lg:group-hover:scale-[1.04]"
          />
        ) : (
          <div
            role="img"
            aria-label={`${item.caption} — placeholder awaiting original studio photo`}
            className="w-full h-full flex flex-col items-center justify-center p-5 text-center relative"
          >
            {imgError ? (
              <img
                src={logoBadge}
                alt="Dreamland Kids Studio placeholder"
                width={64}
                height={64}
                className="w-16 h-16 rounded-full object-cover opacity-80 mb-3 border border-border"
              />
            ) : (
              <>
                <SparkleSvg className="w-4 h-4 absolute top-4 right-5 opacity-75" />
                <CloudSvg className="w-16 h-9 mb-3 opacity-90" />
              </>
            )}
            <span className="font-display font-bold text-lg text-cocoa leading-snug">
              {item.caption}
            </span>
            <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-widest text-cocoa-soft">
              <Camera className="w-3.5 h-3.5" aria-hidden="true" />
              Studio photo coming soon
            </span>
          </div>
        )}
      </div>

      {showCaption && (
        <div className="pt-2.5 pb-1 px-1 flex items-center justify-between gap-2">
          <span className="text-caption font-medium text-cocoa truncate">{item.caption}</span>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-cocoa-soft shrink-0">
            {item.type.replace('-', ' ')}
          </span>
        </div>
      )}
    </div>
  );

  if (!onClick) return content;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`View ${item.caption} details`}
      className="block w-full text-left rounded-md cursor-pointer focus-visible:outline-offset-4"
    >
      {content}
    </button>
  );
};
