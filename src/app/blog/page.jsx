import Blog from '@/pages/Blog';

export const metadata = {
  title: 'CalcZoon Guides: Finance, Health & Math Formula Notes',
  description: 'Read 24 practical guides explaining US & UK mortgage math, 2026 retirement and ISA limits, BMR equations, unit conversions, and statistical formulas.',
  alternates: {
    canonical: 'https://calczoon.com/blog',
  },
  openGraph: {
    title: 'CalcZoon Guides: Finance, Health & Math Formula Notes',
    description: 'Read 24 practical guides explaining US & UK mortgage math, 2026 retirement and ISA limits, BMR equations, unit conversions, and statistical formulas.',
    url: 'https://calczoon.com/blog',
    type: 'website',
    siteName: 'CalcZoon',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CalcZoon Guides: Finance, Health & Math Formula Notes',
    description: 'Read 24 practical guides explaining US & UK mortgage math, 2026 retirement and ISA limits, BMR equations, unit conversions, and statistical formulas.',
    site: '@calczoon',
  },
};

export default function Page() {
  return <Blog />;
}
