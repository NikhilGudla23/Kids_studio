import React from 'react';
import { PageMeta } from '../components/layout/PageMeta';
import { Button } from '../components/ui/Button';
import { CrescentMoonSvg, SparkleSvg } from '../components/ui/DecorativeSvg';
import { STUDIO } from '../data/studio';

export const NotFound: React.FC = () => (
  <>
    <PageMeta
      title={`Page Not Found | ${STUDIO.displayName}`}
      description="The page you were looking for could not be found."
      canonicalPath="/404"
    />
    <section className="section-pad">
      <div className="container-studio max-w-lg text-center flex flex-col items-center gap-5">
        <div className="relative flex items-center justify-center">
          <CrescentMoonSvg className="w-16 h-16" />
          <SparkleSvg className="w-5 h-5 absolute -top-1 -right-4" />
        </div>
        <h1 className="text-h1 font-bold text-cocoa">Oops, that page drifted off</h1>
        <p className="text-body text-cocoa-soft">
          Let’s get you back to browsing themes or planning your little one’s session.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button to="/">Go Home</Button>
          <Button variant="secondary" to="/portfolio">
            Our Work
          </Button>
          <Button variant="text" to="/book">
            Book a session
          </Button>
        </div>
      </div>
    </section>
  </>
);
