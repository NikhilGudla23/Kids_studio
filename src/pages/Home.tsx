import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Camera, Car, Clock, Heart, Instagram, MapPin, Play, Snowflake, Sparkles, Star } from 'lucide-react';
import { PageMeta } from '../components/layout/PageMeta';
import { Button } from '../components/ui/Button';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import {
  CloudSvg,
  CrescentMoonSvg,
  GoogleBadgeSvg,
  RainbowDividerSvg,
  SparkleSvg,
} from '../components/ui/DecorativeSvg';
import { PortfolioTile } from '../components/gallery/PortfolioTile';
import { PricingCard } from '../components/sections/PricingCard';
import { TestimonialStatement } from '../components/sections/TestimonialStatement';
import { WhatsAppButton } from '../components/layout/WhatsAppButton';
import { STUDIO } from '../data/studio';
import { PACKAGES } from '../data/packages';
import { TESTIMONIAL_HIGHLIGHTS } from '../data/testimonials';
import { getConsentedPortfolio } from '../data/portfolio';
import { useReducedMotionPref } from '../hooks/useReducedMotion';
import { track } from '../lib/track';

const FEATURED_STORY = [
  {
    eyebrow: 'Patience first',
    title: 'Unhurried sessions built around your baby’s mood',
    body: 'Little ones don’t run on strict schedules. We keep the atmosphere calm and playful — with gentle, patient handling — and cover more themes as your child settles in and enjoys the set.',
    tint: 'bg-mint-tint border-mint',
    label: 'Calm, baby-led pacing',
  },
  {
    eyebrow: 'Ready when you arrive',
    title: 'Cool A/C comfort and free costumes provided',
    body: 'Hyderabad afternoons get warm, so our entire shooting floor is air-conditioned. For indoor shoots, kids costumes, wooden chairs, rocking horses, floral arches, and miniature carts are waiting for you.',
    tint: 'bg-aqua-tint border-aqua',
    label: '30+ indoor sets · free costumes',
  },
  {
    eyebrow: 'Honest editing & value',
    title: 'Clean, natural prints without hidden surprise tiers',
    body: `Only two straightforward packages — ${PACKAGES[0].name} at ${PACKAGES[0].priceDisplay} and ${PACKAGES[1].name} at ${PACKAGES[1].priceDisplay}. Both include 20 edited photos, unlimited raw clicks, a free photo frame, and a Cake Smash Reel.`,
    tint: 'bg-cloud border-gold',
    label: 'Two simple packages',
  },
];

const REEL_PLACEHOLDERS = [
  { id: 'reel-1', title: 'Cake Smash Reel', subtitle: 'Watch on Instagram' },
  { id: 'reel-2', title: 'Pre-Birthday Teaser', subtitle: 'Watch on Instagram' },
  { id: 'reel-3', title: 'Theme Set Tour', subtitle: 'Watch on Instagram' },
];

