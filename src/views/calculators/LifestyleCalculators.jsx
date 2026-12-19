'use client';

import React from 'react';
import Seo from '@/components/Seo';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, ArrowRight } from 'lucide-react';

const lifestyleCalculators = [
  { name: 'Age Calculator', description: 'Calculate exact age in years, months, days, hours, and upcoming birthday countdown.', path: '/lifestyle/age-calculator' },
  { name: 'Discount & Sales Calculator', description: 'Calculate promotional discounts, double percentage off, and total shopping savings.', path: '/lifestyle/discount-calculator' },
  { name: 'Tip & Bill Split Calculator', description: 'Calculate restaurant gratuity and split meal costs evenly among friends.', path: '/lifestyle/tip-calculator' },
  { name: 'Date Duration Calculator', description: 'Calculate exact calendar days, weeks, and business days between any two dates.', path: '/lifestyle/date-calculator' },
  { name: 'Unit Measurement Converter', description: 'Convert length, mass, temperature, and volume between metric and imperial systems.', path: '/lifestyle/unit-converter' },
  { name: 'Fuel Cost Trip Calculator', description: 'Estimate total gasoline expenses and cost per passenger for road trips.', path: '/lifestyle/fuel-cost-calculator' },
];

const LifestyleCalculators = () => {
  return (
    <>
      <Seo
        title="Lifestyle & Everyday Calculators - CalcZoon"
        description="Simplify daily routines with practical everyday calculators for age, shopping discounts, tip splitting, dates, units, and road trip fuel costs."
        canonicalUrl="/lifestyle-everyday-calculators"
      />
      <div className="container mx-auto px-4 py-16 max-w-7xl">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl mb-6 shadow-lg">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Lifestyle & Everyday Calculators</h1>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Simplify daily planning with fast, practical calculators designed for everyday life. From shopping sales and splitting bills to tracking milestones and road trip costs.
          </p>
        </motion.div>

        <h2 className="text-2xl font-bold text-white mb-6">Available Lifestyle & Everyday Calculators</h2>
        <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.2 }}>
          {lifestyleCalculators.map((calc, index) => (
            <motion.div key={calc.path} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index * 0.05 }}>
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
        </motion.div>
      
        {/* Educational Lifestyle & Everyday Guidance Section */}
        <div className="mt-16 border-t border-slate-700/60 pt-12 text-slate-300 space-y-10">
          <div>
            <h2 className="text-3xl font-extrabold text-white mb-4">Everyday Calculations: Travel Planning, Shopping & Measurement Standards</h2>
            <p className="text-base text-slate-300 leading-relaxed mb-4">
              Everyday decision-making frequently requires quick mathematical conversions and budgeting calculations. Whether planning fuel expenditure for long-distance road trips, splitting dining checks fairly among friends, or evaluating real sales discounts across stackable promotions, transparent calculation tools save time and prevent financial oversights.
            </p>
            <p className="text-base text-slate-300 leading-relaxed">
              CalcZoon lifestyle calculators combine practical daily utilities with verified scientific conversion factors, ensuring accuracy whether you are converting between metric and imperial units or measuring exact calendrical time differences.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-900/60 border border-slate-700/70 p-6 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-400" /> Practical Utilities & Methodologies
              </h3>
              <ul className="space-y-3 text-sm text-slate-300 leading-relaxed list-disc list-inside">
                <li>
                  <strong>Chronological Age & Dates:</strong> The <Link to="/lifestyle/age-calculator" className="text-amber-400 hover:underline font-semibold">Age Calculator</Link> and <Link to="/lifestyle/date-calculator" className="text-amber-400 hover:underline font-semibold">Date Calculator</Link> handle Gregorian calendar rules, varying month lengths, and leap years. Read our <Link to="/lifestyle/age-calculator" className="text-amber-400 hover:underline font-semibold">Calendrical Math Guide</Link>.
                </li>
                <li>
                  <strong>Retail Savings:</strong> The <Link to="/lifestyle/discount-calculator" className="text-amber-400 hover:underline font-semibold">Discount Calculator</Link> accounts for sequential percentage discounts and sales tax. Review our <Link to="/lifestyle/discount-calculator" className="text-amber-400 hover:underline font-semibold">Smart Shopping & Discounts Guide</Link>.
                </li>
                <li>
                  <strong>Travel & Road Trips:</strong> Estimate gas expenses and cost-per-passenger using our <Link to="/lifestyle/fuel-cost-calculator" className="text-amber-400 hover:underline font-semibold">Fuel Cost Calculator</Link> and check our <Link to="/lifestyle/fuel-cost-calculator" className="text-amber-400 hover:underline font-semibold">Fuel Efficiency Guide</Link>.
                </li>
                <li>
                  <strong>Dining & Hospitality:</strong> Split restaurant bills and customize gratuity percentages easily with our <Link to="/lifestyle/tip-calculator" className="text-amber-400 hover:underline font-semibold">Tip Calculator</Link>.
                </li>
              </ul>
            </div>

            <div className="bg-slate-900/60 border border-slate-700/70 p-6 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-400" /> Standards & Unit Conversion Accuracy
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-3">
                Precision conversions require authoritative conversion ratios rather than rounded approximations:
              </p>
              <ul className="space-y-2 text-sm text-slate-300 leading-relaxed list-disc list-inside">
                <li><strong>NIST SP 811 Standards:</strong> Our <Link to="/lifestyle/unit-converter" className="text-amber-400 hover:underline font-semibold">Unit Converter</Link> implements the National Institute of Standards and Technology constants for length, weight, and volume conversions.</li>
                <li><strong>Temperature Conversions:</strong> Formulas account for exact offsets and ratios between Celsius, Fahrenheit, and absolute Kelvin scales.</li>
                <li><strong>Calendar Month Boundaries:</strong> Month-to-month age duration calculations account for differing day counts (28, 29, 30, or 31 days) to prevent off-by-one errors.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LifestyleCalculators;
