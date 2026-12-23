import Privacy from '@/pages/Privacy';

export const metadata = {
  title: 'Privacy Policy, Cookie Consent & Data Safety | CalcZoon',
  description: 'Read CalcZoon’s UK GDPR, EU GDPR, and US CCPA Privacy Policy. Learn about client-side privacy, Google Analytics consent, and Google AdSense DART cookie opt-outs.',
  alternates: {
    canonical: 'https://calczoon.com/privacy',
  },
  openGraph: {
    title: 'Privacy Policy, Cookie Consent & Data Safety | CalcZoon',
    description: 'Read CalcZoon’s UK GDPR, EU GDPR, and US CCPA Privacy Policy. Learn about client-side privacy, Google Analytics consent, and Google AdSense DART cookie opt-outs.',
    url: 'https://calczoon.com/privacy',
    type: 'website',
    siteName: 'CalcZoon',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Privacy Policy, Cookie Consent & Data Safety | CalcZoon',
    description: 'Read CalcZoon’s UK GDPR, EU GDPR, and US CCPA Privacy Policy. Learn about client-side privacy, Google Analytics consent, and Google AdSense DART cookie opt-outs.',
    site: '@calczoon',
  },
};

export default function Page() {
  return <Privacy />;
}
