import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Instagram, MapPin, Phone } from 'lucide-react';
import { STUDIO } from '../../data/studio';
import logoBadge from '../../assets/logo-badge.jpg';
import { track } from '../../lib/track';

const QUICK_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/portfolio', label: 'Our Work' },
  { to: '/services', label: 'Services' },
  { to: '/packages', label: 'Packages & Pricing' },
  { to: '/about', label: 'About Our Studio' },
  { to: '/book', label: 'Book Your Session' },
  { to: '/contact', label: 'Contact & Directions' },
];

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-bg-soft border-t border-border pt-16 pb-28 lg:pb-12">
      <div className="container-studio">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-border">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3.5">
              <img
                src={logoBadge}
                alt={`${STUDIO.displayName} logo badge`}
                width={64}
                height={64}
                className="w-16 h-16 rounded-full object-cover border border-border shadow-soft shrink-0"
                loading="lazy"
              />
              <div>
                <p className="font-display font-bold text-xl text-cocoa leading-tight">
                  {STUDIO.displayName}
                </p>
                <p className="text-caption text-cocoa-soft">{STUDIO.branchCity}</p>
              </div>
            </div>
            <p className="text-caption text-cocoa-soft leading-relaxed">
              Warm, patient indoor A/C kids and baby photography in Hyderabad — turning first
              giggles and messy cake moments into prints your family keeps forever.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h2 className="font-display font-bold text-lg text-cocoa mb-4">Quick links</h2>
            <ul className="flex flex-col gap-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-caption text-cocoa-soft hover:text-coral-deep transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Address & Hours */}
          <div className="flex flex-col gap-3">
            <h2 className="font-display font-bold text-lg text-cocoa mb-1">Visit the studio</h2>
            <p className="text-caption text-cocoa-soft flex items-start gap-2.5 leading-relaxed">
              <MapPin className="w-4 h-4 shrink-0 text-coral-deep mt-0.5" aria-hidden="true" />
              <span>
                <strong className="text-cocoa font-semibold">{STUDIO.address.line1}</strong>,{' '}
                {STUDIO.address.line2}, {STUDIO.address.area}, {STUDIO.address.city},{' '}
                {STUDIO.address.state} {STUDIO.address.pin}
              </span>
            </p>
            <p className="text-caption text-cocoa-soft flex items-center gap-2.5">
              <Clock className="w-4 h-4 shrink-0 text-coral-deep" aria-hidden="true" />
              <span>{STUDIO.hours.summary}</span>
            </p>
            <a
              href={STUDIO.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-caption font-semibold text-coral-deep underline underline-offset-4 w-fit"
            >
              Get directions on Google Maps
            </a>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-3">
            <h2 className="font-display font-bold text-lg text-cocoa mb-1">Get in touch</h2>
            <a
              href={STUDIO.phoneHref}
              onClick={() => track('call_tap', { location: 'footer' })}
              className="text-caption font-semibold text-cocoa hover:text-coral-deep flex items-center gap-2.5"
            >
              <Phone className="w-4 h-4 shrink-0 text-coral-deep" aria-hidden="true" />
              <span>{STUDIO.phoneDisplay}</span>
            </a>
            <a
              href={STUDIO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-caption font-semibold text-cocoa hover:text-coral-deep flex items-center gap-2.5"
            >
              <Instagram className="w-4 h-4 shrink-0 text-coral-deep" aria-hidden="true" />
              <span>{STUDIO.instagramHandle}</span>
            </a>
            <p className="text-caption text-cocoa-soft mt-1">
              Booking enquiries are sent via WhatsApp. Nothing is confirmed until our studio
              replies with availability.
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-caption text-cocoa-soft">
          <p>
            © {year} {STUDIO.displayName}, {STUDIO.branchCity}.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/packages#pricing-note" className="hover:text-coral-deep underline underline-offset-4">
              Pricing disclaimer
            </Link>
            <span>{STUDIO.address.area}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
