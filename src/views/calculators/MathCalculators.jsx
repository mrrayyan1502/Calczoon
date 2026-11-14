'use client';

import React from 'react';
import Seo from '@/components/Seo';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, ArrowRight } from 'lucide-react';

const mathCalculators = [
  { name: 'Percentage Calculator', description: 'Solve percentage problems: what percent X is of Y, increases, and decreases.', path: '/math/percentage-calculator' },
  { name: 'Fraction Calculator', description: 'Add, subtract, multiply, and divide fractions with clear step-by-step arithmetic.', path: '/math/fraction-calculator' },
  { name: 'Online Scientific Calculator', description: 'Solve complex equations with trigonometry, logarithms, powers, and roots.', path: '/math/scientific-calculator' },
  { name: 'Triangle Calculator & Solver', description: 'Solve sides, angles, area, and perimeter of any triangle using Heron’s formula.', path: '/math/triangle-calculator' },
  { name: 'Statistics Calculator', description: 'Analyze data sets to calculate mean, median, mode, standard deviation, and variance.', path: '/math/statistics-calculator' },
];

const MathCalculators = () => {
  return (
    <>
      <Seo
        title="Math and Science Calculators Online - CalcZoon"
        description="Solve equations and complex numerical problems with our curated math calculators: percentages, fractions, trigonometry, and statistics."
        canonicalUrl="/math-science-calculators"
      />
      <div className="container mx-auto px-4 py-16 max-w-7xl">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl mb-6 shadow-lg">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Math & Science Calculators</h1>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Whether you are a student, educator, or technical professional, solve mathematical challenges with speed and accuracy using our step-by-step math calculation engines.
          </p>
        </motion.div>

        <h2 className="text-2xl font-bold text-white mb-6">Available Math & Science Calculators</h2>
        <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.2 }}>
          {mathCalculators.map((calc, index) => (
            <motion.div key={calc.path} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index * 0.05 }}>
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
        </motion.div>
      
        {/* Educational Mathematical Rigor Section */}
        <div className="mt-16 border-t border-slate-700/60 pt-12 text-slate-300 space-y-10">
          <div>
            <h2 className="text-3xl font-extrabold text-white mb-4">Computational Precision, Order of Operations & Statistical Proofs</h2>
            <p className="text-base text-slate-300 leading-relaxed mb-4">
              Mathematics serves as the foundational language of engineering, commerce, and science. Modern digital solvers must maintain uncompromising precision when handling floating-point arithmetic, algebraic fraction reduction, trigonometric functions, and statistical distribution modeling. CalcZoon engines implement strict algebraic algorithms rather than superficial string approximations, guaranteeing predictable, transparent calculations.
            </p>
            <p className="text-base text-slate-300 leading-relaxed">
              From evaluating percentages and fractional proportions in daily tasks to computing sample variance across large datasets, our tools illustrate exact step-by-step methodologies to promote mathematical understanding.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-900/60 border border-slate-700/70 p-6 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-400" /> Mathematical Principles & Formulas
              </h3>
              <ul className="space-y-3 text-sm text-slate-300 leading-relaxed list-disc list-inside">
                <li>
                  <strong>Proportions & Growth:</strong> Our <Link to="/math/percentage-calculator" className="text-blue-400 hover:underline font-semibold">Percentage Calculator</Link> solves percent change, percent differences, and base fractions. Learn the proofs in our <Link to="/blog/percentage-calculator-guide" className="text-blue-400 hover:underline font-semibold">Percentage Calculation Guide</Link>.
                </li>
                <li>
                  <strong>Fraction Arithmetic:</strong> The <Link to="/math/fraction-calculator" className="text-blue-400 hover:underline font-semibold">Fraction Calculator</Link> utilizes the Euclidean greatest common divisor (GCD) algorithm for exact simplification. Explore our <Link to="/blog/fraction-calculator-guide" className="text-blue-400 hover:underline font-semibold">Fractions Guide</Link>.
                </li>
                <li>
                  <strong>Geometric Solvers:</strong> The <Link to="/math/triangle-calculator" className="text-blue-400 hover:underline font-semibold">Triangle Calculator</Link> applies Heron's formula and law of cosines to solve side lengths and area. Read our <Link to="/blog/triangle-area-guide" className="text-blue-400 hover:underline font-semibold">Triangle Area Guide</Link>.
                </li>
                <li>
                  <strong>Statistical Analysis:</strong> Compute mean, median, mode, and sample variance using our <Link to="/math/statistics-calculator" className="text-blue-400 hover:underline font-semibold">Statistics Calculator</Link>. Review our <Link to="/blog/statistics-calculator-guide" className="text-blue-400 hover:underline font-semibold">Basic Statistics Guide</Link>.
                </li>
              </ul>
            </div>

            <div className="bg-slate-900/60 border border-slate-700/70 p-6 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-400" /> Operational Rules & Statistical Corrections
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-3">
                Understanding underlying mathematical conventions ensures accurate interpretation of results:
              </p>
              <ul className="space-y-2 text-sm text-slate-300 leading-relaxed list-disc list-inside">
                <li><strong>PEMDAS Convention:</strong> Our <Link to="/math/scientific-calculator" className="text-blue-400 hover:underline font-semibold">Scientific Calculator</Link> rigorously enforces standard operator precedence (parentheses, exponents, multiplication/division, addition/subtraction).</li>
                <li><strong>Bessel's Correction:</strong> When analyzing datasets representing a sample rather than an entire population, our statistics engine divides sum-of-squares by (n - 1) to eliminate bias in sample variance.</li>
                <li><strong>Geometric Bounds:</strong> Triangle solvers validate the Triangle Inequality Theorem (the sum of any two sides must exceed the third) before computing areas.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MathCalculators;
