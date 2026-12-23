import Contact from '@/pages/Contact';

export const metadata = {
  title: 'Contact CalcZoon | Muhammad Qureshi',
  description: 'Contact CalcZoon developer Muhammad Qureshi for formula questions, bug reports, or calculator suggestions at calczy2025@gmail.com.',
  alternates: {
    canonical: 'https://calczoon.com/contact',
  },
  openGraph: {
    title: 'Contact CalcZoon | Muhammad Qureshi',
    description: 'Contact CalcZoon developer Muhammad Qureshi for formula questions, bug reports, or calculator suggestions at calczy2025@gmail.com.',
    url: 'https://calczoon.com/contact',
    type: 'website',
    siteName: 'CalcZoon',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact CalcZoon | Muhammad Qureshi',
    description: 'Contact CalcZoon developer Muhammad Qureshi for formula questions, bug reports, or calculator suggestions at calczy2025@gmail.com.',
    site: '@calczoon',
  },
};

export default function Page() {
  return <Contact />;
}
