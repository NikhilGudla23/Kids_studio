export type ShootTypeId =
  | 'all'
  | 'pre-birthday'
  | 'cake-smash'
  | 'newborn'
  | 'kids-portrait'
  | 'family'
  | 'outdoor'
  | 'themed';

export type AudienceId = 'all' | 'baby-boy' | 'baby-girl' | 'family';

export interface PortfolioItem {
  id: string;
  /** Base path without size suffix; real files use -400.webp, -800.webp, -1600.webp */
  src: string;
  /** Set true ONLY after high-resolution original WebP files are placed in /public/images/portfolio/ */
  hasRealImage: boolean;
  alt: string;
  type: Exclude<ShootTypeId, 'all'>;
  themes: string[];
  audience: Exclude<AudienceId, 'all'>;
  ratio: '3:4' | '1:1' | '4:3';
  focus: string;
  featured: boolean;
  /** Non-negotiable consent flag (Section 17.4): items without consent: true are never rendered. */
  consent: boolean;
  caption: string;
  /** Placeholder background tint token name (used while awaiting original studio exports) */
  tint: 'cream' | 'bg-soft' | 'mint-tint' | 'aqua-tint' | 'cloud';
}

export const SHOOT_TYPE_FILTERS: { id: ShootTypeId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'pre-birthday', label: 'Pre-Birthday' },
  { id: 'cake-smash', label: 'Cake Smash' },
  { id: 'newborn', label: 'Newborn' },
  { id: 'kids-portrait', label: 'Kids Portraits' },
  { id: 'family', label: 'Family' },
  { id: 'outdoor', label: 'Outdoor' },
  { id: 'themed', label: 'Themed' },
];

export interface ThemeTag {
  id: string;
  label: string;
  confirmedName: boolean;
}

// Working names derived from Instagram review (Section 17.3).
// TODO: confirm final theme names with the studio owner.
export const THEME_TAGS: ThemeTag[] = [
  { id: 'garden-chair', label: 'Garden chair', confirmedName: false },
  { id: 'rustic-village', label: 'Rustic village', confirmedName: false },
  { id: 'traditional-kurta', label: 'Traditional kurta', confirmedName: false },
  { id: 'galaxy-family', label: 'Galaxy family', confirmedName: false },
  { id: 'floral-arch', label: 'Floral arch', confirmedName: false },
  { id: 'yellow-one-door', label: 'Yellow "One" door', confirmedName: false },
  { id: 'cake-smash-purple', label: 'Purple cake smash', confirmedName: false },
  { id: 'cake-smash-garden', label: 'Garden cake smash', confirmedName: false },
  { id: 'teddy-bear-park', label: 'Teddy bear park', confirmedName: false },
  { id: 'school', label: 'School desk', confirmedName: false },
  { id: 'cowboy', label: 'Cowboy', confirmedName: false },
  { id: 'beach', label: 'Beach', confirmedName: false },
  { id: 'mermaid-shell', label: 'Mermaid & shell', confirmedName: false },
  { id: 'doctor', label: 'Doctor', confirmedName: false },
  { id: 'police', label: 'Police', confirmedName: false },
  // Confirmed highlight names awaiting photo export from studio
  { id: 'moon', label: 'Moon theme', confirmedName: true },
  { id: 'candyland', label: 'Candyland', confirmedName: true },
  { id: 'christmas', label: 'Christmas', confirmedName: true },
  { id: 'cricket', label: 'Cricket', confirmedName: true },
];

export const AUDIENCE_FILTERS: { id: AudienceId; label: string }[] = [
  { id: 'all', label: 'Everyone' },
  { id: 'baby-girl', label: 'Baby Girl' },
  { id: 'baby-boy', label: 'Baby Boy' },
  { id: 'family', label: 'Family' },
];

