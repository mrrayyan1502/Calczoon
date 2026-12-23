'use client';

import React from 'react';
import Seo from '@/components/Seo';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, ArrowRight, ShieldCheck } from 'lucide-react';
import Faq from '@/components/Faq';

const mathCalculators = [
  {
    name: 'Percentage Calculator',
    description:
      'Solve percentage problems instantly: X% of Y, percentage increase or decrease, percentage difference, profit margins, and reverse markups.',
    path: '/math/percentage-calculator',
  },
  {
    name: 'Fraction Calculator',
    description:
      'Add, subtract, multiply, divide, and simplify proper, improper, and mixed fractions with step-by-step LCD and GCD arithmetic proofs.',
    path: '/math/fraction-calculator',
  },
  {
    name: 'Online Scientific Calculator',
    description:
      'Evaluate algebraic expressions with trigonometry (sin, cos, tan in degrees or radians), natural and base-10 logarithms, roots, and exponents.',
    path: '/math/scientific-calculator',
  },
  {
    name: 'Triangle Calculator & Solver',
    description:
      'Solve missing sides, interior angles, altitude, perimeter, and area of any triangle using Heron’s formula, Law of Cosines, and Law of Sines.',
    path: '/math/triangle-calculator',
  },
  {
    name: 'Statistics Calculator',
    description:
      'Analyze sample and population datasets to compute mean, median, mode, range, interquartile range (IQR), variance, and standard deviation.',
    path: '/math/statistics-calculator',
  },
];

const mathGuides = [
  { title: 'How to Calculate Net Profit Margin & Retail Markup', path: '/blog/profit-margin-vs-markup-formula' },
  { title: 'Standard Deviation: Sample vs. Population Formula (Bessel)', path: '/blog/sample-vs-population-standard-deviation' },
  { title: 'How to Calculate Percentages: Formulas & Examples', path: '/blog/profit-margin-vs-markup-formula' },
  { title: 'How to Calculate Fractions: Step-by-Step Guide', path: '/math/fraction-calculator' },
  { title: 'How to Calculate Triangle Area: Formulas & Proofs', path: '/math/triangle-calculator' },
  { title: 'Basic Statistics: Mean, Median, Mode & Variance Guide', path: '/blog/sample-vs-population-standard-deviation' },
  { title: 'Simplifying Complex Math: Everyday Algebra & Geometry', path: '/math-science-calculators' },
  { title: 'Stacked Discounts: How to Calculate Real Sale Savings', path: '/lifestyle/discount-calculator' },
  { title: 'Understanding Value-Added Tax (VAT): UK & Global Rates Guide', path: '/blog/profit-margin-vs-markup-formula' },
];

const mathFaqs = [
  {
    question: 'What is the difference between sample standard deviation (s) and population standard deviation (σ)?',
    answer:
      'When analyzing an entire closed population, population variance divides the sum of squared deviations from the mean by N (the total population count). When working with a subset or sample drawn from a larger population, sample variance applies Bessel’s correction—dividing by (n − 1) instead of n—to correct for the downward bias caused by estimating the true population mean from sample data.',
  },
  {
    question: 'How does the Triangle Calculator solve a triangle when only three side lengths (SSS) are known?',
    answer:
      'First, the solver verifies the Triangle Inequality Theorem (a + b > c, a + c > b, and b + c > a). It then computes the semi-perimeter s = (a + b + c) / 2 and applies Heron’s Formula—Area = √[s(s − a)(s − b)(s − c)]—while using the Law of Cosines, cos(C) = (a² + b² − c²) / (2ab), to derive each interior angle in degrees.',
  },
  {
    question: 'Why are percentage increase and percentage decrease asymmetrical?',
    answer:
      'Percentage change is always calculated relative to the starting baseline value: [(New − Old) / Old] × 100. If a $100 or £100 stock drops by 20% to $80 (£80), the new base is 80. Returning from 80 back to 100 requires a $20 (£20) gain on an $80 (£80) base, which is a +25.0% increase (20 / 80 = 0.25).',
  },
  {
    question: 'How does the Fraction Calculator simplify fractions to lowest terms?',
    answer:
      'After finding a Least Common Denominator (LCD) for addition or subtraction—or multiplying numerators and denominators directly—our engine applies Euclid’s Greatest Common Divisor (GCD) modulo algorithm to divide both the numerator and denominator by their highest shared integer factor, outputting both the simplified improper fraction and the mixed number.',
  },
  {
    question: 'When should I use Degree mode versus Radian mode in the Scientific Calculator?',
    answer:
      'Use Degree mode (where a full circle is 360° and a right angle is 90°) for surveying, architecture, navigation, and GCSE/SAT geometry problems. Use Radian mode (where a full circle is 2π radians and 180° = π radians) for AP/A-Level calculus, physics wave mechanics, and angular velocity formulas.',
  },
];

