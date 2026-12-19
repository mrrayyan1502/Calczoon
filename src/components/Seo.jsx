import React from 'react';
import { Helmet } from 'react-helmet-async';

const Seo = ({ title, description, canonicalUrl, schema, faqSchema, keywords, ogImage }) => {
  const fullTitle = title.includes('CalcZoon') || title.includes('Calczoon') ? title : `${title} | CalcZoon`;
  const finalOgImage = ogImage || "https://calczoon.com/calczoon-logo-full.png";
  
  // Safe Canonical URL logic
  const finalCanonicalUrl = canonicalUrl 
    ? (canonicalUrl.startsWith('http') ? canonicalUrl : `https://calczoon.com${canonicalUrl.startsWith('/') ? '' : '/'}${canonicalUrl}`) 
    : null;

  // In Next.js SSG, calculator pages already receive SoftwareApplication and FAQPage via getCalculatorSchemas() in their page routes.
  // Seo renders structured data for blog posts and articles, preventing duplication on calculator routes.
  const isCalculatorRoute = canonicalUrl && (
    canonicalUrl.startsWith('/health/') ||
    canonicalUrl.startsWith('/financial/') ||
    canonicalUrl.startsWith('/math/') ||
    canonicalUrl.startsWith('/lifestyle/')
  );

  let derivedFaqSchema = null;
  if (Array.isArray(faqSchema) && faqSchema.length > 0) {
    derivedFaqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqSchema.map(item => ({
        "@type": "Question",
        "name": item.question || item.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": item.answer || item.a
        }
      }))
    };
  }

  const rawSchemas = [];
  if (schema) {
    if (Array.isArray(schema)) rawSchemas.push(...schema);
    else rawSchemas.push(schema);
  }
  if (derivedFaqSchema) {
    const hasFaq = rawSchemas.some(s => s && s['@type'] === 'FAQPage');
    if (!hasFaq) rawSchemas.push(derivedFaqSchema);
  }

  const schemasToRender = isCalculatorRoute
    ? []
    : rawSchemas.filter(s => s && s['@context'] && s['@type']);

  return (
    <>
      <Helmet>
        <title>{fullTitle}</title>
        <meta name="description" content={description} />
        {keywords && <meta name="keywords" content={keywords.join(', ')} />}
        {finalCanonicalUrl && <link rel="canonical" href={finalCanonicalUrl} />}
        <meta property="og:title" content={fullTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        {finalCanonicalUrl && <meta property="og:url" content={finalCanonicalUrl} />}
        <meta property="og:image" content={finalOgImage} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={fullTitle} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={finalOgImage} />
      </Helmet>
      {schemasToRender.length > 0 && (
        schemasToRender.map((s, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
          />
        ))
      )}
    </>
  );
};

export default Seo;
