import React from 'react';
import { COMPARISON_ROWS, PACKAGES } from '../../data/packages';

/**
 * Responsive comparison table:
 * - Desktop/tablet (md+): crisp 3-column table.
 * - Mobile (< md): stacked row cards so text stays >=16px with zero horizontal overflow.
 */
export const ComparisonTable: React.FC = () => {
  const [indoor, outdoor] = PACKAGES;

  return (
    <div>
      {/* Desktop table */}
      <div className="hidden md:block overflow-hidden rounded-lg border border-border bg-white shadow-soft">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-bg-soft border-b border-border">
              <th scope="col" className="px-6 py-4 text-caption font-semibold text-cocoa-soft w-1/3">
                What’s included
              </th>
              <th scope="col" className="px-6 py-4 font-display font-bold text-xl text-cocoa w-1/3">
                {indoor.name}
                <span className="block font-sans text-caption font-semibold text-coral-deep">
                  {indoor.priceDisplay}
                </span>
              </th>
              <th scope="col" className="px-6 py-4 font-display font-bold text-xl text-cocoa w-1/3">
                {outdoor.name}
                <span className="block font-sans text-caption font-semibold text-coral-deep">
                  {outdoor.priceDisplay}
                </span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {COMPARISON_ROWS.map((row) => (
              <tr key={row.label} className="hover:bg-cream/80 transition-colors">
                <th scope="row" className="px-6 py-4 text-caption font-semibold text-cocoa">
                  {row.label}
                </th>
                <td className="px-6 py-4 text-caption text-cocoa-soft">{row.indoor}</td>
                <td className="px-6 py-4 text-caption text-cocoa-soft">{row.outdoor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile stacked view */}
      <div className="md:hidden flex flex-col gap-3">
        {COMPARISON_ROWS.map((row) => (
          <div
            key={row.label}
            className="rounded-md border border-border bg-white p-4 shadow-soft"
          >
            <p className="text-caption font-bold text-cocoa mb-2">{row.label}</p>
            <div className="grid grid-cols-2 gap-3 text-caption">
              <div className="rounded-sm bg-mint-tint p-2.5">
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-cocoa-soft mb-0.5">
                  Indoor
                </span>
                <span className="text-cocoa font-medium">{row.indoor}</span>
              </div>
              <div className="rounded-sm bg-aqua-tint p-2.5">
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-cocoa-soft mb-0.5">
                  Outdoor
                </span>
                <span className="text-cocoa font-medium">{row.outdoor}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
