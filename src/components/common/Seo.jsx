import { Helmet } from 'react-helmet-async';
import { siteConfig } from '../../data/siteConfig';

export function Seo({ title, description, path = '/', noIndex = false }) {
  const fullTitle = title
    ? `${title} — ${siteConfig.companyName}`
    : `${siteConfig.companyName} — ${siteConfig.companyTagline}`;

  const domain = siteConfig.productionDomain?.replace(/\/+$/, '');
  const canonicalUrl = domain ? `${domain}${path}` : '';

  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      {noIndex && <meta name="robots" content="noindex, nofollow" />}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      <meta property="og:site_name" content={siteConfig.companyName} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      {description && <meta name="twitter:description" content={description} />}
    </Helmet>
  );
}
