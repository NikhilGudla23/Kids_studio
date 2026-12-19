import React from 'react';
import type { ParentHighlight } from '../../data/testimonials';
import { GoogleBadgeSvg } from '../ui/DecorativeSvg';

interface TestimonialStatementProps {
  highlight: ParentHighlight;
}

/**
 * Displays supplied Google review highlights WITHOUT fake names or quotation marks (Section 3).
 */
export const TestimonialStatement: React.FC<TestimonialStatementProps> = ({ highlight }) => (
  <div className="rounded-md border border-border bg-white p-6 shadow-soft flex flex-col gap-3">
    <div className="flex items-center gap-2">
      <GoogleBadgeSvg className="w-4 h-4 shrink-0" />
      <span className="text-[12px] font-semibold uppercase tracking-wider text-cocoa-soft">
        Parent feedback theme
      </span>
    </div>
    <h3 className="font-display font-bold text-xl text-cocoa">{highlight.title}</h3>
    <p className="text-caption text-cocoa-soft leading-relaxed">{highlight.summary}</p>
  </div>
);
