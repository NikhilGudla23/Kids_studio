import React from 'react';
import { PageMeta } from '../components/layout/PageMeta';
import { SectionHeading } from '../components/ui/SectionHeading';
import { PricingCard } from '../components/sections/PricingCard';
import { ComparisonTable } from '../components/sections/ComparisonTable';
import { FaqList } from '../components/sections/FaqList';
import { Button } from '../components/ui/Button';
import { WhatsAppButton } from '../components/layout/WhatsAppButton';
import { PACKAGES } from '../data/packages';
import { STUDIO } from '../data/studio';

export const Packages: React.FC = () => (
  <>
    <PageMeta
      title={`Packages & Pricing | ${STUDIO.displayName}, Kukatpally KPHB`}
      description={`Compare ${PACKAGES[0].name} (${PACKAGES[0].priceDisplay}) and ${PACKAGES[1].name} (${PACKAGES[1].priceDisplay}) kids photography packages at ${STUDIO.displayName}, Kukatpally KPHB, Hyderabad.`}
      canonicalPath="/packages"
    />

    <section className="section-pad pb-12">
      <div className="container-studio">
        <SectionHeading
          as="h1"
          eyebrow="Packages & pricing"
          title="Clear, simple packages for families"
          description="Which is right for you? Pick Indoor Studio for air-conditioned comfort, 30+ themes, and free costumes. Pick Outdoor Shoot for golden-hour portraits at scenic Hyderabad spots."
          className="mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <PricingCard pkg={PACKAGES[0]} featured />
          <PricingCard pkg={PACKAGES[1]} />
        </div>

        <p
          id="pricing-note"
          className="rounded-md border border-border bg-bg-soft px-5 py-4 text-caption text-cocoa-soft leading-relaxed max-w-3xl"
        >
          {STUDIO.priceDisclaimer}
        </p>
      </div>
    </section>

    <section className="py-12 lg:py-16 bg-bg-soft border-y border-border">
      <div className="container-studio">
        <SectionHeading
          eyebrow="Side-by-side"
          title="Compare what’s included"
          className="mb-8"
        />
        <ComparisonTable />
        <p className="mt-5 text-caption text-cocoa-soft max-w-3xl">{STUDIO.priceDisclaimer}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button to="/book?package=indoor">Book indoor session</Button>
          <Button variant="secondary" to="/book?package=outdoor">
            Book outdoor session
          </Button>
        </div>
      </div>
    </section>

    <section className="section-pad">
      <div className="container-studio max-w-3xl">
        <SectionHeading
          eyebrow="Frequently asked questions"
          title="Before you send an enquiry"
          note="questions marked pending will be confirmed on WhatsApp"
          className="mb-8"
        />
        <FaqList />
        <div className="mt-10 rounded-lg border border-mint bg-mint-tint p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h2 className="font-display font-bold text-2xl text-cocoa">Still have a question?</h2>
            <p className="text-caption text-cocoa-soft mt-1">
              Ask us directly about custom themes, outfits, or availability.
            </p>
          </div>
          <WhatsAppButton topic="package details" label="Ask on WhatsApp" />
        </div>
      </div>
    </section>
  </>
);
