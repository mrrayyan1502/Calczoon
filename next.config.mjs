import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    unoptimized: true,
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': path.resolve(__dirname, 'src'),
      '@/pages': path.resolve(__dirname, 'src/views'),
      'react-router-dom': path.resolve(__dirname, 'src/shims/react-router-dom.jsx'),
      'react-helmet': path.resolve(__dirname, 'src/shims/react-helmet.jsx'),
      'react-helmet-async': path.resolve(__dirname, 'src/shims/react-helmet.jsx'),
    };
    return config;
  },
  async redirects() {
    return [
      { source: '/partners', destination: '/about', permanent: true },
      // 25 Active Calculators -> Permanent 301 Redirect from Root to Category Canonical
      { source: '/bmi-calculator', destination: '/health/bmi-calculator', permanent: true },
      { source: '/tdee-calculator', destination: '/health/tdee-calculator', permanent: true },
      { source: '/macro-calculator', destination: '/health/macro-calculator', permanent: true },
      { source: '/body-fat-calculator', destination: '/health/body-fat-calculator', permanent: true },
      { source: '/calories-burned-calculator', destination: '/health/calories-burned-calculator', permanent: true },
      { source: '/water-intake-calculator', destination: '/health/water-intake-calculator', permanent: true },
      { source: '/pregnancy-due-date-calculator', destination: '/health/pregnancy-due-date-calculator', permanent: true },
      { source: '/mortgage-calculator', destination: '/financial/mortgage-calculator', permanent: true },
      { source: '/loan-calculator', destination: '/financial/loan-calculator', permanent: true },
      { source: '/compound-interest-calculator', destination: '/financial/compound-interest-calculator', permanent: true },
      { source: '/currency-converter', destination: '/financial/currency-converter', permanent: true },
      { source: '/savings-calculator', destination: '/financial/savings-calculator', permanent: true },
      { source: '/retirement-calculator', destination: '/financial/retirement-calculator', permanent: true },
      { source: '/sip-calculator', destination: '/financial/sip-calculator', permanent: true },
      { source: '/percentage-calculator', destination: '/math/percentage-calculator', permanent: true },
      { source: '/fraction-calculator', destination: '/math/fraction-calculator', permanent: true },
      { source: '/scientific-calculator', destination: '/math/scientific-calculator', permanent: true },
      { source: '/triangle-calculator', destination: '/math/triangle-calculator', permanent: true },
      { source: '/statistics-calculator', destination: '/math/statistics-calculator', permanent: true },
      { source: '/age-calculator', destination: '/lifestyle/age-calculator', permanent: true },
      { source: '/discount-calculator', destination: '/lifestyle/discount-calculator', permanent: true },
      { source: '/tip-calculator', destination: '/lifestyle/tip-calculator', permanent: true },
      { source: '/date-calculator', destination: '/lifestyle/date-calculator', permanent: true },
      { source: '/unit-converter', destination: '/lifestyle/unit-converter', permanent: true },
      { source: '/fuel-cost-calculator', destination: '/lifestyle/fuel-cost-calculator', permanent: true },
      // Duplicate Directory Consolidation
      { source: '/tools', destination: '/calculators', permanent: true },

      // 16 Removed Calculators -> Redirect to Category or Best Alternative
      {
        source: '/auto-loan-calculator',
        destination: '/financial/loan-calculator',
        permanent: true,
      },
      {
        source: '/financial/auto-loan-calculator',
        destination: '/financial/loan-calculator',
        permanent: true,
      },
      {
        source: '/mortgage-payoff-calculator',
        destination: '/financial/mortgage-calculator',
        permanent: true,
      },
      {
        source: '/financial/mortgage-payoff-calculator',
        destination: '/financial/mortgage-calculator',
        permanent: true,
      },
      {
        source: '/simple-interest-calculator',
        destination: '/financial/compound-interest-calculator',
        permanent: true,
      },
      {
        source: '/financial/simple-interest-calculator',
        destination: '/financial/compound-interest-calculator',
        permanent: true,
      },
      {
        source: '/debt-to-income-ratio-calculator',
        destination: '/financial-calculators',
        permanent: true,
      },
      {
        source: '/financial/debt-to-income-ratio-calculator',
        destination: '/financial-calculators',
        permanent: true,
      },
      {
        source: '/investment-roi-calculator',
        destination: '/financial-calculators',
        permanent: true,
      },
      {
        source: '/financial/investment-roi-calculator',
        destination: '/financial-calculators',
        permanent: true,
      },
      {
        source: '/salary-calculator',
        destination: '/financial-calculators',
        permanent: true,
      },
      {
        source: '/financial/salary-calculator',
        destination: '/financial-calculators',
        permanent: true,
      },
      {
        source: '/crypto-profit-calculator',
        destination: '/financial-calculators',
        permanent: true,
      },
      {
        source: '/financial/crypto-profit-calculator',
        destination: '/financial-calculators',
        permanent: true,
      },
      {
        source: '/freelancer-tax-calculator',
        destination: '/financial-calculators',
        permanent: true,
      },
      {
        source: '/financial/freelancer-tax-calculator',
        destination: '/financial-calculators',
        permanent: true,
      },
      {
        source: '/vat-calculator',
        destination: '/financial-calculators',
        permanent: true,
      },
      {
        source: '/financial/vat-calculator',
        destination: '/financial-calculators',
        permanent: true,
      },
      {
        source: '/ideal-weight-calculator',
        destination: '/health/bmi-calculator',
        permanent: true,
      },
      {
        source: '/health/ideal-weight-calculator',
        destination: '/health/bmi-calculator',
        permanent: true,
      },
      {
        source: '/weight-loss-calculator',
        destination: '/health/tdee-calculator',
        permanent: true,
      },
      {
        source: '/health/weight-loss-calculator',
        destination: '/health/tdee-calculator',
        permanent: true,
      },
      {
        source: '/exponent-calculator',
        destination: '/math/scientific-calculator',
        permanent: true,
      },
      {
        source: '/math/exponent-calculator',
        destination: '/math/scientific-calculator',
        permanent: true,
      },
      {
        source: '/gpa-calculator',
        destination: '/lifestyle-everyday-calculators',
        permanent: true,
      },
      {
        source: '/lifestyle/gpa-calculator',
        destination: '/lifestyle-everyday-calculators',
        permanent: true,
      },
      {
        source: '/concrete-calculator',
        destination: '/lifestyle-everyday-calculators',
        permanent: true,
      },
      {
        source: '/lifestyle/concrete-calculator',
        destination: '/lifestyle-everyday-calculators',
        permanent: true,
      },
      {
        source: '/sleep-calculator',
        destination: '/lifestyle-everyday-calculators',
        permanent: true,
      },
      {
        source: '/lifestyle/sleep-calculator',
        destination: '/lifestyle-everyday-calculators',
        permanent: true,
      },
      {
        source: '/time-zone-converter',
        destination: '/lifestyle-everyday-calculators',
        permanent: true,
      },
      {
        source: '/lifestyle/time-zone-converter',
        destination: '/lifestyle-everyday-calculators',
        permanent: true,
      },

      // Legacy Blog & Alias Redirects
      {
        source: '/blog/top-financial-calculators-2025',
        destination: '/blog/top-financial-calculators-for-financial-planning',
        permanent: true,
      },
      {
        source: '/math/triangle-area-calculator-with-steps',
        destination: '/math/triangle-calculator',
        permanent: true,
      },
      {
        source: '/health/vo2-max-calculator',
        destination: '/health-fitness-calculators',
        permanent: true,
      },
      {
        source: '/triangle',
        destination: '/math/triangle-calculator',
        permanent: true,
      },
      {
        source: '/percentage',
        destination: '/math/percentage-calculator',
        permanent: true,
      },
      {
        source: '/fraction',
        destination: '/math/fraction-calculator',
        permanent: true,
      },
      {
        source: '/mortgage',
        destination: '/financial/mortgage-calculator',
        permanent: true,
      },
      {
        source: '/statistics',
        destination: '/math/statistics-calculator',
        permanent: true,
      },
      {
        source: '/terms',
        destination: '/terms-of-service',
        permanent: true,
      },
      {
        source: '/terms-and-conditions',
        destination: '/terms-of-service',
        permanent: true,
      },
      {
        source: '/references',
        destination: '/scientific-references',
        permanent: true,
      },
      {
        source: '/community',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/testimonials',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/blog/20-free-online-calculators',
        destination: '/calculators',
        permanent: true,
      },
      // Category Root 301s -> Resolves 4 Soft 404s
      {
        source: '/health',
        destination: '/health-fitness-calculators',
        permanent: true,
      },
      {
        source: '/financial',
        destination: '/financial-calculators',
        permanent: true,
      },
      {
        source: '/math',
        destination: '/math-science-calculators',
        permanent: true,
      },
      {
        source: '/lifestyle',
        destination: '/lifestyle-everyday-calculators',
        permanent: true,
      },
      {
        source: '/math/area-of-triangle-with-3-sides-calculator',
        destination: '/math/triangle-calculator',
        permanent: true,
      },
      {
        source: '/tools/triangle-area-calculator',
        destination: '/math/triangle-calculator',
        permanent: true,
      },
      {
        source: '/health/tdee-calculator-for-weight-loss-female',
        destination: '/health/tdee-calculator',
        permanent: true,
      },
      {
        source: '/body-fat',
        destination: '/health/body-fat-calculator',
        permanent: true,
      },
      {
        source: '/math/triangle-area-calculator',
        destination: '/math/triangle-calculator',
        permanent: true,
      },
      {
        source: '/blog/how-to-use-macro-calculator-for-weight-loss',
        destination: '/blog/macro-calculator-guide',
        permanent: true,
      },
      {
        source: '/blog/how-to-use-tdee-calculator',
        destination: '/blog/tdee-calculator-guide',
        permanent: true,
      },
      {
        source: '/blog/what-is-bmi',
        destination: '/blog/understanding-bmi',
        permanent: true,
      },
      {
        source: '/blog/bmi-calculator-guide',
        destination: '/blog/understanding-bmi',
        permanent: true,
      },
      {
        source: '/blog/how-loan-calculator-saves-money',
        destination: '/blog/loan-calculator-guide',
        permanent: true,
      },
      {
        source: '/blog/how-to-calculate-compound-interest',
        destination: '/blog/compound-interest-guide',
        permanent: true,
      },
      {
        source: '/blog/what-is-body-fat-percentage',
        destination: '/blog/us-navy-body-fat-formula-accuracy',
        permanent: true,
      },
      {
        source: '/blog/how-to-save-on-mortgage',
        destination: '/blog/extra-mortgage-payment-interest-savings',
        permanent: true,
      },
      // Step 4B: 5 Merged Blog Guides -> Permanent 301 Redirects
      {
        source: '/blog/sip-calculator-guide',
        destination: '/blog/dollar-cost-averaging-vs-lump-sum-guide',
        permanent: true,
      },
      {
        source: '/blog/body-fat-percentage-guide',
        destination: '/blog/us-navy-body-fat-formula-accuracy',
        permanent: true,
      },
      {
        source: '/blog/mortgage-payoff-guide',
        destination: '/blog/extra-mortgage-payment-interest-savings',
        permanent: true,
      },
      {
        source: '/blog/calories-burned-guide',
        destination: '/blog/met-values-exercise-chart-guide',
        permanent: true,
      },
      {
        source: '/blog/pregnancy-health-guide',
        destination: '/blog/pregnancy-due-date-naegele-vs-ivf-guide',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
