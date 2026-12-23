import MathCalculators from '@/pages/calculators/MathCalculators';

export const metadata = {
  title: 'Free Math & Science Calculators: Trig, Stats & More',
  description: 'Solve trigonometry, logarithms, percentages, fractions, triangle geometry, and sample or population standard deviation online with step-by-step math.',
  alternates: {
    canonical: 'https://calczoon.com/math-science-calculators',
  },
};

export default function Page() {
  return <MathCalculators />;
}
