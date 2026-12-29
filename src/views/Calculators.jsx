'use client';

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, BookOpen, Calculator, CheckCircle2 } from 'lucide-react';
import CalculatorsList from '@/components/CalculatorsList';
import Faq from '@/components/Faq';
import Seo from '@/components/Seo';

const directoryFaqs = [
  {
    question: 'How do I choose the right calculator for my financial or health decision?',
    answer:
      'Start by identifying whether your goal involves fixed debt repayment, compound asset growth, metabolic energy balance, or everyday unit conversions. Use our Tool Selection Matrix below to match your exact question—such as estimating a US 30-year fixed mortgage payment or daily macronutrient targets—to the right calculator and its primary mathematical equation.',
  },
  {
    question: 'Are all 28 calculators and tools on CalcZoon completely free and private?',
    answer:
      'Yes. Every calculator in the CalcZoon directory is 100% free to use with no paywalls, registration forms, or email gates. Mathematical calculations run directly inside your web browser (only the Currency Converter fetches daily ECB reference rates via /api/currency), and recent history is saved only in your browser localStorage.',
  },
  {
    question: 'What mathematical and health standards back CalcZoon calculators?',
    answer:
      'Our financial calculators implement standard reducing-balance payment and compound interest formulas. Our health calculators use published equations, including the Mifflin-St Jeor BMR equation (1990), the U.S. Navy circumference body fat method (Hodgdon & Beckett, 1984), WHO BMI cutoffs, Ainsworth Compendium MET values, and ACOG/NHS pregnancy dating guidelines.',
  },
  {
    question: 'Can I view the exact formula and worked examples on every calculator page?',
    answer:
      'Yes. Every CalcZoon calculator includes a formula breakdown, variable legend, step-by-step worked numerical examples, static benchmark reference tables, and links to companion guides.',
  },
  {
    question: 'How does CalcZoon handle USD ($), GBP (£), and Metric versus Imperial units?',
    answer:
      'Our health and lifestyle calculators support instant toggling between Metric (kilograms, centimeters, liters, kilometers) and US Customary / UK Imperial units (pounds, feet/inches, fluid ounces, miles). Financial tools work seamlessly across US Dollars ($), British Pounds (£), and Euros (€) because loan payment and compound growth equations are scale-invariant across decimal currencies.',
  },
];