const MathCalculators = () => {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: mathFaqs.map((item) => ({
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
        title="Math & Science Calculators: Percentages, Fractions & Statistics | CalcZoon"
        description="Solve algebra, geometry, trigonometry, and data analysis problems with CalcZoon's 5 step-by-step math calculators: percentages, fractions, scientific, triangle, and statistics."
        canonicalUrl="/math-science-calculators"
        schema={faqSchema}
      />
      <div className="container mx-auto px-4 py-12 max-w-7xl space-y-16">
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl mb-6 shadow-lg">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Math &amp; Science Calculators
          </h1>

          {/* 40-60 Word Direct Answer Block */}
          <div className="bg-slate-900/70 border-l-4 border-sky-400 p-5 rounded-r-2xl text-left shadow-lg">
            <p className="text-sm md:text-base text-slate-200 leading-relaxed">
              <strong>Direct Summary:</strong> CalcZoon&apos;s <strong>Math &amp; Science Calculators Hub</strong> provides 5 step-by-step symbolic and numerical solvers for percentage proportions, Euclidean GCD fraction arithmetic, PEMDAS/BODMAS scientific trigonometry and logarithms, Heron&apos;s formula and Law of Cosines triangle geometry, and Bessel-corrected sample/population statistics. Built for US and UK students, educators, and engineers.
            </p>
          </div>
        </motion.div>

        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
            Available Math &amp; Science Calculators (5 Active Tools)
          </h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {mathCalculators.map((calc, index) => (
              <motion.div
                key={calc.path}
                initial={{ opacity: 1, y: 0 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Link to={calc.path} className="block h-full">
                  <Card className="bg-slate-800/40 border-slate-700/50 h-full hover:bg-slate-800 hover:border-blue-500/50 transition-all duration-300 group flex flex-col justify-between p-6 rounded-2xl shadow-xl">
                    <div>
                      <CardHeader className="p-0 mb-4">
                        <CardTitle className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors flex items-center justify-between">
                          <span>{calc.name}</span>
                          <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-0">
                        <p className="text-sm text-slate-300 leading-relaxed">{calc.description}</p>
                      </CardContent>
                    </div>
                    <div className="mt-6 pt-4 border-t border-slate-700/40 text-xs font-semibold text-blue-400 flex items-center justify-between">
                      <span>Use Calculator</span>
                      <span>&rarr;</span>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          
      <section aria-label="Math Calculators Overview" className="mt-12 p-8 bg-slate-900/60 border border-slate-700/80 rounded-2xl space-y-5 text-slate-300 leading-relaxed max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-white">Precision Mathematics, Statistics &amp; Geometry Tools</h2>
        <p>
          Whether you are a high-school or university student checking homework, an engineer verifying structural geometry, or a small-business owner calculating retail margins, CalcZoon's Math &amp; Science Calculators deliver instant, step-by-step accuracy. Every tool is engineered to handle edge cases cleanly—from floating-point precision in percentages to Bessel's correction in statistical variance.
        </p>
        <h3 className="text-xl font-semibold text-white">Percentages, Fractions &amp; Business Pricing</h3>
        <p>
          Percentage errors are among the most common mistakes in retail pricing and financial reporting. Our <a href="/math/percentage-calculator" className="text-sky-400 hover:underline">Percentage Calculator</a> solves percentage-of-a-number, percentage increase/decrease, and reverse percentage problems in seconds. Understanding the difference between gross profit margin (profit divided by selling price) and markup (profit divided by cost) helps US and UK businesses price products profitably without undercutting their bottom line. For exact rational arithmetic, our <a href="/math/fraction-calculator" className="text-sky-400 hover:underline">Fraction Calculator</a> adds, subtracts, multiplies, and divides proper, improper, and mixed fractions while automatically reducing answers to lowest terms using the Greatest Common Divisor (GCD).
        </p>
        <h3 className="text-xl font-semibold text-white">Scientific, Trigonometric &amp; Statistical Analysis</h3>
        <p>
          Our <a href="/math/scientific-calculator" className="text-sky-400 hover:underline">Scientific Calculator</a> supports trigonometric functions (sin, cos, tan and their inverses), natural and base-10 logarithms, exponents, and factorials in both degree and radian modes. For geometry, our <a href="/math/triangle-calculator" className="text-sky-400 hover:underline">Triangle Calculator</a> solves unknown sides, angles, perimeter, and area using the Law of Sines, Law of Cosines, and Heron's Formula while validating the triangle inequality theorem.
        </p>
        <p>
          Finally, our <a href="/math/statistics-calculator" className="text-sky-400 hover:underline">Statistics Calculator</a> computes mean, median, mode, range, variance, and standard deviation for any dataset. It clearly distinguishes between population standard deviation (dividing by N) and sample standard deviation (dividing by n - 1 via Bessel's correction), making it ideal for AP Statistics, A-Level Maths, and data science workflows.
        </p>
      </section>
</motion.div>
        </section>

        {/* Static Math Calculator Comparison Table */}
        <section className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 md:p-10 space-y-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
              Mathematical Solver &amp; Formula Reference Matrix
            </h2>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              Compare our 5 math and science calculators below by their core algebraic theorem, supported input formats, and step-by-step educational outputs.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-700 bg-slate-800/70 text-white">
                  <th className="p-3.5 font-bold">Calculator</th>
                  <th className="p-3.5 font-bold">Core Theorem / Mathematical Equation</th>
                  <th className="p-3.5 font-bold">Input Variables</th>
                  <th className="p-3.5 font-bold">Outputs &amp; Step-by-Step Proof</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                <tr className="hover:bg-slate-800/30">
                  <td className="p-3.5 font-semibold text-sky-400">
                    <Link to="/math/percentage-calculator" className="hover:underline">Percentage Calculator</Link>
                  </td>
                  <td className="p-3.5 font-mono text-xs">% Change = [(V2 &minus; V1) / |V1|] &times; 100</td>
                  <td className="p-3.5">Base value, percentage rate, or initial/final pair</td>
                  <td className="p-3.5">Exact proportion, % change, &amp; % difference</td>
                </tr>
                <tr className="hover:bg-slate-800/30">
                  <td className="p-3.5 font-semibold text-sky-400">
                    <Link to="/math/fraction-calculator" className="hover:underline">Fraction Calculator</Link>
                  </td>
                  <td className="p-3.5 font-mono text-xs">a/b &plusmn; c/d = (ad &plusmn; bc) / bd &rarr; &divide; GCD</td>
                  <td className="p-3.5">Numerators, denominators, optional whole numbers</td>
                  <td className="p-3.5">Reduced fraction, mixed number, decimal &amp; LCD steps</td>
                </tr>
                <tr className="hover:bg-slate-800/30">
                  <td className="p-3.5 font-semibold text-sky-400">
                    <Link to="/math/scientific-calculator" className="hover:underline">Scientific Calculator</Link>
                  </td>
                  <td className="p-3.5 font-mono text-xs">PEMDAS / BODMAS Parser, Trig, ln(x), log10(x)</td>
                  <td className="p-3.5">Multi-term expressions, angles (DEG/RAD), constants (&pi;, e)</td>
                  <td className="p-3.5">High-precision floating-point evaluation &amp; history tape</td>
                </tr>
                <tr className="hover:bg-slate-800/30">
                  <td className="p-3.5 font-semibold text-sky-400">
                    <Link to="/math/triangle-calculator" className="hover:underline">Triangle Calculator</Link>
                  </td>
                  <td className="p-3.5 font-mono text-xs">Area = &radic;[s(s&minus;a)(s&minus;b)(s&minus;c)]; c&sup2; = a&sup2;+b&sup2;&minus;2ab&middot;cos(C)</td>
                  <td className="p-3.5">Any 3 valid combinations of sides/angles (SSS, SAS, ASA)</td>
                  <td className="p-3.5">All 3 sides, 3 angles, area, perimeter, &amp; heights</td>
                </tr>
                <tr className="hover:bg-slate-800/30">
                  <td className="p-3.5 font-semibold text-sky-400">
                    <Link to="/math/statistics-calculator" className="hover:underline">Statistics Calculator</Link>
                  </td>
                  <td className="p-3.5 font-mono text-xs">s = &radic;[&Sigma;(x_i &minus; x&#772;)&sup2; / (n &minus; 1)]; &sigma; = &radic;[&Sigma;(x_i &minus; &mu;)&sup2; / N]</td>
                  <td className="p-3.5">Comma- or space-separated numerical dataset</td>
                  <td className="p-3.5">Mean, median, mode, variance, SD (s &amp; &sigma;), quartiles &amp; IQR</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Educational Mathematical Rigor Section */}
        <section className="text-slate-300 space-y-10">
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 md:p-10 space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white">
              Computational Precision, Algebraic Proofs &amp; Statistical Integrity
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              Mathematics is the foundational language of engineering, quantitative finance, data science, and everyday commerce. Whether a US student is preparing for SAT or AP Calculus exams, a UK student is revising for GCSE or A-Level Mathematics, or a business analyst is auditing quarterly revenue variance, getting a raw numerical output is only half the task—understanding the intermediate algebraic steps is what prevents recurring conceptual errors.
            </p>
            <p className="text-base text-slate-300 leading-relaxed">
              Unlike basic pocket calculators that convert rational fractions into truncated decimals prematurely, our{' '}
              <Link to="/math/fraction-calculator" className="text-sky-400 hover:underline font-semibold">
                Fraction Calculator
              </Link>{' '}
              preserves exact integer numerators and denominators throughout the entire calculation before applying Euclid&apos;s Greatest Common Divisor (GCD) algorithm. Likewise, our{' '}
              <Link to="/math/statistics-calculator" className="text-sky-400 hover:underline font-semibold">
                Statistics Calculator
              </Link>{' '}
              computes both sample standard deviation (<code className="text-sky-300">s</code>, using Bessel&apos;s <code className="text-sky-300">n &minus; 1</code> denominator) and population standard deviation (<code className="text-sky-300">&sigma;</code>, using <code className="text-sky-300">N</code>) side by side, alongside median quartiles and the Interquartile Range (IQR) to expose skewed distributions and outliers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-900/60 border border-slate-700/70 p-6 md:p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-sky-400" /> Core Mathematical Principles &amp; Algorithms
              </h3>
              <ul className="space-y-3 text-sm md:text-base text-slate-300 leading-relaxed list-disc list-inside">
                <li>
                  <strong>Proportional &amp; Margin Scaling:</strong> Our{' '}
                  <Link to="/math/percentage-calculator" className="text-sky-400 hover:underline font-semibold">
                    Percentage Calculator
                  </Link>{' '}
                  separates directional percentage change from symmetric percentage difference, eliminating baseline confusion in US/UK retail profit margins, VAT/sales tax, and investment yield analysis.
                </li>
                <li>
                  <strong>Euclidean &amp; Trigonometric Geometry:</strong> The{' '}
                  <Link to="/math/triangle-calculator" className="text-sky-400 hover:underline font-semibold">
                    Triangle Calculator
                  </Link>{' '}
                  combines the Pythagorean theorem for right triangles with Heron&apos;s semi-perimeter formula and the Laws of Sines and Cosines for oblique triangles.
                </li>
                <li>
                  <strong>Operator Precedence (PEMDAS / BODMAS):</strong> The{' '}
                  <Link to="/math/scientific-calculator" className="text-sky-400 hover:underline font-semibold">
                    Scientific Calculator
                  </Link>{' '}
                  evaluates nested parentheses, transcendental constants (<code className="text-sky-300">&pi;</code>, Euler&apos;s <code className="text-sky-300">e</code>), factorials, and inverse trigonometric functions in both degrees and radians.
                </li>
              </ul>
            </div>

            <div className="bg-slate-900/60 border border-slate-700/70 p-6 md:p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-sky-400" /> Avoiding Common Computational Pitfalls
              </h3>
              <p className="text-sm md:text-base text-slate-300 leading-relaxed mb-3">
                Even experienced analysts encounter numerical discrepancies when mixing conventions. Keep these three rules in mind:
              </p>
              <ul className="space-y-2.5 text-sm md:text-base text-slate-300 leading-relaxed list-disc list-inside">
                <li>
                  <strong>Degree vs. Radian Mismatch:</strong> Evaluating <code className="text-sky-300">sin(30)</code> in Radian mode yields <code className="text-sky-300">&minus;0.98803</code> instead of <code className="text-sky-300">0.5</code>. Always confirm the angle mode toggle before solving trigonometric equations.
                </li>
                <li>
                  <strong>Triangle Inequality Violations:</strong> Three side lengths can only form a closed Euclidean triangle if the sum of the two shorter sides strictly exceeds the longest side (<code className="text-sky-300">a + b &gt; c</code>).
                </li>
                <li>
                  <strong>Mean vs. Median in Skewed Data:</strong> When analyzing household incomes or home prices in the US and UK, extreme high-end outliers pull the arithmetic mean upward; always inspect the median and IQR alongside standard deviation.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Companion In-Depth Math & Quantitative Blog Guides */}
        <section className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 md:p-10">
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="w-6 h-6 text-sky-400" />
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              In-Depth Mathematics, Geometry &amp; Statistics Guides
            </h2>
          </div>
          <p className="text-slate-300 text-sm md:text-base mb-6">
            Study our complete collection of step-by-step math tutorials covering profit margin vs. markup, Bessel&apos;s sample standard deviation, percentage derivations, fraction proofs, and Heron&apos;s triangle theorem:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {mathGuides.map((guide) => (
              <Link
                key={guide.path}
                to={guide.path}
                className="flex items-center justify-between p-3.5 rounded-xl bg-slate-800/50 border border-slate-700/60 hover:border-sky-500/50 hover:bg-slate-800 transition-all group"
              >
                <span className="text-sm font-medium text-slate-200 group-hover:text-sky-400 transition-colors pr-2">
                  {guide.title}
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-sky-400 group-hover:translate-x-0.5 transition-all shrink-0" />
              </Link>
            ))}
          </div>
        </section>

        <Faq items={mathFaqs} />
      </div>
    </>
  );
};

export default MathCalculators;
