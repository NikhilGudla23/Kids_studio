export interface ParentHighlight {
  id: string;
  title: string;
  summary: string;
}

// Supplied highlights from Google reviews (NOT verbatim quotes, no invented names).
// Labelled: "What parents say about us (from Google reviews)"
export const TESTIMONIAL_HIGHLIGHTS: ParentHighlight[] = [
  {
    id: 'themes-editing',
    title: 'Creative themes & editing',
    summary: 'Creative themes, warm hospitality, and clean, quality editing on every set.',
  },
  {
    id: 'patient-care',
    title: 'Gentle, patient handling',
    summary: 'Babies are handled with great care and patience throughout the session.',
  },
  {
    id: 'flexible-pacing',
    title: 'Flexible theme coverage',
    summary: 'More themes can be covered depending on how comfortable and cooperative the child is.',
  },
  {
    id: 'value',
    title: 'Affordable quality',
    summary: 'Families highlight strong photo quality at prices that feel fair and accessible.',
  },
];
