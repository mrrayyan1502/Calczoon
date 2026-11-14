'use client';

import React from 'react';
import Seo from '@/components/Seo';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { HeartPulse, ArrowRight } from 'lucide-react';

const healthCalculators = [
  { name: 'BMI Calculator', description: 'Calculate your Body Mass Index (BMI) and WHO clinical weight category.', path: '/health/bmi-calculator' },
  { name: 'TDEE Calculator', description: 'Determine your Total Daily Energy Expenditure and baseline maintenance calories.', path: '/health/tdee-calculator' },
  { name: 'Macro Calculator', description: 'Plan daily grams of protein, carbohydrates, and fats for your fitness goal.', path: '/health/macro-calculator' },
  { name: 'Body Fat Calculator', description: 'Estimate body fat percentage and lean muscle mass using the U.S. Navy method.', path: '/health/body-fat-calculator' },
  { name: 'Calories Burned Calculator', description: 'Calculate calories burned across walking, running, cycling, and workouts.', path: '/health/calories-burned-calculator' },
  { name: 'Water Intake Calculator', description: 'Calculate daily hydration requirements based on weight and activity levels.', path: '/health/water-intake-calculator' },
];

const HealthCalculators = () => {
  return (
    <>
      <Seo
        title="Health and Fitness Calculators Online - CalcZoon"
        description="Explore science-backed health and fitness calculators including BMI, TDEE, macronutrients, body fat, calorie expenditure, and hydration."
        canonicalUrl="/health-fitness-calculators"
      />
      <div className="container mx-auto px-4 py-16 max-w-7xl">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-rose-500 to-pink-600 rounded-2xl mb-6 shadow-lg">
            <HeartPulse className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Health & Fitness Calculators</h1>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Achieve your fitness and wellness goals with evidence-based calculators. Understand your metabolism, track daily caloric demands, and establish targeted macronutrient plans.
          </p>
        </motion.div>

        <h2 className="text-2xl font-bold text-white mb-6">Available Health & Fitness Calculators</h2>
        <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.2 }}>
          {healthCalculators.map((calc, index) => (
            <motion.div key={calc.path} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index * 0.05 }}>
              <Link to={calc.path} className="block h-full">
                <Card className="bg-slate-800/40 border-slate-700/50 h-full hover:bg-slate-800 hover:border-rose-500/50 transition-all duration-300 group flex flex-col justify-between p-6 rounded-2xl shadow-xl">
                  <div>
                    <CardHeader className="p-0 mb-4">
                      <CardTitle className="text-xl font-bold text-white group-hover:text-rose-400 transition-colors flex items-center justify-between">
                        <span>{calc.name}</span>
                        <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-rose-400 group-hover:translate-x-1 transition-all" />
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                      <p className="text-sm text-slate-300 leading-relaxed">{calc.description}</p>
                    </CardContent>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-700/40 text-xs font-semibold text-rose-400 flex items-center justify-between">
                    <span>Use Calculator</span>
                    <span>&rarr;</span>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      
        {/* Educational Methodology & Health Guidance Section */}
        <div className="mt-16 border-t border-slate-700/60 pt-12 text-slate-300 space-y-10">
          <div>
            <h2 className="text-3xl font-extrabold text-white mb-4">Understanding Energy Balance, Body Composition & Clinical Metrics</h2>
            <p className="text-base text-slate-300 leading-relaxed mb-4">
              Quantitative health assessment requires examining multiple complementary physiological markers rather than relying on a single number. Energy balance—the relationship between calories consumed and calories expended—governs body mass changes over time. Your Basal Metabolic Rate (BMR) represents the baseline energy needed to sustain vital organ functions at complete rest, while your Total Daily Energy Expenditure (TDEE) accounts for occupational movement and structured exercise.
            </p>
            <p className="text-base text-slate-300 leading-relaxed">
              Similarly, while Body Mass Index (BMI) is widely utilized by global health authorities for epidemiological screening, it does not distinguish between skeletal muscle mass and adipose tissue. Pairing BMI with body composition metrics provides a much clearer picture of overall metabolic health.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-900/60 border border-slate-700/70 p-6 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                <HeartPulse className="w-5 h-5 text-rose-400" /> Evidence-Based Formulas & Health Guidelines
              </h3>
              <ul className="space-y-3 text-sm text-slate-300 leading-relaxed list-disc list-inside">
                <li>
                  <strong>Metabolic Rate & TDEE:</strong> Our <Link to="/health/tdee-calculator" className="text-rose-400 hover:underline font-semibold">TDEE Calculator</Link> utilizes the validated Mifflin-St Jeor equation to estimate resting energy needs. Learn more in our <Link to="/blog/tdee-calculator-guide" className="text-rose-400 hover:underline font-semibold">TDEE & Metabolism Guide</Link>.
                </li>
                <li>
                  <strong>Body Composition & Adiposity:</strong> The <Link to="/health/body-fat-calculator" className="text-rose-400 hover:underline font-semibold">Body Fat Calculator</Link> applies the US Navy circumference method to estimate body fat percentage without expensive clinical scans. Read our <Link to="/blog/body-fat-percentage-guide" className="text-rose-400 hover:underline font-semibold">Body Fat Percentage Guide</Link>.
                </li>
                <li>
                  <strong>Macronutrient Partitioning:</strong> The <Link to="/health/macro-calculator" className="text-rose-400 hover:underline font-semibold">Macro Calculator</Link> translates daily caloric goals into optimal protein, carbohydrate, and fat targets. Review our <Link to="/blog/macro-calculator-guide" className="text-rose-400 hover:underline font-semibold">Guide to Counting Macros</Link>.
                </li>
                <li>
                  <strong>Clinical Screening:</strong> Calculate your baseline weight category with our <Link to="/health/bmi-calculator" className="text-rose-400 hover:underline font-semibold">BMI Calculator</Link> and read our clinical overview in <Link to="/blog/understanding-bmi" className="text-rose-400 hover:underline font-semibold">Understanding BMI</Link>.
                </li>
              </ul>
            </div>

            <div className="bg-slate-900/60 border border-slate-700/70 p-6 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                <HeartPulse className="w-5 h-5 text-rose-400" /> Clinical Limitations & Individual Variation
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-3">
                Online health calculators provide evidence-based estimates to assist personal wellness planning, but individual biology introduces natural variance:
              </p>
              <ul className="space-y-2 text-sm text-slate-300 leading-relaxed list-disc list-inside">
                <li><strong>Athletic Muscularity:</strong> Highly trained individuals with elevated lean mass may register in the "overweight" BMI range despite having healthy body fat percentages.</li>
                <li><strong>Pregnancy Dating:</strong> Our <Link to="/health/pregnancy-due-date-calculator" className="text-rose-400 hover:underline font-semibold">Pregnancy Due Date Calculator</Link> uses Naegele's rule with Parikh's cycle adjustment; clinical ultrasound remains the definitive dating standard.</li>
                <li><strong>Hydration Dynamics:</strong> Daily water requirements estimated by our <Link to="/health/water-intake-calculator" className="text-rose-400 hover:underline font-semibold">Water Intake Calculator</Link> fluctuate with ambient temperature and electrolyte balance.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HealthCalculators;
