import '@/index.css';
import { Inter } from 'next/font/google';
import ClientLayout from '@/components/ClientLayout';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://calczoon.com'),
  title: {
    default: 'CalcZoon – Free Online Calculators for Math, Finance, Health & More',
    template: '%s',
  },
  description: 'Free online calculators for finance, health, math, and everyday calculations. Fast, accurate results with step-by-step formulas and solved examples.',
  verification: {
    google: 'fyUYtNajmnEhD5FPSAg51k8jwv_ezuSKcqopR6rFi70',
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
  openGraph: {
    siteName: 'CalcZoon',
    type: 'website',
    images: [
      {
        url: 'https://calczoon.com/calczoon-logo-full.png',
        width: 1200,
        height: 630,
        alt: 'CalcZoon Free Online Calculators',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@calczoon',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0f172a',
};

const orgSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://calczoon.com/#organization',
      name: 'CalcZoon',
      url: 'https://calczoon.com',
      logo: {
        '@type': 'ImageObject',
        '@id': 'https://calczoon.com/#logo',
        url: 'https://calczoon.com/calczoon-logo-full.png',
        contentUrl: 'https://calczoon.com/calczoon-logo-full.png',
        caption: 'CalcZoon',
      },
      description: 'CalcZoon provides free online calculators for finance, mathematics, health, fitness and everyday tasks.',
    },
    {
      '@type': 'WebSite',
      '@id': 'https://calczoon.com/#website',
      url: 'https://calczoon.com',
      name: 'CalcZoon',
      description: 'Free online calculators for finance, mathematics, health, fitness and everyday calculations.',
      publisher: {
        '@id': 'https://calczoon.com/#organization',
      },
      inLanguage: 'en',
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.className}>
      <head>
        <meta name="version" content="v2.0-nextjs-ssg" />
        <meta name="google-adsense-account" content="ca-pub-1668581059091583" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
      </head>
      <body className={inter.className}>
        {/* Google Analytics (G-8S1TR6NVS5) is loaded after user consent via CookieConsent */}
        {/* Google AdSense: Inactive during review to guarantee pristine Core Web Vitals and zero ad requests */}

        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
