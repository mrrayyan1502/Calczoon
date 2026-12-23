import ScientificReferences from '@/pages/ScientificReferences';

export const metadata = {
  title: 'Scientific References & Formulas - CalcZoon',
  description: 'Evidence-based documentation, published clinical citations, and mathematical formulas powering CalcZoon calculators.',
  alternates: {
    canonical: 'https://calczoon.com/scientific-references',
  },
  openGraph: {
    title: 'Scientific References & Formulas - CalcZoon',
    description: 'Evidence-based documentation, published clinical citations, and mathematical formulas powering CalcZoon calculators.',
    url: 'https://calczoon.com/scientific-references',
    type: 'website',
    siteName: 'CalcZoon',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Scientific References & Formulas - CalcZoon',
    description: 'Evidence-based documentation, published clinical citations, and mathematical formulas powering CalcZoon calculators.',
    site: '@calczoon',
  },
};

export default function Page() {
  return <ScientificReferences />;
}
