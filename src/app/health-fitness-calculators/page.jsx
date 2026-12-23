import HealthCalculators from '@/pages/calculators/HealthCalculators';

export const metadata = {
  title: 'Health & Fitness Calculators: BMI, TDEE & Macro Tools',
  description: 'Estimate BMI, TDEE, daily macros, U.S. Navy body fat, exercise calorie burn, water intake, and pregnancy due dates using published equations.',
  alternates: {
    canonical: 'https://calczoon.com/health-fitness-calculators',
  },
};

export default function Page() {
  return <HealthCalculators />;
}
