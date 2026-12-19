import React from 'react';
import { Helmet } from 'react-helmet-async';
import { STUDIO } from '../../data/studio';
import { buildLocalBusinessJsonLd } from '../../lib/seo';

interface PageMetaProps {
  title: string;
  description: string;
  canonicalPath?: string;
  includeLocalBusiness?: boolean;
}

export const PageMeta: React.FC<PageMetaProps> = ({
  title,
  description,
  canonicalPath = '/',
  includeLocalBusiness = false,
}) => {
  const canonicalUrl = `${STUDIO.siteUrl}${canonicalPath}`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={`${STUDIO.siteUrl}/og-image.jpg`} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {includeLocalBusiness && (
        <script type="application/ld+json">{JSON.stringify(buildLocalBusinessJsonLd())}</script>
      )}
    </Helmet>
  );
};
