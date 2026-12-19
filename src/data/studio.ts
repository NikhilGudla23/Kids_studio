export const STUDIO = {
  // Display name matches logo ("Dreamland"). Instagram uses "Dream land kids Studio".
  // TODO: confirm with studio owner which spelling they prefer everywhere.
  displayName: 'Dreamland Kids Studio',
  wordmarkMain: 'Dreamland',
  wordmarkSub: 'KIDS STUDIO · KPHB',
  branchShort: 'Kukatpally KPHB, Arjun Theatre Road',
  branchCity: 'Kukatpally KPHB, Hyderabad',
  category: 'Indoor A/C Kids and Baby Photography Studio',
  phoneDisplay: '+91 86888 64443',
  phoneHref: 'tel:+918688864443',
  whatsappNumber: '918688864443',
  whatsappBaseUrl: 'https://wa.me/918688864443',
  instagramHandle: '@dreamland_kids_studio',
  instagramUrl: 'https://www.instagram.com/dreamland_kids_studio/',
  siteUrl: 'https://dreamlandkidsstudio.in', // TODO: replace with real production domain
  rating: {
    value: '4.8',
    count: 64,
    label: 'Google reviews',
    mapsReviewsUrl:
      'https://www.google.com/maps/search/?api=1&query=Dream+Land+Kids+Studio+Arjun+Theatre+Road+Kukatpally+KPHB+Hyderabad',
  },
  address: {
    line1: 'Arjun Theatre Road Number 2',
    line2: 'Jal Vayu Vihar, 2nd Lane',
    area: 'Kukatpally (KPHB)',
    city: 'Hyderabad',
    state: 'Telangana',
    // TODO: confirm with studio whether 500085 or 500072 is the official PIN code.
    pin: '500085',
    pinNote: 'PIN code to be confirmed (500085 / 500072)',
    full: 'Arjun Theatre Road Number 2, Jal Vayu Vihar, 2nd Lane, Kukatpally (KPHB), Hyderabad, Telangana 500085',
  },
  maps: {
    embedUrl:
      'https://www.google.com/maps?q=Dream+Land+Kids+Studio+Kukatpally+KPHB&output=embed',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Dream+Land+Kids+Studio+Kukatpally+KPHB+Hyderabad',
  },
  hours: {
    summary: 'Open every day, 10:00 AM to 10:00 PM',
    days: 'Monday to Sunday',
    open: '10:00 AM',
    close: '10:00 PM',
    // TODO: confirm with studio if 8 PM to 10 PM is available for shoots or editing/enquiries only.
  },
  tagline:
    '30+ affordable themes, indoor A/C studio, pre-birthday, cake smash, costumes provided in Kukatpally KPHB.',
  priceDisclaimer:
    '*Promotional prices are subject to customization, add-ons and seasonal updates. Please confirm the final price with the studio before booking.',
  // Unconfirmed facts from Instagram review (Section 17.5) — NEVER displayed as confirmed facts.
  unconfirmedFlags: {
    privateRoom: 'TODO: confirm with studio if a private room is available for feeding/changing',
    kphbMetroDistance: 'TODO: confirm with studio exact distance from KPHB Metro Station',
    makeupService: 'TODO: confirm with studio whether makeup artist/styling is offered',
    sampleReels: 'TODO: confirm with studio permission to embed Pre-Birthday Cinematic Teaser and Cake Smash Reels',
    ownerStory: 'TODO: add owner/photographer name and short story',
  },
  trustItems: [
    { id: 'themes', label: '30+ indoor themes' },
    { id: 'ac', label: 'Fully air-conditioned' },
    { id: 'costumes', label: 'Free kids costumes' },
    { id: 'rating', label: '4.8 Google rating (64 reviews)' },
    { id: 'parking', label: 'Free parking' },
  ],
  facilities: [
    { id: 'ac-floor', label: 'Fully air-conditioned shooting floor' },
    { id: 'backdrops', label: '30+ themed backdrops' },
    {
      id: 'props',
      label: 'Props: wooden chairs, rocking horses, miniature carts, floral and balloon setups',
    },
    { id: 'costumes', label: 'Kids costumes for indoor shoots' },
    { id: 'parking', label: 'Free on-site parking and free street parking' },
  ],
  accessibility: [
    { id: 'entrance', label: 'Wheelchair-accessible entrance' },
    { id: 'parking', label: 'Wheelchair-accessible parking' },
    { id: 'restroom', label: 'Wheelchair-accessible restroom' },
    { id: 'gender-neutral', label: 'Gender-neutral restroom' },
    { id: 'inclusive', label: 'LGBTQ+ friendly space' },
  ],
} as const;