// Placeholders structured cleanly to match the real Instagram theme catalogue.
// Once original, consent-cleared exports arrive (400/800/1600 WebP) with names cropped out,
// place them in /public/images/portfolio/ and flip hasRealImage: true.
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'out-garden-01',
    src: '/images/portfolio/outdoor-garden-chair-01',
    hasRealImage: false,
    alt: 'Toddler in a red checked dress beside a white wooden chair in a park during golden hour',
    type: 'outdoor',
    themes: ['garden-chair'],
    audience: 'baby-girl',
    ratio: '3:4',
    focus: '50% 30%',
    featured: true,
    consent: true,
    caption: 'Garden chair, outdoor',
    tint: 'mint-tint',
  },
  {
    id: 'pb-yellow-one-01',
    src: '/images/portfolio/pre-birthday-yellow-one-door-01',
    hasRealImage: false,
    alt: 'One-year-old wearing sunglasses in a bright yellow One door pre-birthday set',
    type: 'pre-birthday',
    themes: ['yellow-one-door'],
    audience: 'baby-boy',
    ratio: '3:4',
    focus: '50% 32%',
    featured: true,
    consent: true,
    caption: 'Yellow "One" door set',
    tint: 'cloud',
  },
  {
    id: 'kp-rustic-village-01',
    src: '/images/portfolio/kids-portrait-rustic-village-01',
    hasRealImage: false,
    alt: 'Girl in red and pink traditional pavadai in front of an orange rustic village backdrop with hay and wooden wheel',
    type: 'kids-portrait',
    themes: ['rustic-village'],
    audience: 'baby-girl',
    ratio: '3:4',
    focus: '50% 35%',
    featured: true,
    consent: true,
    caption: 'Rustic village (traditional)',
    tint: 'bg-soft',
  },
  {
    id: 'cs-purple-01',
    src: '/images/portfolio/cake-smash-purple-01',
    hasRealImage: false,
    alt: 'Baby in a maroon romper smearing purple cake in front of a white picket fence',
    type: 'cake-smash',
    themes: ['cake-smash-purple'],
    audience: 'baby-girl',
    ratio: '1:1',
    focus: '50% 35%',
    featured: true,
    consent: true,
    caption: 'Purple cake smash',
    tint: 'cream',
  },
  {
    id: 'fam-galaxy-01',
    src: '/images/portfolio/family-galaxy-01',
    hasRealImage: false,
    alt: 'Parents and baby seated on white cloud fluff against a starry blue galaxy backdrop',
    type: 'family',
    themes: ['galaxy-family'],
    audience: 'family',
    ratio: '4:3',
    focus: '50% 35%',
    featured: true,
    consent: true,
    caption: 'Galaxy family portrait',
    tint: 'aqua-tint',
  },
  {
    id: 'kp-kurta-01',
    src: '/images/portfolio/kids-portrait-traditional-kurta-01',
    hasRealImage: false,
    alt: 'Boy in white kurta and silk dhoti seated on a rustic wooden cot with playful animal props',
    type: 'kids-portrait',
    themes: ['traditional-kurta'],
    audience: 'baby-boy',
    ratio: '3:4',
    focus: '50% 32%',
    featured: true,
    consent: true,
    caption: 'Traditional kurta & cot',
    tint: 'bg-soft',
  },
  {
    id: 'kp-floral-01',
    src: '/images/portfolio/kids-portrait-floral-arch-01',
    hasRealImage: false,
    alt: 'Baby boy in a cap sitting on a fur rug beneath a sunflower and floral arch',
    type: 'pre-birthday',
    themes: ['floral-arch'],
    audience: 'baby-boy',
    ratio: '3:4',
    focus: '50% 30%',
    featured: true,
    consent: true,
    caption: 'Floral arch & sunflowers',
    tint: 'cloud',
  },
  {
    id: 'cs-garden-01',
    src: '/images/portfolio/cake-smash-garden-01',
    hasRealImage: false,
    alt: 'Outdoor cake smash setup with a rattan chair and garden greenery',
    type: 'cake-smash',
    themes: ['cake-smash-garden'],
    audience: 'baby-boy',
    ratio: '1:1',
    focus: '50% 40%',
    featured: false,
    consent: true,
    caption: 'Garden cake smash',
    tint: 'mint-tint',
  },
  {
    id: 'out-teddy-01',
    src: '/images/portfolio/outdoor-teddy-bear-park-01',
    hasRealImage: false,
    alt: 'Boy sitting with soft teddy bears on a white wooden chair on a green lawn',
    type: 'outdoor',
    themes: ['teddy-bear-park'],
    audience: 'baby-boy',
    ratio: '3:4',
    focus: '50% 35%',
    featured: false,
    consent: true,
    caption: 'Teddy bear park',
    tint: 'mint-tint',
  },
  {
    id: 'th-school-01',
    src: '/images/portfolio/themed-school-01',
    hasRealImage: false,
    alt: 'Child in a red sweater seated at a wooden school desk in front of a chalkboard (names cropped before export)',
    type: 'themed',
    themes: ['school'],
    audience: 'baby-girl',
    ratio: '1:1',
    focus: '50% 35%',
    featured: false,
    consent: true,
    caption: 'School desk theme',
    tint: 'bg-soft',
  },
  {
    id: 'th-cowboy-01',
    src: '/images/portfolio/themed-cowboy-01',
    hasRealImage: false,
    alt: 'Boy wearing a red bandana, cowboy hat, and heart sunglasses behind a wooden fence',
    type: 'themed',
    themes: ['cowboy'],
    audience: 'baby-boy',
    ratio: '3:4',
    focus: '50% 30%',
    featured: false,
    consent: true,
    caption: 'Cowboy theme',
    tint: 'cream',
  },
  {
    id: 'th-beach-01',
    src: '/images/portfolio/themed-beach-01',
    hasRealImage: false,
    alt: 'Girl in sunglasses relaxing on a miniature beach deck chair against a blue sky backdrop',
    type: 'themed',
    themes: ['beach'],
    audience: 'baby-girl',
    ratio: '4:3',
    focus: '50% 35%',
    featured: false,
    consent: true,
    caption: 'Beach deck chair',
    tint: 'aqua-tint',
  },
  {
    id: 'nb-mermaid-01',
    src: '/images/portfolio/newborn-mermaid-shell-01',
    hasRealImage: false,
    alt: 'Baby resting inside a giant white seashell on soft white fluff with a starry blue backdrop',
    type: 'newborn',
    themes: ['mermaid-shell'],
    audience: 'baby-girl',
    ratio: '1:1',
    focus: '50% 38%',
    featured: true,
    consent: true,
    caption: 'Mermaid & giant shell',
    tint: 'aqua-tint',
  },
  {
    id: 'th-doctor-01',
    src: '/images/portfolio/themed-doctor-01',
    hasRealImage: false,
    alt: 'Child dressed in scrubs with a stethoscope in a miniature doctor set',
    type: 'themed',
    themes: ['doctor'],
    audience: 'baby-boy',
    ratio: '3:4',
    focus: '50% 32%',
    featured: false,
    consent: true,
    caption: 'Little doctor theme',
    tint: 'bg-soft',
  },
  {
    id: 'th-police-01',
    src: '/images/portfolio/themed-police-01',
    hasRealImage: false,
    alt: 'Toddler in a miniature police uniform against a red brick studio wall',
    type: 'themed',
    themes: ['police'],
    audience: 'baby-boy',
    ratio: '3:4',
    focus: '50% 32%',
    featured: false,
    consent: true,
    caption: 'Little police theme',
    tint: 'cream',
  },
  {
    id: 'nb-moon-01',
    src: '/images/portfolio/newborn-moon-01',
    hasRealImage: false,
    alt: 'Placeholder for Moon theme newborn portrait awaiting studio export',
    type: 'newborn',
    themes: ['moon'],
    audience: 'baby-boy',
    ratio: '3:4',
    focus: '50% 40%',
    featured: false,
    consent: true,
    caption: 'Moon theme (awaiting export)',
    tint: 'cloud',
  },
];

// Always filter through this helper so non-consent items can NEVER render (Section 17.4).
export const getConsentedPortfolio = (): PortfolioItem[] =>
  PORTFOLIO_ITEMS.filter((item) => item.consent === true);
