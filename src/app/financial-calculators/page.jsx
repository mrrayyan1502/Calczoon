import FinancialCalculators from '@/pages/calculators/FinancialCalculators';

export const metadata = {
  title: 'Free Financial Calculators for US & UK Loans | CalcZoon',
  description: 'Compare 7 free financial calculators for mortgages, APR loans, compound interest, savings, retirement, currency rates, and monthly DCA investing.',
  alternates: {
    canonical: 'https://calczoon.com/financial-calculators',
  },
  openGraph: {
    title: 'Free Financial Calculators for US & UK Loans | CalcZoon',
    description: 'Compare 7 free financial calculators for mortgages, APR loans, compound interest, savings, retirement, currency rates, and monthly DCA investing.',
    url: 'https://calczoon.com/financial-calculators',
    type: 'website',
    siteName: 'CalcZoon',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Financial Calculators for US & UK Loans | CalcZoon',
    description: 'Compare 7 free financial calculators for mortgages, APR loans, compound interest, savings, retirement, currency rates, and monthly DCA investing.',
    site: '@calczoon',
  },
};

export default function Page() {
  return <FinancialCalculators />;
}
