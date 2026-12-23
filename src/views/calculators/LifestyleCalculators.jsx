'use client';

import React from 'react';
import Seo from '@/components/Seo';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, ArrowRight, ShieldCheck, BookOpen } from 'lucide-react';
import Faq from '@/components/Faq';

const lifestyleCalculators = [
  {
    name: 'Age Calculator',
    description:
      'Calculate exact chronological age in years, months, weeks, days, hours, and minutes, including leap-year adjustments and next-birthday countdowns.',
    path: '/lifestyle/age-calculator',
  },
  {
    name: 'Discount & Sales Calculator',
    description:
      'Calculate single or double-stacked promotional percentage discounts, coupon savings, and final checkout receipts with US sales tax or UK VAT.',
    path: '/lifestyle/discount-calculator',
  },
  {
    name: 'Tip & Bill Split Calculator',
    description:
      'Compute pre-tax or post-tax US restaurant gratuity or UK discretionary service charges and split dining bills evenly across groups.',
    path: '/lifestyle/tip-calculator',
  },
  {
    name: 'Date Duration Calculator',
    description:
      'Count exact calendar days, weeks, and working business days between two dates, or add and subtract days from a contract deadline.',
    path: '/lifestyle/date-calculator',
  },
  {
    name: 'Unit Measurement Converter',
    description:
      'Convert length, weight/mass, liquid volume, area, and temperature across Metric (SI), US Customary, and UK Imperial systems using NIST constants.',
    path: '/lifestyle/unit-converter',
  },
  {
    name: 'Fuel Cost Trip Calculator',
    description:
      'Estimate road trip gasoline or petrol expenses, total fuel consumption, and per-passenger cost splits across US MPG, UK MPG, and L/100km.',
    path: '/lifestyle/fuel-cost-calculator',
  },
];

const lifestyleGuides = [
  { title: 'UK MPG vs. US MPG & Fuel Cost Conversion Guide', path: '/blog/uk-mpg-vs-us-mpg-fuel-cost-guide' },
  { title: 'US Tipping Etiquette vs. UK Service Charge Math', path: '/blog/us-tipping-vs-uk-service-charge-guide' },
  { title: 'How Age Is Calculated: Calendrical Math & Leap Years', path: '/lifestyle/age-calculator' },
  { title: 'Stacked Discounts: How to Calculate Real Sale Savings', path: '/lifestyle/discount-calculator' },
  { title: 'How to Calculate Trip Fuel Costs: MPG, Distance & Gas', path: '/blog/uk-mpg-vs-us-mpg-fuel-cost-guide' },
];

const lifestyleFaqs = [
  {
    question: 'Why do stacked retail discounts (e.g., 20% off plus an extra 15% off) not add up to 35% off?',
    answer:
      'Sequential retail discounts apply multiplicatively rather than additively. The first 20% markdown reduces a $100 (£100) item to $80 (£80). The second 15% coupon is then calculated on the reduced $80 (£80) subtotal—saving $12 (£12), not $15 (£15)—for a final price of $68 (£68). The effective combined discount is 1 − [(1 − 0.20) × (1 − 0.15)] = 32%, not 35%.',
  },
  {
    question: 'Should restaurant tips be calculated on the pre-tax subtotal or the post-tax total?',
    answer:
      'US consumer etiquette standards (such as the Emily Post Institute) specify that gratuity should be calculated on the pre-tax food and beverage subtotal, before state or local sales tax is added. In the UK, where a 10% to 12.5% discretionary service charge is often included on VAT-inclusive bills, our Tip & Bill Split Calculator lets you compare pre-tax and post-tax tipping and divide the final bill cleanly per person.',
  },
  {
    question: 'What is the difference between US Customary and UK Imperial fluid ounces, pints, and gallons?',
    answer:
      'While US and UK linear and mass units (inches, feet, miles, pounds) are identical under the 1959 International Yard and Pound Agreement, liquid volume units differ significantly. A US fluid ounce is 29.5735 mL (with 16 fl oz in a US pint = 473.18 mL and 3.7854 L in a US gallon), whereas a UK Imperial fluid ounce is 28.4131 mL (with 20 fl oz in a UK Imperial pint = 568.26 mL and 4.5461 L in a UK gallon—about 20% larger).',
  },
  {
    question: 'How does the Date Duration Calculator count business days versus calendar days?',
    answer:
      'Calendar day duration counts every elapsed 24-hour day between the start date and end date, including Saturdays, Sundays, and leap days (February 29). Business day mode automatically excludes weekend days (Saturdays and Sundays) and allows optional holiday deductions to compute exact working-day intervals for US/UK legal notice periods, escrow closings, and shipping SLAs.',
  },
  {
    question: 'How do I estimate road trip fuel costs across US MPG, UK MPG, and L/100km?',
    answer:
      'Our Fuel Cost Calculator divides total trip distance by your vehicle’s fuel efficiency and multiplies by the local price per gallon or liter: Total Cost = (Distance / MPG) × Price per Gallon. When comparing US and UK vehicles, remember that a UK Imperial gallon (4.546 L) is 20.09% larger than a US gallon (3.785 L), so 40 MPG (US) equals approximately 48 MPG (UK) or 5.88 L/100km.',
  },
];

