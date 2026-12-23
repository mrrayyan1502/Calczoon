import Disclaimer from '@/pages/Disclaimer';

export const metadata = {
  title: 'Financial, Medical & Mathematical Disclaimer | CalcZoon',
  description: 'Important disclaimer for CalcZoon.com. Our calculators provide educational estimates and are not a substitute for certified financial, medical, or legal advice.',
  alternates: {
    canonical: 'https://calczoon.com/disclaimer',
  },
  openGraph: {
    title: 'Financial, Medical & Mathematical Disclaimer | CalcZoon',
    description: 'Important disclaimer for CalcZoon.com. Our calculators provide educational estimates and are not a substitute for certified financial, medical, or legal advice.',
    url: 'https://calczoon.com/disclaimer',
    type: 'website',
    siteName: 'CalcZoon',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Financial, Medical & Mathematical Disclaimer | CalcZoon',
    description: 'Important disclaimer for CalcZoon.com. Our calculators provide educational estimates and are not a substitute for certified financial, medical, or legal advice.',
    site: '@calczoon',
  },
};

export default function Page() {
  return <Disclaimer />;
}
