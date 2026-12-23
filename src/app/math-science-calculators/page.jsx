import MathCalculators from '@/pages/calculators/MathCalculators';

export const metadata = {
  title: 'Free Math & Science Calculators: Trig, Stats & More',
  description: 'Solve trigonometry, logarithms, percentages, fractions, triangle geometry, and sample or population standard deviation online with step-by-step math.',
  alternates: {
    canonical: 'https://calczoon.com/math-science-calculators',
  },
  openGraph: {
    title: 'Free Math & Science Calculators: Trig, Stats & More',
    description: 'Solve trigonometry, logarithms, percentages, fractions, triangle geometry, and sample or population standard deviation online with step-by-step math.',
    url: 'https://calczoon.com/math-science-calculators',
    type: 'website',
    siteName: 'CalcZoon',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Math & Science Calculators: Trig, Stats & More',
    description: 'Solve trigonometry, logarithms, percentages, fractions, triangle geometry, and sample or population standard deviation online with step-by-step math.',
    site: '@calczoon',
  },
};

export default function Page() {
  return <MathCalculators />;
}
