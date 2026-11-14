import { notFound, permanentRedirect } from 'next/navigation';
import { allCalculators } from '@/data/calculatorRegistry';

export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }) {
  const calc = allCalculators[params.slug];
  if (!calc) {
    return {
      title: 'Calculator Not Found | CalcZoon',
      description: 'The requested online calculator could not be found.',
    };
  }

  return {
    title: `${calc.title} | CalcZoon`,
    description: calc.description,
    alternates: {
      canonical: calc.canonicalUrl,
    },
    openGraph: {
      title: calc.title,
      description: calc.description,
      url: calc.canonicalUrl,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: calc.title,
      description: calc.description,
    },
  };
}

export default function DirectCalculatorPage({ params }) {
  const calc = allCalculators[params.slug];
  if (!calc) {
    notFound();
  }

  permanentRedirect(calc.canonicalUrl);
}
