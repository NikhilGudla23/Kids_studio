import React from 'react';
import { Check } from 'lucide-react';
import type { StudioPackage } from '../../data/packages';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { track } from '../../lib/track';

interface PricingCardProps {
  pkg: StudioPackage;
  featured?: boolean;
}

export const PricingCard: React.FC<PricingCardProps> = ({ pkg, featured = false }) => {
  const tint = pkg.accent === 'mint' ? 'bg-mint-tint border-mint' : 'bg-aqua-tint border-aqua';

  return (
    <article
      className={`flex flex-col justify-between rounded-lg border p-7 sm:p-8 shadow-soft transition-shadow duration-base ease-studio hover:shadow-card ${tint}`}
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <Badge tone={pkg.accent === 'mint' ? 'neutral' : 'aqua'}>
            {pkg.id === 'indoor' ? 'Indoor A/C studio' : 'Hyderabad outdoors'}
          </Badge>
          {featured && (
            <span className="font-hand text-xl text-coral-deep">Most chosen</span>
          )}
        </div>

        <h3 className="font-display font-bold text-2xl sm:text-3xl text-cocoa">{pkg.name}</h3>
        <p className="mt-2 font-display font-bold text-4xl text-cocoa">{pkg.priceDisplay}</p>
        <p className="mt-3 text-caption text-cocoa-soft leading-relaxed">{pkg.bestFor}</p>

        <ul className="mt-6 flex flex-col gap-3">
          {pkg.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-caption text-cocoa">
              <Check className="w-4 h-4 shrink-0 text-coral-deep mt-0.5" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8">
        <Button
          to={`/book?package=${pkg.id}`}
          variant={featured ? 'primary' : 'secondary'}
          className="w-full"
          onClick={() => track('package_select', { package: pkg.id })}
        >
          {pkg.ctaLabel}
        </Button>
      </div>
    </article>
  );
};
