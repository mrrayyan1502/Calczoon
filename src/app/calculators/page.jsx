import Calculators from '@/pages/Calculators';

export const metadata = {
  title: 'All 28 Free Online Calculators & Tools | CalcZoon',
  description: 'Browse all 28 free CalcZoon calculators and tools across finance, health, math, everyday planning and AN fittings, with formulas and examples.',
  alternates: {
    canonical: 'https://calczoon.com/calculators',
  },
  openGraph: {
    title: 'All 28 Free Online Calculators & Tools | CalcZoon',
    description: 'Browse all 28 free CalcZoon calculators and tools across finance, health, math, everyday planning and AN fittings, with formulas and examples.',
    url: 'https://calczoon.com/calculators',
    type: 'website',
    siteName: 'CalcZoon',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'All 28 Free Online Calculators & Tools | CalcZoon',
    description: 'Browse all 28 free CalcZoon calculators and tools across finance, health, math, everyday planning and AN fittings, with formulas and examples.',
    site: '@calczoon',
  },
};

export default function Page() {
  return <Calculators />;
}
