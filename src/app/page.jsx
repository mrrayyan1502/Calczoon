import Home from '@/pages/Home';

export const metadata = {
  title: 'Free Online Calculators: Finance, Health & Math | CalcZoon',
  description: 'Use 25 free online calculators for US & UK finance, health, math, and everyday planning with formulas, worked examples, and client-side privacy.',
  alternates: {
    canonical: 'https://calczoon.com',
  },
  openGraph: {
    title: 'CalcZoon: Free Online Calculators for Finance & Health',
    description: 'Free, fast online calculators for finance, health, fitness, math, and everyday planning. Transparent mathematical formulas and scientific references.',
    url: 'https://calczoon.com',
    type: 'website',
    siteName: 'CalcZoon',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CalcZoon: Free Online Calculators for Finance & Health',
    description: 'Free, fast online calculators for finance, health, fitness, math, and everyday planning. Transparent mathematical formulas and scientific references.',
    site: '@calczoon',
  },
};

export default function Page() {
  return <Home />;
}
