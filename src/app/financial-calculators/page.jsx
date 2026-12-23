import FinancialCalculators from '@/pages/calculators/FinancialCalculators';

export const metadata = {
  title: 'Free Financial Calculators for US & UK Loans | CalcZoon',
  description: 'Compare 7 free financial calculators for mortgages, APR loans, compound interest, savings, retirement, currency rates, and monthly DCA investing.',
  alternates: {
    canonical: 'https://calczoon.com/financial-calculators',
  },
};

export default function Page() {
  return <FinancialCalculators />;
}
