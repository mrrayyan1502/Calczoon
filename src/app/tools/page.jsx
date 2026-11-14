import { permanentRedirect } from 'next/navigation';

export const metadata = {
  title: 'Calculators Directory | CalcZoon',
  robots: {
    index: false,
    follow: true,
  },
};

export default function Page() {
  permanentRedirect('/calculators');
}
