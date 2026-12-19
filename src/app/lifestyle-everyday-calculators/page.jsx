import LifestyleCalculators from '@/pages/calculators/LifestyleCalculators';

export const metadata = {
  title: 'Lifestyle & Everyday Calculators - CalcZoon',
  description: 'Free online lifestyle and everyday calculators for chronological age, retail discounts, restaurant tips, date duration, unit conversions, and fuel costs.',
  alternates: {
    canonical: 'https://calczoon.com/lifestyle-everyday-calculators',
  },
};

export default function Page() {
  return <LifestyleCalculators />;
}
