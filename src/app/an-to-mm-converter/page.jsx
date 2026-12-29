import { AnToMmConverter } from '@/views/calculators/other/AnTools';

export const metadata = {
  title: 'AN Fitting Size Chart: 6AN = 9.53mm, Threads & Hose ID',
  description: 'AN to mm converter and full AN fitting size chart: 6AN = 9.53mm, 8AN = 12.70mm, thread sizes, hose ID and a thread identifier. Free, no sign-up.',
  alternates: { canonical: 'https://calczoon.com/an-to-mm-converter' },
  openGraph: {
    title: 'AN Fitting Size Chart: 6AN = 9.53mm, Threads & Hose ID',
    description: 'AN to mm converter and full AN fitting size chart: 6AN = 9.53mm, 8AN = 12.70mm, thread sizes, hose ID and a thread identifier. Free, no sign-up.',
    url: 'https://calczoon.com/an-to-mm-converter',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: 'AN Fitting Size Chart: 6AN = 9.53mm, Threads & Hose ID', description: 'AN to mm converter and full AN fitting size chart: 6AN = 9.53mm, 8AN = 12.70mm, thread sizes, hose ID and a thread identifier. Free, no sign-up.' },
};

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'AN Fitting Size Chart: 6AN = 9.53mm, Threads & Hose ID',
  url: 'https://calczoon.com/an-to-mm-converter',
  applicationCategory: 'UtilityApplication',
  operatingSystem: 'All',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <AnToMmConverter />
    </>
  );
}
