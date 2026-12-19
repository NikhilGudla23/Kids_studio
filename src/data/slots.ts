export interface TimeSlot {
  id: 'morning' | 'afternoon' | 'evening';
  label: string;
  timeRange: string;
  durationNote: string;
  whatsappLabel: string;
}

// TODO: confirm with studio why there is a 1-hour gap between Afternoon (ends 4 PM)
// and Evening (starts 5 PM), and whether 8 PM to 10 PM shoots are available.
export const TIME_SLOTS: TimeSlot[] = [
  {
    id: 'morning',
    label: 'Morning',
    timeRange: '10:00 AM – 1:00 PM',
    durationNote: '3-hour window',
    whatsappLabel: 'Morning (10:00 AM to 1:00 PM)',
  },
  {
    id: 'afternoon',
    label: 'Afternoon',
    timeRange: '1:00 PM – 4:00 PM',
    durationNote: '3-hour window',
    whatsappLabel: 'Afternoon (1:00 PM to 4:00 PM)',
  },
  {
    id: 'evening',
    label: 'Evening',
    timeRange: '5:00 PM – 8:00 PM',
    durationNote: '3-hour window',
    whatsappLabel: 'Evening (5:00 PM to 8:00 PM)',
  },
];

export const PHOTOGRAPHY_TYPES = [
  { id: 'pre-birthday', label: 'Pre-Birthday' },
  { id: 'first-birthday', label: '1st Birthday' },
  { id: 'cake-smash', label: 'Cake Smash' },
  { id: 'newborn', label: 'Newborn & Infant' },
  { id: 'baby-portrait', label: 'Baby Portrait' },
  { id: 'kids-portrait', label: 'Kids Portrait' },
  { id: 'family', label: 'Family & Candid' },
  { id: 'outdoor', label: 'Outdoor Shoot' },
  { id: 'other', label: 'Other' },
] as const;

export const AGE_OPTIONS = [
  'Under 1 month',
  '1 – 3 months',
  '4 – 6 months',
  '7 – 9 months',
  '10 – 12 months (Turning 1)',
  '1 – 2 years',
  '2 – 3 years',
  '3 – 5 years',
  '5 – 7 years',
  '7 – 10 years',
  '10+ years',
] as const;
