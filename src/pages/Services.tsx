import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { PageMeta } from '../components/layout/PageMeta';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Reveal } from '../components/ui/Reveal';
import { PortfolioTile } from '../components/gallery/PortfolioTile';
import { SERVICES } from '../data/services';
import { getConsentedPortfolio } from '../data/portfolio';
import { PACKAGES } from '../data/packages';
import { STUDIO } from '../data/studio';

export const Services: React.FC = () => {
  const portfolio = getConsentedPortfolio();

  return (
    <>
      <PageMeta
        title={`Photography Services | ${STUDIO.displayName}, Kukatpally KPHB`}
        description="Explore Pre-Birthday, 1st Birthday, Cake Smash, Newborn, Kids Portraits, Family & Candid, and Outdoor kids photography in Kukatpally KPHB, Hyderabad."
        canonicalPath="/services"
      />

      <section className="pt-14 pb-10 lg:pt-20 lg:pb-12">
        <div className="container-studio">
          <SectionHeading
            as="h1"
            eyebrow="Our services"
            title="Photography built around every stage of childhood"
            description="From sleepy newborn portraits to messy first-birthday cake smashes and golden-hour outdoor shoots, pick the style that fits your child best."
          />
        </div>
      </section>

      {/* Sticky desktop in-page menu */}
      <nav
        aria-label="Jump to service"
        className="sticky top-[76px] z-30 bg-cream/95 backdrop-blur-sm border-y border-border"
      >
        <div className="container-studio">
          <ul className="flex items-center gap-2 overflow-x-auto no-scrollbar py-3">
            {SERVICES.map((service) => (
              <li key={service.id} className="shrink-0">
                <a
                  href={`#${service.anchor}`}
                  className="inline-flex items-center min-h-[40px] px-4 rounded-pill text-caption font-medium text-cocoa hover:bg-bg-soft hover:text-coral-deep transition-colors border border-transparent hover:border-border"
                >
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Six alternating photo / text sections */}
      <div className="divide-y divide-border">
        {SERVICES.map((service, index) => {
          const reverse = index % 2 === 1;
          const matchingItems = portfolio
            .filter(
              (item) =>
                item.themes.some((t) => service.themesToShow.includes(t)) ||
                item.type === service.portfolioFilterType
            )
            .slice(0, 2);

          const defaultPkg = service.recommendedPackages[0] ?? 'indoor';

          return (
            <section
              key={service.id}
              id={service.anchor}
              className={`section-pad scroll-mt-32 ${index % 2 === 1 ? 'bg-bg-soft' : 'bg-cream'}`}
            >
              <div className="container-studio">
                <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                  {/* Text */}
                  <div
                    className={`lg:col-span-6 flex flex-col items-start gap-4 ${
                      reverse ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <span className="text-eyebrow text-coral-deep">{service.eyebrow}</span>
                    <h2 className="text-h2 font-bold text-cocoa">{service.title}</h2>
                    <p className="text-body text-cocoa-soft leading-relaxed">
                      {service.description}
                    </p>

                    <ul className="mt-2 flex flex-col gap-2.5">
                      {service.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5 text-caption text-cocoa">
                          <Check
                            className="w-4 h-4 shrink-0 text-coral-deep mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center gap-2 pt-2">
                      {service.recommendedPackages.map((pkgId) => {
                        const pkg = PACKAGES.find((p) => p.id === pkgId);
                        if (!pkg) return null;
                        return (
                          <Badge key={pkgId} tone={pkgId === 'indoor' ? 'mint' : 'aqua'}>
                            Suits {pkg.name} ({pkg.priceDisplay})
                          </Badge>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-4">
                      <Button to={`/book?package=${defaultPkg}&type=${service.bookingType}`}>
                        Book {service.title.split('&')[0].trim()}
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Button>
                      <Button
                        variant="text"
                        to={`/portfolio?type=${service.portfolioFilterType}`}
                      >
                        See matching themes
                      </Button>
                    </div>
                  </div>

                  {/* Photos */}
                  <div
                    className={`lg:col-span-6 grid grid-cols-2 gap-4 items-center ${
                      reverse ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    {matchingItems.map((item, idx) => (
                      <Link
                        key={item.id}
                        to={`/portfolio?theme=${item.themes[0] ?? 'all'}`}
                        className={`block rounded-md focus-visible:outline-offset-4 ${
                          idx === 1 ? 'mt-6' : ''
                        }`}
                      >
                        <PortfolioTile item={item} />
                      </Link>
                    ))}
                  </div>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
};
