import React, { useState } from 'react';
import { Clock, ExternalLink, Instagram, MapPin, Phone } from 'lucide-react';
import { PageMeta } from '../components/layout/PageMeta';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { WhatsAppButton } from '../components/layout/WhatsAppButton';
import { STUDIO } from '../data/studio';
import { track } from '../lib/track';

export const Contact: React.FC = () => {
  const [mapFailed, setMapFailed] = useState(false);

  return (
    <>
      <PageMeta
        title={`Contact & Directions | ${STUDIO.displayName}, Kukatpally KPHB`}
        description="Call, WhatsApp, or visit Dreamland Kids Studio on Arjun Theatre Road, Jal Vayu Vihar, Kukatpally KPHB, Hyderabad. Open every day 10 AM to 10 PM."
        canonicalPath="/contact"
      />

      <section className="section-pad">
        <div className="container-studio">
          <SectionHeading
            as="h1"
            eyebrow="Contact & directions"
            title="Visit us on Arjun Theatre Road, KPHB"
            description="Reach out on WhatsApp for the fastest reply about themes and available slots, or drop by with an appointment."
            className="mb-12"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Contact details */}
            <div className="lg:col-span-5 flex flex-col gap-6 rounded-lg border border-border bg-white p-7 sm:p-8 shadow-soft">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-coral-deep shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <h2 className="font-display font-bold text-xl text-cocoa mb-1">Studio address</h2>
                  <p className="text-body text-cocoa-soft leading-relaxed">
                    <strong className="text-cocoa font-semibold">{STUDIO.address.line1}</strong>,{' '}
                    {STUDIO.address.line2}, {STUDIO.address.area}, {STUDIO.address.city},{' '}
                    {STUDIO.address.state} {STUDIO.address.pin}
                  </p>
                  <p className="text-caption text-cocoa-soft mt-2">
                    Free on-site parking and free street parking available.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-5 border-t border-border">
                <Clock className="w-5 h-5 text-coral-deep shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <h2 className="font-display font-bold text-xl text-cocoa mb-1">Opening hours</h2>
                  <p className="text-body text-cocoa-soft">{STUDIO.hours.summary}</p>
                  <p className="text-caption text-cocoa-soft mt-1">Sessions are by appointment.</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-5 border-t border-border">
                <Phone className="w-5 h-5 text-coral-deep shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <h2 className="font-display font-bold text-xl text-cocoa mb-1">
                    Phone & WhatsApp
                  </h2>
                  <a
                    href={STUDIO.phoneHref}
                    onClick={() => track('call_tap', { location: 'contact_page' })}
                    className="text-body font-semibold text-coral-deep underline underline-offset-4"
                  >
                    {STUDIO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-5 border-t border-border">
                <Instagram className="w-5 h-5 text-coral-deep shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <h2 className="font-display font-bold text-xl text-cocoa mb-1">Instagram</h2>
                  <a
                    href={STUDIO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-body font-semibold text-coral-deep underline underline-offset-4"
                  >
                    {STUDIO.instagramHandle}
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-4">
                <Button to="/book" className="flex-1">
                  Book Your Session
                </Button>
                <WhatsAppButton topic="directions and slots" label="WhatsApp" variant="outline" />
              </div>
            </div>

            {/* Map embed with graceful fallback */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="overflow-hidden rounded-lg border border-border bg-bg-soft shadow-soft min-h-[360px] flex items-center justify-center">
                {!mapFailed ? (
                  <iframe
                    title={`Google Maps location for ${STUDIO.displayName}, ${STUDIO.branchCity}`}
                    src={STUDIO.maps.embedUrl}
                    width="100%"
                    height="420"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    onError={() => setMapFailed(true)}
                    className="w-full h-[380px] sm:h-[440px] border-0"
                  />
                ) : (
                  <div className="p-8 text-center flex flex-col items-center gap-3">
                    <MapPin className="w-8 h-8 text-coral-deep" aria-hidden="true" />
                    <p className="font-display font-bold text-xl text-cocoa">
                      {STUDIO.address.line1}, {STUDIO.address.area}
                    </p>
                    <p className="text-caption text-cocoa-soft max-w-sm">
                      The interactive map could not load. Open Google Maps directly for turn-by-turn
                      directions.
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 px-1">
                <p className="text-caption text-cocoa-soft">
                  Look for {STUDIO.displayName} on {STUDIO.address.line1} (not other studios with
                  similar names).
                </p>
                <Button
                  variant="secondary"
                  href={STUDIO.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get directions
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