const LifestyleCalculators = () => {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: lifestyleFaqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <Seo
        title="Lifestyle & Everyday Calculators: Age, Dates, Tips & Units | CalcZoon"
        description="Simplify everyday planning with CalcZoon's 6 free lifestyle calculators for chronological age, stacked shopping discounts, restaurant tip splitting, business days, NIST unit conversions, and fuel costs."
        canonicalUrl="/lifestyle-everyday-calculators"
        schema={faqSchema}
      />
      <div className="container mx-auto px-4 py-12 max-w-7xl space-y-16">
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl mb-6 shadow-lg">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Lifestyle &amp; Everyday Calculators
          </h1>

          {/* 40-60 Word Direct Answer Block */}
          <div className="bg-slate-900/70 border-l-4 border-amber-400 p-5 rounded-r-2xl text-left shadow-lg">
            <p className="text-sm md:text-base text-slate-200 leading-relaxed">
              <strong>Direct Summary:</strong> CalcZoon&apos;s <strong>Lifestyle &amp; Everyday Calculators Hub</strong> brings together 6 precision utilities for US and UK daily consumer arithmetic, travel budgeting, and calendrical scheduling: exact Gregorian age calculation, double-stacked retail discount and sales tax analysis, restaurant tip and service-charge splitting, working business-day intervals, NIST SP 811 unit conversions, and US/UK road-trip fuel cost estimation.
            </p>
          </div>
        </motion.div>

        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
            Available Lifestyle &amp; Everyday Calculators (6 Active Tools)
          </h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {lifestyleCalculators.map((calc, index) => (
              <motion.div
                key={calc.path}
                initial={{ opacity: 1, y: 0 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Link to={calc.path} className="block h-full">
                  <Card className="bg-slate-800/40 border-slate-700/50 h-full hover:bg-slate-800 hover:border-amber-500/50 transition-all duration-300 group flex flex-col justify-between p-6 rounded-2xl shadow-xl">
                    <div>
                      <CardHeader className="p-0 mb-4">
                        <CardTitle className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors flex items-center justify-between">
                          <span>{calc.name}</span>
                          <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-amber-400 group-hover:translate-x-1 transition-all" />
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-0">
                        <p className="text-sm text-slate-300 leading-relaxed">{calc.description}</p>
                      </CardContent>
                    </div>
                    <div className="mt-6 pt-4 border-t border-slate-700/40 text-xs font-semibold text-amber-400 flex items-center justify-between">
                      <span>Use Calculator</span>
                      <span>&rarr;</span>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          
      <section aria-label="Lifestyle Calculators Overview" className="mt-12 p-8 bg-slate-900/60 border border-slate-700/80 rounded-2xl space-y-5 text-slate-300 leading-relaxed max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-white">Everyday Lifestyle, Travel &amp; Unit Conversion Calculators</h2>
        <p>
          Everyday math shouldn't slow you down—especially when US Customary and UK Imperial units collide, or when you're splitting a dinner bill or planning a road trip. CalcZoon's Lifestyle &amp; Everyday Calculators are designed for speed, clarity, and cross-Atlantic accuracy in both USD ($) and GBP (£).
        </p>
        <h3 className="text-xl font-semibold text-white">Travel, Fuel Costs &amp; Tipping Etiquette</h3>
        <p>
          Planning a road trip? Our <a href="/lifestyle/fuel-cost-calculator" className="text-sky-400 hover:underline">Fuel Cost Calculator</a> estimates total fuel required and trip cost per passenger. Crucially, it accounts for the difference between a US gallon (3.785 liters) and a UK Imperial gallon (4.546 liters)—a 20% volume difference that frequently trips up drivers comparing US MPG and UK MPG ratings. When dining out, our <a href="/lifestyle/tip-calculator" className="text-sky-400 hover:underline">Tip Calculator</a> lets you calculate pre-tax or post-tax US gratuities (typically 15%–22%) or verify UK discretionary service charges (commonly 12.5%) and split totals evenly across any group size.
        </p>
        <h3 className="text-xl font-semibold text-white">Shopping Discounts, Dates, Age &amp; NIST Unit Conversions</h3>
        <p>
          Our <a href="/lifestyle/discount-calculator" className="text-sky-400 hover:underline">Discount Calculator</a> computes exact sale prices, stacked percentage-off promotions, and US sales tax or UK VAT adjustments in seconds. Need to count business days for a project deadline or calculate exact chronological age? Our <a href="/lifestyle/date-calculator" className="text-sky-400 hover:underline">Date Calculator</a> and <a href="/lifestyle/age-calculator" className="text-sky-400 hover:underline">Age Calculator</a> handle varying month lengths and leap years automatically. Finally, our <a href="/lifestyle/unit-converter" className="text-sky-400 hover:underline">Unit Converter</a> translates length, weight, volume, temperature, and speed using exact NIST Special Publication 811 conversion factors.
        </p>
      </section>
</motion.div>
        </section>

        {/* Static Lifestyle Calculator Comparison Table */}
        <section className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 md:p-10 space-y-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
              Everyday Utility Selection &amp; Formula Comparison Matrix
            </h2>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              Use the reference matrix below to match your daily consumer, travel, or scheduling task to the appropriate calculator and its exact mathematical rule.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-700 bg-slate-800/70 text-white">
                  <th className="p-3.5 font-bold">Calculator</th>
                  <th className="p-3.5 font-bold">Core Mathematical Rule / Standard</th>
                  <th className="p-3.5 font-bold">Key Inputs</th>
                  <th className="p-3.5 font-bold">Primary Output &amp; Practical Use</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                <tr className="hover:bg-slate-800/30">
                  <td className="p-3.5 font-semibold text-amber-400">
                    <Link to="/lifestyle/age-calculator" className="hover:underline">Age Calculator</Link>
                  </td>
                  <td className="p-3.5">Gregorian Leap-Year Calendar Arithmetic (365.2425 d/yr)</td>
                  <td className="p-3.5">Date of birth &amp; target comparison date</td>
                  <td className="p-3.5">Exact years, months, days, total hours &amp; next birthday</td>
                </tr>
                <tr className="hover:bg-slate-800/30">
                  <td className="p-3.5 font-semibold text-amber-400">
                    <Link to="/lifestyle/discount-calculator" className="hover:underline">Discount Calculator</Link>
                  </td>
                  <td className="p-3.5 font-mono text-xs">Net = P &times; (1 &minus; d1) &times; (1 &minus; d2) &times; (1 + Tax)</td>
                  <td className="p-3.5">Original price, % discount(s), extra coupon, sales tax/VAT</td>
                  <td className="p-3.5">Final checkout price, total savings &amp; effective % off</td>
                </tr>
                <tr className="hover:bg-slate-800/30">
                  <td className="p-3.5 font-semibold text-amber-400">
                    <Link to="/lifestyle/tip-calculator" className="hover:underline">Tip &amp; Bill Split</Link>
                  </td>
                  <td className="p-3.5 font-mono text-xs">Per Person = [Subtotal &times; (1 + Tip%) + Tax] / N</td>
                  <td className="p-3.5">Bill subtotal, tip/service-charge %, party size</td>
                  <td className="p-3.5">Total gratuity, grand total &amp; per-person split</td>
                </tr>
                <tr className="hover:bg-slate-800/30">
                  <td className="p-3.5 font-semibold text-amber-400">
                    <Link to="/lifestyle/date-calculator" className="hover:underline">Date Duration</Link>
                  </td>
                  <td className="p-3.5">ISO-8601 Calendar Interval &amp; Weekday Filter</td>
                  <td className="p-3.5">Start date, end date (or +/- days/weeks/months)</td>
                  <td className="p-3.5">Total calendar days, business days &amp; weekend breakdown</td>
                </tr>
                <tr className="hover:bg-slate-800/30">
                  <td className="p-3.5 font-semibold text-amber-400">
                    <Link to="/lifestyle/unit-converter" className="hover:underline">Unit Converter</Link>
                  </td>
                  <td className="p-3.5">NIST Special Publication 811 Exact Conversion Constants</td>
                  <td className="p-3.5">Measurement category, source unit, target unit, value</td>
                  <td className="p-3.5">Instant conversion across Metric, US Customary &amp; UK Imperial</td>
                </tr>
                <tr className="hover:bg-slate-800/30">
                  <td className="p-3.5 font-semibold text-amber-400">
                    <Link to="/lifestyle/fuel-cost-calculator" className="hover:underline">Fuel Cost Calculator</Link>
                  </td>
                  <td className="p-3.5 font-mono text-xs">Cost = (Distance / Efficiency) &times; Fuel Price</td>
                  <td className="p-3.5">Trip distance, US/UK MPG or L/100km, fuel price, passengers</td>
                  <td className="p-3.5">Total fuel volume, trip cost &amp; cost per passenger</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Educational Lifestyle & Everyday Guidance Section */}
        <section className="text-slate-300 space-y-10">
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 md:p-10 space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white">
              Consumer Math, Calendrical Precision &amp; NIST Measurement Standards
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              Everyday life in the United States and the United Kingdom constantly presents practical arithmetic problems where mental shortcuts lead to costly errors. During seasonal retail promotions like Black Friday or Boxing Day sales, stores frequently advertise stacked markdowns—such as <em>&quot;30% off storewide plus an additional 20% off clearance&quot;</em>. Shoppers who add those percentages together expect a 50% discount, when the true multiplicative reduction is actually 44% (<code className="text-amber-300">1 &minus; 0.70 &times; 0.80 = 0.44</code>). Running the numbers in our{' '}
              <Link to="/lifestyle/discount-calculator" className="text-amber-400 hover:underline font-semibold">
                Discount &amp; Sales Calculator
              </Link>{' '}
              before checkout shows your exact net savings and post-tax receipt total.
            </p>
            <p className="text-base text-slate-300 leading-relaxed">
              Similarly, cross-border recipes, DIY home projects, and automotive road trips often require converting between Metric (SI) units, US Customary units, and UK Imperial measurements. Our{' '}
              <Link to="/lifestyle/unit-converter" className="text-amber-400 hover:underline font-semibold">
                Unit Measurement Converter
              </Link>{' '}
              and{' '}
              <Link to="/lifestyle/fuel-cost-calculator" className="text-amber-400 hover:underline font-semibold">
                Fuel Cost Trip Calculator
              </Link>{' '}
              eliminate rounding drift by applying exact National Institute of Standards and Technology (NIST SP 811) conversion factors.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-900/60 border border-slate-700/70 p-6 md:p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-400" /> Practical Consumer &amp; Scheduling Methodologies
              </h3>
              <ul className="space-y-3 text-sm md:text-base text-slate-300 leading-relaxed list-disc list-inside">
                <li>
                  <strong>Gregorian Calendar &amp; Leap-Year Rules:</strong> Our{' '}
                  <Link to="/lifestyle/age-calculator" className="text-amber-400 hover:underline font-semibold">
                    Age Calculator
                  </Link>{' '}
                  and{' '}
                  <Link to="/lifestyle/date-calculator" className="text-amber-400 hover:underline font-semibold">
                    Date Duration Calculator
                  </Link>{' '}
                  account for variable month lengths (28, 29, 30, and 31 days) and the full 400-year Gregorian leap-year cycle (divisible by 4, except century years not divisible by 400).
                </li>
                <li>
                  <strong>Pre-Tax vs. Post-Tax Gratuity Splits:</strong> The{' '}
                  <Link to="/lifestyle/tip-calculator" className="text-amber-400 hover:underline font-semibold">
                    Tip &amp; Bill Split Calculator
                  </Link>{' '}
                  helps US diners avoid over-tipping on municipal sales tax and helps UK diners verify discretionary 10%–12.5% service charges across group checks.
                </li>
                <li>
                  <strong>Road-Trip Fuel Budgeting:</strong> Compare highway versus city fuel burn and split fuel costs fairly among carpool passengers in USD ($) or GBP (£).
                </li>
              </ul>
            </div>

            <div className="bg-slate-900/60 border border-slate-700/70 p-6 md:p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-amber-400" /> Standards &amp; Unit Conversion Accuracy
              </h3>
              <p className="text-sm md:text-base text-slate-300 leading-relaxed mb-3">
                Precision conversions require authoritative physical constants rather than rough rules of thumb:
              </p>
              <ul className="space-y-2.5 text-sm md:text-base text-slate-300 leading-relaxed list-disc list-inside">
                <li>
                  <strong>Exact Linear &amp; Mass Definitions:</strong> Under international statute, 1 inch is defined as exactly <code className="text-amber-300">25.4 millimeters</code> and 1 avoirdupois pound is defined as exactly <code className="text-amber-300">0.45359237 kilograms</code>.
                </li>
                <li>
                  <strong>Thermodynamic Temperature Offsets:</strong> Temperature conversions account for both scale slope and zero-point offset (<code className="text-amber-300">&deg;F = (&deg;C &times; 9/5) + 32</code> and <code className="text-amber-300">K = &deg;C + 273.15</code>).
                </li>
                <li>
                  <strong>Contract &amp; Legal Deadlines:</strong> When counting business days for legal notice periods or real-estate escrow in the US or UK, always verify whether federal or bank holidays fall within the date window.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Companion In-Depth Lifestyle Blog Guides */}
        <section className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 md:p-10">
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="w-6 h-6 text-amber-400" />
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              In-Depth Everyday Planning, Shopping &amp; Conversion Guides
            </h2>
          </div>
          <p className="text-slate-300 text-sm md:text-base mb-6">
            Explore our complete collection of practical guides covering UK vs. US MPG fuel costs, US tipping vs. UK service charges, stacked discount arithmetic, leap-year age math, and road-trip fuel budgeting:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {lifestyleGuides.map((guide) => (
              <Link
                key={guide.path}
                to={guide.path}
                className="flex items-center justify-between p-3.5 rounded-xl bg-slate-800/50 border border-slate-700/60 hover:border-amber-500/50 hover:bg-slate-800 transition-all group"
              >
                <span className="text-sm font-medium text-slate-200 group-hover:text-amber-400 transition-colors pr-2">
                  {guide.title}
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-amber-400 group-hover:translate-x-0.5 transition-all shrink-0" />
              </Link>
            ))}
          </div>
        </section>

        <Faq items={lifestyleFaqs} />
      </div>
    </>
  );
};

export default LifestyleCalculators;
