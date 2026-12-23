import About from '@/pages/About';

export const metadata = {
  title: 'About CalcZoon - Mission, Formula Verification & Standards',
  description: 'Discover who runs CalcZoon, our automated unit test suite, and our commitment to free, private online calculators for US and UK users.',
  alternates: {
    canonical: 'https://calczoon.com/about',
  },
  openGraph: {
    title: 'About CalcZoon - Mission, Formula Verification & Standards',
    description: 'Discover who runs CalcZoon, our automated unit test suite, and our commitment to free, private online calculators for US and UK users.',
    url: 'https://calczoon.com/about',
    type: 'website',
    siteName: 'CalcZoon',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About CalcZoon - Mission, Formula Verification & Standards',
    description: 'Discover who runs CalcZoon, our automated unit test suite, and our commitment to free, private online calculators for US and UK users.',
    site: '@calczoon',
  },
};

export default function Page() {
  return <About />;
}
