import History from '@/pages/History';

export const metadata = {
  title: 'Calculation History - CalcZoon',
  description: 'View your past calculations saved locally in your browser. CalcZoon stores calculation history on your device without server-side tracking.',
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: 'https://calczoon.com/history',
  },
};

export default function Page() {
  return <History />;
}
