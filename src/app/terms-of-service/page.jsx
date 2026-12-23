import TermsAndConditions from '@/pages/TermsAndConditions';

export const metadata = {
  title: 'Terms of Service & Website Usage Conditions | CalcZoon',
  description: 'Review the Terms of Service for CalcZoon. Learn about website usage, intellectual property, user responsibilities, and disclaimers of warranty.',
  alternates: {
    canonical: 'https://calczoon.com/terms-of-service',
  },
  openGraph: {
    title: 'Terms of Service & Website Usage Conditions | CalcZoon',
    description: 'Review the Terms of Service for CalcZoon. Learn about website usage, intellectual property, user responsibilities, and disclaimers of warranty.',
    url: 'https://calczoon.com/terms-of-service',
    type: 'website',
    siteName: 'CalcZoon',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Terms of Service & Website Usage Conditions | CalcZoon',
    description: 'Review the Terms of Service for CalcZoon. Learn about website usage, intellectual property, user responsibilities, and disclaimers of warranty.',
    site: '@calczoon',
  },
};

export default function Page() {
  return <TermsAndConditions />;
}