const Calculators = () => {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: directoryFaqs.map((item) => ({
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
        title="All 28 Free Online Calculators & Tools | CalcZoon"
        description="Browse all 28 free CalcZoon calculators and tools: finance, health, math, everyday planning and AN fitting tools. Formulas and examples shown."
        canonicalUrl="/calculators"
        schema={faqSchema}
      />
      <div className="container mx-auto px-4 py-12 max-w-7xl space-y-16">
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Calculator className="w-4 h-4" />
            28 Free Calculators & Tools
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Complete Directory of Free Online Calculators
          </h1>

          {/* 40-60 Word Direct Answer Block */}
          <div className="bg-slate-900/70 border-l-4 border-emerald-400 p-5 rounded-r-2xl text-left shadow-lg">
            <p className="text-sm md:text-base text-slate-200 leading-relaxed">
              <strong>Direct Summary:</strong> CalcZoon provides <strong>28 free calculators and tools</strong> organized into four core domains plus an AN-fitting cluster: <strong>Financial Planning (7 tools)</strong>, <strong>Health &amp; Fitness (7 tools)</strong>, <strong>Math &amp; Science (5 tools)</strong>, and <strong>Lifestyle &amp; Everyday Utilities (6 tools)</strong> and <strong>AN Fitting Tools (3 tools)</strong>. Calculations run in your browser (Currency Converter fetches daily ECB rates via <code>/api/currency</code>) and include documented formulas, worked examples, and benchmark tables.
            </p>
          </div>
        
      <section aria-label="CalcZoon Methodology and Directory Overview" className="mt-12 p-8 bg-slate-900/60 border border-slate-700/80 rounded-2xl space-y-5 text-slate-300 leading-relaxed max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-white">Why Choose CalcZoon for Financial, Health, Math &amp; Everyday Calculations?</h2>
        <p>
          CalcZoon was built to provide straightforward online calculators without registration walls or opaque math. Calculations run directly in your browser (only the Currency Converter fetches daily ECB reference rates via <code>/api/currency</code>), and recent calculation history is stored only in your browser&apos;s <code>localStorage</code>. Whether you are a homeowner comparing 30-year fixed mortgage payments in USD ($), or an investor in the UK evaluating an ISA or Pound-Cost Averaging example in GBP (£), CalcZoon shows the formula behind each result.
        </p>
        <h3 className="text-xl font-semibold text-white">Four Core Pillars Built for UK &amp; USA (Tier-1) Accuracy</h3>
        <p>
          Our <strong>Financial Calculators</strong> cover the full spectrum of personal wealth management. Use our Mortgage Calculator and Loan Calculator to compare Annual Percentage Rate (APR) borrowing costs, estimate monthly payments, and calculate total interest. Our Compound Interest, Savings, Retirement, and Dollar-Cost Averaging (SIP) calculators empower US savers planning 401(k) and Roth IRA contributions alongside UK savers optimizing Cash ISAs, Stocks &amp; Shares ISAs, and SIPPs. Our Currency Converter uses daily ECB reference exchange rates so you can spot hidden retail bank markups and Dynamic Currency Conversion (DCC) fees before sending international transfers.
        </p>
        <p>
          Our <strong>Health &amp; Fitness Calculators</strong> are anchored in published clinical literature and consensus medical guidelines. Rather than relying on generic fitness-tracker estimates, our TDEE and Macro calculators implement the Mifflin-St Jeor and Katch-McArdle equations. Our Body Fat Calculator uses the U.S. Navy circumference protocol, our Calories Burned Calculator draws directly from the Compendium of Physical Activities MET values, and our Pregnancy Due Date Calculator incorporates Naegele's Rule, Parikh's Formula, and ACOG Committee Opinion No. 700. Every health formula is documented on our <a href="/scientific-references" className="text-sky-400 hover:underline">Scientific &amp; Mathematical References</a> page.
        </p>
        <p>
          Our <strong>Math &amp; Science Calculators</strong> and <strong>Lifestyle &amp; Everyday Tools</strong> bring the same rigor to academic, business, and daily tasks. Students, engineers, and small-business owners can compute exact sample vs. population standard deviation (with Bessel's correction), solve triangles via Heron's formula, simplify fractions, or calculate retail profit margins and markups. Meanwhile, our Fuel Cost Calculator and Unit Converter bridge the gap between US Customary units (gallons, miles, pounds, fluid ounces) and UK Imperial or Metric (SI) standards. Explore any category above to get started, or visit our <a href="/blog" className="text-sky-400 hover:underline">in-depth educational guides</a> for worked examples.
        </p>
      </section>
</motion.div>

        {/* Interactive Grouped Directory */}
        <CalculatorsList />

        <section aria-label="AN Fitting Tools" className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 md:p-10 space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold text-white">AN Fitting Tools</h2>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">Free AN/JIC fitting references with the full size table and worked examples — no sign-up.</p>
          <ul className="list-disc list-inside space-y-2 text-slate-300">
            <li><a href="/an-to-mm-converter" className="text-sky-400 hover:underline">AN Fitting Size Chart: 6AN = 9.53mm, Threads &amp; Hose ID</a></li>
            <li><a href="/an-fuel-line-size-calculator" className="text-sky-400 hover:underline">AN Fuel Line Size Calculator</a></li>
            <li><a href="/thread-identifier" className="text-sky-400 hover:underline">Thread Identifier</a></li>
          </ul>
        </section>

        {/* Static Comparison & Selection Table */}
        <section className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 md:p-10 space-y-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
              Calculator Selection Matrix &amp; Core Mathematical Standards
            </h2>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              Selecting the appropriate quantitative model is essential for accurate personal planning. The reference matrix below compares our four calculation categories, their underlying mathematical or clinical frameworks, primary input parameters, and recommended decision workflows.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-700 bg-slate-800/70 text-white">
                  <th className="p-3.5 font-bold">Category Hub</th>
                  <th className="p-3.5 font-bold">Active Tools</th>
                  <th className="p-3.5 font-bold">Primary Mathematical / Clinical Standard</th>
                  <th className="p-3.5 font-bold">Best Used For</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                <tr className="hover:bg-slate-800/30">
                  <td className="p-3.5 font-semibold text-emerald-400">
                    <Link to="/financial-calculators" className="hover:underline">
                      Financial Calculators
                    </Link>
                  </td>
                  <td className="p-3.5">7 Calculators</td>
                  <td className="p-3.5">
                    Reducing-balance loan math, periodic compound growth, 401(k)/ISA safe withdrawal modeling, daily ECB FX conversion
                  </td>
                  <td className="p-3.5">
                    US/UK mortgages, APR loan payments, retirement nest eggs, monthly DCA index portfolios, and HYSA/ISA savings goals
                  </td>
                </tr>
                <tr className="hover:bg-slate-800/30">
                  <td className="p-3.5 font-semibold text-rose-400">
                    <Link to="/health-fitness-calculators" className="hover:underline">
                      Health &amp; Fitness
                    </Link>
                  </td>
                  <td className="p-3.5">7 Calculators</td>
                  <td className="p-3.5">
                    Mifflin-St Jeor BMR, U.S. Navy circumference adiposity, WHO BMI thresholds, Ainsworth METs, Naegele/ACOG dating
                  </td>
                  <td className="p-3.5">
                    Calorie deficit planning, macro partitioning, body fat estimation, exercise burn, hydration, and due dates
                  </td>
                </tr>
                <tr className="hover:bg-slate-800/30">
                  <td className="p-3.5 font-semibold text-sky-400">
                    <Link to="/math-science-calculators" className="hover:underline">
                      Math &amp; Science
                    </Link>
                  </td>
                  <td className="p-3.5">5 Calculators</td>
                  <td className="p-3.5">
                    Euclidean GCD fraction reduction, Heron&apos;s formula &amp; Law of Cosines, Bessel-corrected variance, IEEE trig/log
                  </td>
                  <td className="p-3.5">
                    Percentage changes, step-by-step fraction proofs, scientific equations, triangle geometry, and data statistics
                  </td>
                </tr>
                <tr className="hover:bg-slate-800/30">
                  <td className="p-3.5 font-semibold text-amber-400">
                    <Link to="/lifestyle-everyday-calculators" className="hover:underline">
                      Lifestyle &amp; Everyday
                    </Link>
                  </td>
                  <td className="p-3.5">6 Calculators</td>
                  <td className="p-3.5">
                    NIST SP 811 unit conversion factors, Gregorian leap-year calendar duration, stacked retail discount arithmetic
                  </td>
                  <td className="p-3.5">
                    Exact chronological age, stacked coupon discounts, restaurant tip splitting, business day counts, and US/UK MPG fuel costs
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Deep Educational Prose Section */}
        <section className="grid md:grid-cols-2 gap-8 text-slate-300">
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-emerald-400" />
              Why Transparent Formula Architecture Matters
            </h2>
            <p className="text-sm md:text-base leading-relaxed">
              Many online utility sites operate as opaque black boxes: you type in your salary, mortgage balance, or body measurements, and a script returns a single number without revealing which equation or rounding assumption produced it. In high-stakes domains like personal finance and clinical nutrition, minor differences in underlying assumptions can shift outcomes by thousands of dollars or pounds, or hundreds of daily kilocalories.
            </p>
            <p className="text-sm md:text-base leading-relaxed">
              For example, calculating Total Daily Energy Expenditure (TDEE) with the older 1919 Harris-Benedict equation frequently overestimates resting metabolic rate by 5% to 10% compared to the modern <strong>Mifflin-St Jeor (1990)</strong> standard—or fails to account for lean muscle mass when body fat percentage is known (where the <strong>Katch-McArdle</strong> formula excels). Similarly, calculating sample standard deviation without <strong>Bessel&apos;s correction (n &minus; 1)</strong> systematically underestimates population variance in small datasets.
            </p>
            <p className="text-sm md:text-base leading-relaxed">
              To eliminate ambiguity, every CalcZoon tool documents its exact algebraic formula, cites its primary academic or institutional reference on our{' '}
              <Link to="/scientific-references" className="text-emerald-400 hover:underline font-semibold">
                Scientific References
              </Link>{' '}
              page, and walks through real-world numerical examples step by step.
            </p>
          </div>

          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-sky-400" />
              How to Combine Calculators for Complete Workflows
            </h2>
            <p className="text-sm md:text-base leading-relaxed">
              Complex life decisions rarely depend on a single isolated calculation. We designed the CalcZoon ecosystem so related tools and long-form guides connect into structured multi-step workflows:
            </p>
            <ul className="space-y-3 text-sm md:text-base leading-relaxed">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Homebuying &amp; Debt Optimization Workflow:</strong> Start with the{' '}
                  <Link to="/financial/mortgage-calculator" className="text-emerald-400 hover:underline font-semibold">
                    Mortgage Calculator
                  </Link>{' '}
                  to compare 15-year and 30-year monthly principal-and-interest obligations, then read our{' '}
                  <Link to="/blog/debt-to-income-guide" className="text-emerald-400 hover:underline font-semibold">
                    Debt-to-Income (DTI) Ratio Guide
                  </Link>{' '}
                  and{' '}
                  <Link to="/blog/extra-mortgage-payment-interest-savings" className="text-emerald-400 hover:underline font-semibold">
                    Extra Mortgage Payment Interest Savings Guide
                  </Link>{' '}
                  to reduce total mortgage interest.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Body Recomposition &amp; Nutrition Workflow:</strong> Measure your baseline adiposity with the{' '}
                  <Link to="/health/body-fat-calculator" className="text-rose-400 hover:underline font-semibold">
                    Body Fat Calculator
                  </Link>
                  , determine your maintenance energy burn with the{' '}
                  <Link to="/health/tdee-calculator" className="text-rose-400 hover:underline font-semibold">
                    TDEE Calculator
                  </Link>
                  , convert that target into daily grams of protein, carbs, and fats in the{' '}
                  <Link to="/health/macro-calculator" className="text-rose-400 hover:underline font-semibold">
                    Macro Calculator
                  </Link>
                  , and dial in fluid needs with the{' '}
                  <Link to="/health/water-intake-calculator" className="text-rose-400 hover:underline font-semibold">
                    Water Intake Calculator
                  </Link>
                  .
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Long-Term Wealth &amp; Retirement Workflow:</strong> Model monthly index fund Dollar-Cost or Pound-Cost Averaging in the{' '}
                  <Link to="/financial/sip-calculator" className="text-sky-400 hover:underline font-semibold">
                    DCA &amp; SIP Calculator
                  </Link>{' '}
                  or{' '}
                  <Link to="/financial/compound-interest-calculator" className="text-sky-400 hover:underline font-semibold">
                    Compound Interest Calculator
                  </Link>
                  , then stress-test your inflation-adjusted 401(k) or UK ISA/SIPP drawdowns in the{' '}
                  <Link to="/financial/retirement-calculator" className="text-sky-400 hover:underline font-semibold">
                    Retirement Savings Calculator
                  </Link>
                  .
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* Category FAQs */}
        <Faq items={directoryFaqs} />
      </div>
    </>
  );
};

export default Calculators;
