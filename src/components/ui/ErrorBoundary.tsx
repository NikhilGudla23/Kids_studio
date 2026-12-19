import React from 'react';
import { STUDIO } from '../../data/studio';
import { Button } from './Button';
import { CrescentMoonSvg } from './DecorativeSvg';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen flex items-center justify-center bg-cream px-6 py-16">
          <div className="max-w-md text-center flex flex-col items-center gap-4">
            <CrescentMoonSvg className="w-12 h-12" />
            <h1 className="text-h2 font-bold">Something went wrong</h1>
            <p className="text-body text-cocoa-soft">
              Please reload this page, or reach {STUDIO.displayName} directly on WhatsApp or phone.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Button onClick={() => window.location.reload()}>Reload page</Button>
              <Button variant="secondary" href={STUDIO.phoneHref}>
                Call {STUDIO.phoneDisplay}
              </Button>
            </div>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
