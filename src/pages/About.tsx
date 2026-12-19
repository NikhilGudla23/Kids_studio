import React from 'react';
import { Accessibility, Car, Check, MapPin, Snowflake } from 'lucide-react';
import { PageMeta } from '../components/layout/PageMeta';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { WhatsAppButton } from '../components/layout/WhatsAppButton';
import { CloudSvg } from '../components/ui/DecorativeSvg';
import { STUDIO } from '../data/studio';
import logoBadge from '../assets/logo-badge.jpg';

export const About: React.FC = () => (
  <>
    <PageMeta
      title={`About Our Studio | ${STUDIO.displayName}, Kukatpally KPHB`}
      description="Learn about Dreamland Kids Studio, our air-conditioned shooting floor, 30+ themes, free parking, and accessible family space on Arjun Theatre Road, KPHB."
      canonicalPath="/about"
    />

    <section className="section-pad">
      <div className="container-studio grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 flex flex-col gap-5">
          <SectionHeading
            as="h1"
            eyebrow="About our studio"
            title="Where Little Moments Become Lifelong Memories."
            description="Dreamland Kids Studio is an indoor air-conditioned kids and baby photography studio on Arjun Theatre Road in Kukatpally KPHB, Hyderabad."
          />
          <p className="text-body text-cocoa-soft leading-relaxed">
            Parents bring their little ones to us for pre-birthdays, first birthdays, cake smashes,
            newborn portraits, and relaxed family frames. We focus on creative backdrops, gentle and
            patient handling, comfortable A/C cooling, and clean editing — keeping pricing clear and
            approachable.
          </p>
          <p className="rounded-md border border-border bg-bg-soft px-4 py-3 text-caption text-cocoa-soft">
            <strong className="text-coral-deep">Note:</strong> Owner and photographer profile
            details are pending confirmation from the studio ({STUDIO.unconfirmedFlags.ownerStory}).
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button to="/book">Book Your Session</Button>
            <Button variant="secondary" to="/portfolio">
              Explore Our Themes
            </Button>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="w-64 h-64 sm:w-72 sm:h-72 rounded-full p-3 bg-white border border-border shadow-card flex items-center justify-center">
            <img
              src={logoBadge}
              alt={`${STUDIO.displayName} badge`}
              width={260}
              height={260}
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <p className="font-hand text-2xl text-coral-deep mt-4">
            Arjun Theatre Road, KPHB
          </p>
        </div>
      </div>
    </section>

    {/* Facilities */}
    <section className="section-pad bg-bg-soft border-y border-border">
      <div className="container-studio grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Studio space"
            title="Facilities built for comfort"
            description="Everything is ready on the floor so you spend less time carrying props and more time enjoying the shoot."
          />
          <CloudSvg className="w-24 h-12 mt-6 opacity-90" />
        </div>
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {STUDIO.facilities.map((facility) => (
            <div
              key={facility.id}
              className="rounded-md border border-border bg-white p-5 shadow-soft flex items-start gap-3"
            >
              <Snowflake className="w-5 h-5 text-coral-deep shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-caption font-medium text-cocoa leading-relaxed">{facility.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Accessibility & inclusivity */}
    <section className="section-pad">
      <div className="container-studio grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Everyone is welcome"
            title="Parent comfort & accessibility"
            description="Visiting with a stroller, grandparents, or little ones takes planning. Here is what we currently offer on site."
          />
        </div>
        <div className="lg:col-span-7 rounded-lg border border-aqua bg-aqua-tint p-7 sm:p-8 flex flex-col gap-4">
          <div className="flex items-center gap-2.5 text-cocoa font-semibold">
            <Accessibility className="w-5 h-5 text-coral-deep shrink-0" aria-hidden="true" />
            <span>Accessibility & inclusive space</span>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {STUDIO.accessibility.map((item) => (
              <li key={item.id} className="flex items-start gap-2.5 text-caption text-cocoa">
                <Check className="w-4 h-4 shrink-0 text-coral-deep mt-0.5" aria-hidden="true" />
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    {/* Find us */}
    <section className="py-16 bg-mint-tint border-t border-mint">
      <div className="container-studio flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-xl flex flex-col gap-2">
          <p className="text-eyebrow text-coral-deep">Find us</p>
          <h2 className="font-display font-bold text-3xl text-cocoa flex items-center gap-2">
            <MapPin className="w-6 h-6 text-coral-deep shrink-0" aria-hidden="true" />
            <span>{STUDIO.branchShort}</span>
          </h2>
          <p className="text-body text-cocoa-soft">{STUDIO.address.full}</p>
          <p className="text-caption text-cocoa-soft flex items-center gap-2 mt-1">
            <Car className="w-4 h-4 text-coral-deep shrink-0" aria-hidden="true" />
            <span>Free on-site parking and free street parking · {STUDIO.hours.summary}</span>
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button to="/contact">View map & directions</Button>
          <WhatsAppButton topic="visiting the studio" label="WhatsApp us" variant="outline" />
        </div>
      </div>
    </section>
  </>
);
