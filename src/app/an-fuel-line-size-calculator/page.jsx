import { AnFuelLineCalculator } from '@/views/calculators/other/AnTools';

export const metadata = {
  title: 'AN Fuel Line Size Calculator: HP to Feed & Return Size',
  description: 'Work out AN fuel line size from horsepower and fuel type (petrol, E85, diesel), with flow in gal/hr and L/hr plus a 25% safety margin. Free, no sign-up.',
  alternates: { canonical: 'https://calczoon.com/an-fuel-line-size-calculator' },
  openGraph: {
    title: 'AN Fuel Line Size Calculator: HP to Feed & Return Size',
    description: 'Work out AN fuel line size from horsepower and fuel type (petrol, E85, diesel), with flow in gal/hr and L/hr plus a 25% safety margin. Free, no sign-up.',
    url: 'https://calczoon.com/an-fuel-line-size-calculator',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: 'AN Fuel Line Size Calculator: HP to Feed & Return Size', description: 'Work out AN fuel line size from horsepower and fuel type (petrol, E85, diesel), with flow in gal/hr and L/hr plus a 25% safety margin. Free, no sign-up.' },
};

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'AN Fuel Line Size Calculator: HP to Feed & Return Size',
  url: 'https://calczoon.com/an-fuel-line-size-calculator',
  applicationCategory: 'UtilityApplication',
  operatingSystem: 'All',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <AnFuelLineCalculator />
    </>
  );
}
