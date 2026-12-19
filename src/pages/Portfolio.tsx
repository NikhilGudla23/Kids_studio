import React, { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Instagram } from 'lucide-react';
import { PageMeta } from '../components/layout/PageMeta';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { PortfolioTile } from '../components/gallery/PortfolioTile';
import { Lightbox } from '../components/gallery/Lightbox';
import {
  AUDIENCE_FILTERS,
  getConsentedPortfolio,
  SHOOT_TYPE_FILTERS,
  THEME_TAGS,
  type AudienceId,
  type ShootTypeId,
} from '../data/portfolio';
import { STUDIO } from '../data/studio';
import { useLightbox } from '../hooks/useLightbox';
import { track } from '../lib/track';

export const Portfolio: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeType = (searchParams.get('type') as ShootTypeId) || 'all';
  const activeTheme = searchParams.get('theme') || 'all';
  const activeAudience = (searchParams.get('for') as AudienceId) || 'all';

  const allItems = useMemo(() => getConsentedPortfolio(), []);

  const filteredItems = useMemo(() => {
    return allItems.filter((item) => {
      const matchType = activeType === 'all' || item.type === activeType;
      const matchTheme = activeTheme === 'all' || item.themes.includes(activeTheme);
      const matchAudience = activeAudience === 'all' || item.audience === activeAudience;
      return matchType && matchTheme && matchAudience;
    });
  }, [allItems, activeType, activeTheme, activeAudience]);

  const lightbox = useLightbox(filteredItems.length);

  const updateFilter = (key: 'type' | 'theme' | 'for', value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value === 'all') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
    track('filter_use', { filter: key, value });
  };

  const resetFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const hasFilters = activeType !== 'all' || activeTheme !== 'all' || activeAudience !== 'all';

  return (
    <>
      <PageMeta
        title={`Our Work & Themes | ${STUDIO.displayName}, Kukatpally KPHB`}
        description="Browse pre-birthday, cake smash, newborn, traditional South Indian, character, family, and outdoor kids photography themes at Dreamland Kids Studio, KPHB."
        canonicalPath="/portfolio"
      />

      <section className="section-pad pb-12">
        <div className="container-studio">
          <SectionHeading
            as="h1"
            eyebrow="Our portfolio"
            title="Browse by shoot type or theme"
            note="cream frames let the colours in the photos shine"
            description="Every theme listed here comes from our studio catalogue. Original high-resolution, consent-cleared photos will replace these placeholders as soon as they are exported."
            className="mb-10"
          />

          {/* Primary row: Shoot type filters */}
          <div className="flex flex-col gap-4 mb-10">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-wider text-cocoa-soft mb-2.5">
                Shoot type
              </p>
              <div
                role="group"
                aria-label="Filter by shoot type"
                className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
              >
                {SHOOT_TYPE_FILTERS.map((filter) => {
                  const pressed = activeType === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      aria-pressed={pressed}
                      onClick={() => updateFilter('type', filter.id)}
                      className={`shrink-0 min-h-[44px] px-4 rounded-pill border text-caption font-semibold transition-colors ${
                        pressed
                          ? 'bg-cocoa text-cream border-cocoa'
                          : 'bg-white text-cocoa border-border hover:border-cocoa-soft'
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Secondary row: Browse by theme (Section 17.3) */}
            <div>
              <p className="text-[12px] font-bold uppercase tracking-wider text-cocoa-soft mb-2.5">
                Browse by theme
              </p>
              <div
                role="group"
                aria-label="Filter by theme"
                className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
              >
                <button
                  type="button"
                  aria-pressed={activeTheme === 'all'}
                  onClick={() => updateFilter('theme', 'all')}
                  className={`shrink-0 min-h-[40px] px-3.5 rounded-pill border text-caption font-medium transition-colors ${
                    activeTheme === 'all'
                      ? 'bg-mint-tint text-cocoa border-cocoa font-semibold'
                      : 'bg-bg-soft text-cocoa-soft border-border hover:text-cocoa'
                  }`}
                >
                  All themes
                </button>
                {THEME_TAGS.map((tag) => {
                  const pressed = activeTheme === tag.id;
                  return (
                    <button
                      key={tag.id}
                      type="button"
                      aria-pressed={pressed}
                      onClick={() => updateFilter('theme', tag.id)}
                      className={`shrink-0 min-h-[40px] px-3.5 rounded-pill border text-caption font-medium transition-colors ${
                        pressed
                          ? 'bg-mint-tint text-cocoa border-cocoa font-semibold'
                          : 'bg-bg-soft text-cocoa-soft border-border hover:text-cocoa'
                      }`}
                    >
                      {tag.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Compact audience row */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <div
                role="group"
                aria-label="Filter by who is photographed"
                className="flex items-center gap-2 overflow-x-auto no-scrollbar"
              >
                {AUDIENCE_FILTERS.map((aud) => {
                  const pressed = activeAudience === aud.id;
                  return (
                    <button
                      key={aud.id}
                      type="button"
                      aria-pressed={pressed}
                      onClick={() => updateFilter('for', aud.id)}
                      className={`shrink-0 min-h-[38px] px-3 rounded-pill border text-[13px] font-medium transition-colors ${
                        pressed
                          ? 'bg-aqua-tint text-cocoa border-cocoa'
                          : 'bg-transparent text-cocoa-soft border-border hover:text-cocoa'
                      }`}
                    >
                      {aud.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-3">
                <span className="text-caption text-cocoa-soft">
                  Showing <strong className="text-cocoa">{filteredItems.length}</strong>{' '}
                  {filteredItems.length === 1 ? 'theme' : 'themes'}
                </span>
                {hasFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="text-caption font-semibold text-coral-deep underline underline-offset-4"
                  >
                    Reset filters
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Masonry-style grid */}
          {filteredItems.length === 0 ? (
            <EmptyState
              title="No photos match these filters yet"
              description="We are still adding photos for themes like Candyland, Christmas, and Cricket. Reset the filters to explore all sets, or ask us on WhatsApp."
              actionLabel="Show all themes"
              onAction={resetFilters}
            />
          ) : (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
              {filteredItems.map((item, idx) => (
                <div key={item.id} className="break-inside-avoid">
                  <PortfolioTile
                    item={item}
                    onClick={() => {
                      lightbox.open(idx);
                      track('lightbox_open', { item: item.id });
                    }}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Consent & photo notice */}
          <p className="mt-10 text-caption text-cocoa-soft max-w-2xl">
            Privacy note: We only display photographs that parents have given permission to share
            publicly, with children’s names removed from props and collages.
          </p>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-16 bg-bg-soft border-t border-border">
        <div className="container-studio flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display font-bold text-3xl text-cocoa">
              See a theme your little one would love?
            </h2>
            <p className="text-body text-cocoa-soft mt-2">
              Book your preferred slot on WhatsApp, or view more recent sets on Instagram.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button to="/book">Book Your Session</Button>
            <Button
              variant="secondary"
              href={STUDIO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
              See more on Instagram
            </Button>
          </div>
        </div>
      </section>

      <Lightbox
        items={filteredItems}
        activeIndex={lightbox.activeIndex}
        onClose={lightbox.close}
        onPrev={lightbox.prev}
        onNext={lightbox.next}
      />
    </>
  );
};
