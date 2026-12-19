export type PackageId = 'indoor' | 'outdoor';

export interface StudioPackage {
  id: PackageId;
  name: string;
  shortName: string;
  priceDisplay: string;
  priceNumeric: number;
  bestFor: string;
  highlights: string[];
  ctaLabel: string;
  accent: 'mint' | 'aqua';
  specs: {
    photography: string;
    themes: string;
    costumes: string;
    editedPhotos: string;
    rawPhotos: string;
    print: string;
    video: string;
    environment: string;
  };
}

export const PACKAGES: StudioPackage[] = [
  {
    id: 'indoor',
    name: 'Indoor Studio',
    shortName: 'Indoor Studio (₹4,999*)',
    priceDisplay: '₹4,999*',
    priceNumeric: 4999,
    bestFor: 'Best for comfort, AC cooling, and variety across 30+ indoor sets.',
    highlights: [
      '30+ indoor themes with free costumes',
      '20 edited photos & unlimited raw photos',
      '1 free A4 photo frame + 1 Cake Smash Reel',
    ],
    ctaLabel: 'Book indoor session',
    accent: 'mint',
    specs: {
      photography: 'Included',
      themes: '30+ indoor themes',
      costumes: 'Free costumes provided',
      editedPhotos: '20',
      rawPhotos: 'Unlimited',
      print: '1 free A4 photo frame',
      video: '1 Cake Smash Reel',
      environment: 'Air-conditioned indoor studio',
    },
  },
  {
    id: 'outdoor',
    name: 'Outdoor Shoot',
    shortName: 'Outdoor Shoot (₹6,500*)',
    priceDisplay: '₹6,500*',
    priceNumeric: 6500,
    bestFor: 'Best for golden-hour portraits at parks and scenic Hyderabad spots.',
    highlights: [
      '5 outdoor themes at Hyderabad locations',
      '20 edited photos & unlimited raw photos',
      '1 free photo frame + 1 Cake Smash Reel',
    ],
    ctaLabel: 'Book outdoor session',
    accent: 'aqua',
    specs: {
      photography: 'Included',
      themes: '5 themes',
      costumes: 'Confirm with studio (custom/props)',
      editedPhotos: '20',
      rawPhotos: 'Unlimited',
      print: '1 free photo frame',
      video: '1 Cake Smash Reel',
      environment: 'Outdoor locations in Hyderabad',
    },
  },
];

export interface ComparisonRow {
  label: string;
  indoor: string;
  outdoor: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  { label: 'Photography', indoor: 'Included', outdoor: 'Included' },
  { label: 'Themes', indoor: '30+ indoor themes', outdoor: '5 themes' },
  { label: 'Costumes', indoor: 'Free costumes provided', outdoor: 'Confirm with studio (custom/props)' },
  { label: 'Edited pictures', indoor: '20', outdoor: '20' },
  { label: 'Raw pictures', indoor: 'Unlimited', outdoor: 'Unlimited' },
  { label: 'Photo frame', indoor: '1 free A4 photo frame', outdoor: '1 free photo frame' },
  { label: 'Cake Smash Reel', indoor: '1 Cake Smash Reel', outdoor: '1 Cake Smash Reel' },
  { label: 'Environment', indoor: 'Air-conditioned indoor studio', outdoor: 'Outdoor locations in Hyderabad' },
  { label: 'Price', indoor: '₹4,999*', outdoor: '₹6,500*' },
];
