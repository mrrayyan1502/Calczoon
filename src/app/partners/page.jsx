import Partners from '@/pages/Partners';

export const metadata = {
  title: 'Partners & Resources - CalcZoon',
  description: 'How to contact CalcZoon about educational use, corrections, and technical integration inquiries.',
  robots: { index: false, follow: true },
  alternates: {
    canonical: 'https://calczoon.com/partners',
  },
};

export default function Page() {
  return <Partners />;
}
