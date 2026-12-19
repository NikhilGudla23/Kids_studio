import { STUDIO } from '../data/studio';

export function buildLocalBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Photographer',
    name: STUDIO.displayName,
    description: STUDIO.tagline,
    url: STUDIO.siteUrl,
    telephone: `+${STUDIO.whatsappNumber}`,
    sameAs: [STUDIO.instagramUrl],
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${STUDIO.address.line1}, ${STUDIO.address.line2}, ${STUDIO.address.area}`,
      addressLocality: STUDIO.address.city,
      addressRegion: STUDIO.address.state,
      postalCode: STUDIO.address.pin,
      addressCountry: 'IN',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '10:00',
        closes: '22:00',
      },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: STUDIO.rating.value,
      reviewCount: String(STUDIO.rating.count),
    },
    priceRange: '₹4,999 - ₹6,500',
  };
}