export const Home: React.FC = () => {
  const reduced = useReducedMotionPref();
  const portfolio = getConsentedPortfolio();
  const heroItems = portfolio.filter((p) => p.featured).slice(0, 3);
  const collageItems = portfolio.slice(0, 7);
  const studioSix = portfolio.slice(2, 8);

  const trustIcons = [Sparkles, Snowflake, Camera, Star, Car];

  return (
    <>
      <PageMeta
        title={`${STUDIO.displayName} | Kids Photography Studio in Kukatpally KPHB, Hyderabad`}
        description={STUDIO.tagline}
        canonicalPath="/"
        includeLocalBusiness
      />

      {/* 1. Editorial Split Hero */}
      <section className="relative overflow-hidden pt-10 pb-16 lg:pt-16 lg:pb-24">
        <div className="container-studio grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Text column */}
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col items-start gap-6 relative z-10"
          >
            <div className="inline-flex items-center gap-2 rounded-pill border border-border bg-bg-soft px-3.5 py-1.5 text-caption font-medium text-cocoa-soft">
              <MapPin className="w-3.5 h-3.5 text-coral-deep shrink-0" aria-hidden="true" />
              <span>{STUDIO.branchShort}</span>
            </div>

            <h1 className="font-display font-bold text-hero text-cocoa">
              Little Smiles. Big Memories. Forever.
            </h1>

            <p className="text-body text-cocoa-soft max-w-xl leading-relaxed">
              Every giggle, first step and sticky-faced cake moment deserves to be remembered. Let’s
              turn your little one’s special days into photographs you’ll keep forever.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button to="/portfolio">
                Explore Our Photography
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              <Button
                to="/book"
                variant="secondary"
                onClick={() => track('book_click', { location: 'hero' })}
              >
                Book Your Session
              </Button>
            </div>

            <p className="text-caption text-cocoa-soft flex items-center gap-2">
              <Clock className="w-4 h-4 text-coral-deep shrink-0" aria-hidden="true" />
              <span>{STUDIO.hours.summary} · Appointment required</span>
            </p>
          </motion.div>

          {/* Editorial arch + tilted prints collage */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <CrescentMoonSvg className="w-10 h-10 absolute -top-4 left-2 sm:left-8 animate-float-slow z-20" />
            <SparkleSvg className="w-5 h-5 absolute top-8 right-2 sm:right-6 animate-float-slower z-20" />

            <div className="relative w-full max-w-[460px] pb-12">
              {/* Primary arch portrait */}
              {heroItems[0] && (
                <div className="w-[82%] mx-auto arch-mask overflow-hidden bg-white p-2.5 shadow-card border border-border">
                  <div className="arch-mask overflow-hidden">
                    <PortfolioTile
                      item={heroItems[0]}
                      showCaption={false}
                      priority
                      className="border-0 shadow-none p-0 rounded-none"
                    />
                  </div>
                </div>
              )}

              {/* Left tilted print */}
              {heroItems[1] && (
                <div className="hidden sm:block absolute -left-4 bottom-2 w-40 -rotate-3 print-frame rounded-sm">
                  <PortfolioTile
                    item={heroItems[1]}
                    showCaption={false}
                    className="border-0 shadow-none p-0 rounded-none"
                  />
                  <span className="block font-hand text-base text-coral-deep text-center pt-1.5">
                    {heroItems[1].caption}
                  </span>
                </div>
              )}

              {/* Right tilted print */}
              {heroItems[2] && (
                <div className="hidden sm:block absolute -right-2 bottom-10 w-36 rotate-3 print-frame rounded-sm">
                  <PortfolioTile
                    item={heroItems[2]}
                    showCaption={false}
                    className="border-0 shadow-none p-0 rounded-none"
                  />
                  <span className="block font-hand text-base text-coral-deep text-center pt-1.5">
                    {heroItems[2].caption}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Compact Trust Strip */}
      <section aria-label="Studio highlights" className="border-y border-border bg-bg-soft py-5">
        <div className="container-studio">
          <ul className="flex items-center justify-start lg:justify-between gap-6 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
            {STUDIO.trustItems.map((item, idx) => {
              const Icon = trustIcons[idx] ?? Sparkles;
              return (
                <li
                  key={item.id}
                  className="inline-flex items-center gap-2.5 shrink-0 text-caption font-semibold text-cocoa"
                >
                  <Icon className="w-4 h-4 text-coral-deep shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 3. Featured Work (asymmetric editorial collage) */}
      <section className="section-pad">
        <div className="container-studio">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Selected themes"
              title="Bold, joyful sets — quiet cream gallery"
              note="psst, ask us about themes on WhatsApp"
              description="From South Indian traditional pavadai and silk dhoti frames to cake smashes and golden-hour park shoots, let the colour live in the photographs."
            />
            <Button variant="secondary" to="/portfolio" className="shrink-0">
              Explore Our Complete Gallery
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5 items-start">
            {collageItems.map((item, index) => {
              const spanClass =
                index === 0
                  ? 'lg:col-span-5'
                  : index === 1
                    ? 'lg:col-span-3'
                    : index === 2
                      ? 'lg:col-span-4'
                      : index === 3
                        ? 'lg:col-span-4'
                        : index === 4
                          ? 'lg:col-span-4'
                          : 'lg:col-span-4';
              return (
                <Reveal key={item.id} delay={(index % 3) * 0.06} className={spanClass}>
                  <Link
                    to={`/portfolio?type=${item.type}`}
                    className="block rounded-md focus-visible:outline-offset-4"
                  >
                    <PortfolioTile item={item} />
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <div className="flex justify-center py-2">
        <RainbowDividerSvg className="w-44 h-7 opacity-85" />
      </div>

      {/* 4. Why Parents Choose Us (alternating storytelling layout, NOT card grid) */}
      <section className="section-pad bg-bg-soft border-y border-border">
        <div className="container-studio">
          <SectionHeading
            eyebrow="Why parents choose us"
            title="Made for relaxed babies and stress-free parents"
            className="mb-14"
          />

          <div className="flex flex-col gap-12 lg:gap-16">
            {FEATURED_STORY.map((block, index) => {
              const reverse = index % 2 === 1;
              return (
                <Reveal
                  key={block.eyebrow}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                >
                  <div
                    className={`lg:col-span-5 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <div
                      className={`rounded-lg border p-8 sm:p-10 flex flex-col items-center justify-center text-center min-h-[220px] ${block.tint}`}
                    >
                      <CloudSvg className="w-20 h-11 mb-4" />
                      <p className="font-display font-bold text-2xl text-cocoa">{block.label}</p>
                    </div>
                  </div>
                  <div
                    className={`lg:col-span-7 flex flex-col gap-3 ${
                      reverse ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <span className="text-eyebrow text-coral-deep">{block.eyebrow}</span>
                    <h3 className="text-h2 font-bold text-cocoa">{block.title}</h3>
                    <p className="text-body text-cocoa-soft leading-relaxed max-w-xl">
                      {block.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Packages Preview */}
      <section className="section-pad">
        <div className="container-studio">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Simple pricing"
              title="Two clear packages, zero guesswork"
              description="Choose our air-conditioned indoor studio for 30+ themes and free costumes, or head outdoors for scenic Hyderabad portraits."
            />
            <Button variant="text" to="/packages">
              Compare packages side by side
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <PricingCard pkg={PACKAGES[0]} featured />
            <PricingCard pkg={PACKAGES[1]} />
          </div>

          <p className="mt-5 text-caption text-cocoa-soft max-w-3xl">{STUDIO.priceDisclaimer}</p>
        </div>
      </section>

      {/* 6. What Parents Say (supplied highlights only, no invented names/quotes) */}
      <section className="section-pad bg-aqua-tint/50 border-y border-aqua/60">
        <div className="container-studio">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeading
              eyebrow="Google reviews"
              title="What parents say about us (from Google reviews)"
              description={`Rated ${STUDIO.rating.value} out of 5 across ${STUDIO.rating.count} Google reviews in Kukatpally KPHB.`}
            />
            <a
              href={STUDIO.rating.mapsReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-pill bg-white border border-border px-5 py-3 shadow-soft text-caption font-semibold text-cocoa hover:border-coral-deep transition-colors shrink-0 w-fit"
            >
              <GoogleBadgeSvg className="w-4 h-4" />
              <span>
                {STUDIO.rating.value} / 5 · Read our Google reviews
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {TESTIMONIAL_HIGHLIGHTS.map((highlight) => (
              <TestimonialStatement key={highlight.id} highlight={highlight} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Little Moments + Reels Strip (local links, no slow Instagram embed script) */}
      <section className="section-pad">
        <div className="container-studio">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeading
              eyebrow="Studio journal"
              title="Little Moments From Our Studio"
              description="Follow along for recent cake smashes, festival sets, and new theme launches in Kukatpally KPHB."
            />
            <Button
              variant="secondary"
              href={STUDIO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
              Follow {STUDIO.instagramHandle}
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {studioSix.map((item) => (
              <a
                key={item.id}
                href={STUDIO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-md focus-visible:outline-offset-4"
              >
                <PortfolioTile item={item} showCaption={false} />
              </a>
            ))}
          </div>

          {/* Reels strip (links to Instagram until self-hosted muted MP4s are supplied) */}
          <div className="mt-10 pt-8 border-t border-border">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="font-display font-bold text-xl text-cocoa">Watch our reels</h3>
              <span className="text-caption text-cocoa-soft">Opens on Instagram</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {REEL_PLACEHOLDERS.map((reel) => (
                <a
                  key={reel.id}
                  href={STUDIO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-md border border-border bg-bg-soft p-4 hover:border-coral-deep/60 transition-colors"
                >
                  <span className="w-11 h-11 rounded-full bg-white border border-border flex items-center justify-center shrink-0 group-hover:bg-coral/25 transition-colors">
                    <Play className="w-4 h-4 text-cocoa ml-0.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold text-caption text-cocoa truncate">{reel.title}</p>
                    <p className="text-[12px] text-cocoa-soft">{reel.subtitle}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Closing CTA Band (Mint tint) */}
      <section className="section-pad bg-mint-tint border-t border-mint">
        <div className="container-studio text-center flex flex-col items-center gap-6 max-w-2xl">
          <Heart className="w-7 h-7 text-coral-deep" aria-hidden="true" />
          <h2 className="text-h1 font-bold text-cocoa">
            Ready to plan your little one’s shoot?
          </h2>
          <p className="text-body text-cocoa-soft leading-relaxed">
            Pick your favourite theme, choose a date and 3-hour slot, and send an enquiry on
            WhatsApp in under a minute.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button
              to="/book"
              onClick={() => track('book_click', { location: 'home_closing_cta' })}
            >
              Book Your Session
            </Button>
            <WhatsAppButton topic="booking a photoshoot" label="Chat on WhatsApp" variant="outline" />
          </div>
        </div>
      </section>
    </>
  );
};
