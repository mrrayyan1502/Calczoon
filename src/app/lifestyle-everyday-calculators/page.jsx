import LifestyleCalculators from '@/pages/calculators/LifestyleCalculators';

export const metadata = {
  title: 'Everyday Calculators: Tip, Discount, Age & Fuel Tools',
  description: 'Calculate exact chronological age, stacked store discounts, restaurant tips, date intervals, NIST unit conversions, and road trip fuel costs.',
  alternates: {
    canonical: 'https://calczoon.com/lifestyle-everyday-calculators',
  },
};

export default function Page() {
  return <LifestyleCalculators />;
}
