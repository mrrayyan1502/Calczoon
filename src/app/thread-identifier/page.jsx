import { ThreadIdentifier } from '@/views/calculators/other/AnTools';

export const metadata = {
  title: 'Thread Identifier: Measured OD + Pitch to Thread Size',
  description: 'Identify AN/JIC, UNC and metric threads from a measured outside diameter and pitch or TPI. Free thread identifier, no sign-up.',
  alternates: { canonical: 'https://calczoon.com/thread-identifier' },
  openGraph: {
    title: 'Thread Identifier: Measured OD + Pitch to Thread Size',
    description: 'Identify AN/JIC, UNC and metric threads from a measured outside diameter and pitch or TPI. Free thread identifier, no sign-up.',
    url: 'https://calczoon.com/thread-identifier',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: 'Thread Identifier: Measured OD + Pitch to Thread Size', description: 'Identify AN/JIC, UNC and metric threads from a measured outside diameter and pitch or TPI. Free thread identifier, no sign-up.' },
};

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Thread Identifier: Measured OD + Pitch to Thread Size',
  url: 'https://calczoon.com/thread-identifier',
  applicationCategory: 'UtilityApplication',
  operatingSystem: 'All',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ThreadIdentifier />
    </>
  );
}
