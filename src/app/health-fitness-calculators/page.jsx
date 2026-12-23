import HealthCalculators from '@/pages/calculators/HealthCalculators';

export const metadata = {
  title: 'Health & Fitness Calculators: BMI, TDEE & Macro Tools',
  description: 'Estimate BMI, TDEE, daily macros, U.S. Navy body fat, exercise calorie burn, water intake, and pregnancy due dates using published equations.',
  alternates: {
    canonical: 'https://calczoon.com/health-fitness-calculators',
  },
  openGraph: {
    title: 'Health & Fitness Calculators: BMI, TDEE & Macro Tools',
    description: 'Estimate BMI, TDEE, daily macros, U.S. Navy body fat, exercise calorie burn, water intake, and pregnancy due dates using published equations.',
    url: 'https://calczoon.com/health-fitness-calculators',
    type: 'website',
    siteName: 'CalcZoon',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Health & Fitness Calculators: BMI, TDEE & Macro Tools',
    description: 'Estimate BMI, TDEE, daily macros, U.S. Navy body fat, exercise calorie burn, water intake, and pregnancy due dates using published equations.',
    site: '@calczoon',
  },
};

export default function Page() {
  return <HealthCalculators />;
}
