import Sitemap from '@/pages/Sitemap';

export const metadata = {
  title: 'HTML Sitemap: All 25 Calculators & Blog Guides | CalcZoon',
  description: 'Complete HTML sitemap directory for CalcZoon. Browse all 25 free online calculators, category hubs, scientific references, and in-depth blog guides.',
  alternates: {
    canonical: 'https://calczoon.com/sitemap',
  },
  openGraph: {
    title: 'HTML Sitemap: All 25 Calculators & Blog Guides | CalcZoon',
    description: 'Complete HTML sitemap directory for CalcZoon. Browse all 25 free online calculators, category hubs, scientific references, and in-depth blog guides.',
    url: 'https://calczoon.com/sitemap',
    type: 'website',
    siteName: 'CalcZoon',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HTML Sitemap: All 25 Calculators & Blog Guides | CalcZoon',
    description: 'Complete HTML sitemap directory for CalcZoon. Browse all 25 free online calculators, category hubs, scientific references, and in-depth blog guides.',
    site: '@calczoon',
  },
};

export default function Page() {
  return <Sitemap />;
}
