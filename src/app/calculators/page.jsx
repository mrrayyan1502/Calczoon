import Calculators from '@/pages/Calculators';

export const metadata = {
  title: 'All 25 Free Online Calculators by Category | CalcZoon',
  description: 'Browse all 25 CalcZoon calculators across finance, health, math, and everyday planning. View transparent formulas, worked examples, and benchmarks.',
  alternates: {
    canonical: 'https://calczoon.com/calculators',
  },
  openGraph: {
    title: 'All 25 Free Online Calculators by Category | CalcZoon',
    description: 'Browse all 25 CalcZoon calculators across finance, health, math, and everyday planning. View transparent formulas, worked examples, and benchmarks.',
    url: 'https://calczoon.com/calculators',
    type: 'website',
    siteName: 'CalcZoon',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'All 25 Free Online Calculators by Category | CalcZoon',
    description: 'Browse all 25 CalcZoon calculators across finance, health, math, and everyday planning. View transparent formulas, worked examples, and benchmarks.',
    site: '@calczoon',
  },
};

export default function Page() {
  return <Calculators />;
}
