'use client';

import React from 'react';
import Seo from '@/components/Seo';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { HeartPulse, ArrowRight, ShieldCheck, BookOpen } from 'lucide-react';
import Faq from '@/components/Faq';

const healthCalculators = [
  {
    name: 'BMI Calculator',
    description:
      'Calculate your Body Mass Index (BMI), ponderal index, and World Health Organization (WHO) / NHS / CDC adult weight classification.',
    path: '/health/bmi-calculator',
  },
  {
    name: 'TDEE Calculator',
    description:
      'Determine your Total Daily Energy Expenditure, Basal Metabolic Rate (BMR), and calorie targets for fat loss or muscle gain.',
    path: '/health/tdee-calculator',
  },
  {
    name: 'Macro Calculator',
    description:
      'Plan daily grams of protein, carbohydrates, and dietary fats tailored to cutting, maintenance, bulking, or body recomposition.',
    path: '/health/macro-calculator',
  },
  {
    name: 'Body Fat Calculator',
    description:
      'Estimate body fat percentage, fat mass, and lean body mass using the U.S. Navy tape measurement circumference equation.',
    path: '/health/body-fat-calculator',
  },
  {
    name: 'Calories Burned Calculator',
    description:
      'Calculate exact exercise energy expenditure across walking, running, cycling, strength training, and daily activities using MET values.',
    path: '/health/calories-burned-calculator',
  },
  {
    name: 'Water Intake Calculator',
    description:
      'Determine optimal daily fluid and hydration intake in liters and US/UK fluid ounces based on body weight, workout duration, and climate.',
    path: '/health/water-intake-calculator',
  },
  {
    name: 'Pregnancy Due Date Calculator',
    description:
      'Estimate your expected delivery date, gestational age, and trimester milestones by LMP, custom cycle length, conception, or IVF transfer.',
    path: '/health/pregnancy-due-date-calculator',
  },
];

const healthGuides = [
  { title: 'Mifflin-St Jeor vs. Katch-McArdle BMR & TDEE Comparison', path: '/blog/mifflin-st-jeor-vs-katch-mcardle-bmr' },
  { title: 'TDEE & Energy Balance: How Daily Calories Are Burned', path: '/blog/tdee-calculator-guide' },
  { title: 'Protein Intake for Fat Loss: Grams per Pound vs. Kilogram', path: '/blog/protein-intake-fat-loss-macro-guide' },
  { title: 'How to Count & Balance Macros for Fitness Goals', path: '/blog/macro-calculator-guide' },
  { title: 'U.S. Navy Body Fat Formula Accuracy vs. DEXA Scans', path: '/blog/us-navy-body-fat-formula-accuracy' },
  { title: 'Body Fat Percentage Guide: Measurement Methods & Health', path: '/blog/us-navy-body-fat-formula-accuracy' },
  { title: 'Understanding BMI: Clinical History, Ranges & Health', path: '/blog/understanding-bmi' },
  { title: 'Pregnancy Due Date: Naegele’s Rule vs. IVF Embryo Transfer', path: '/blog/pregnancy-due-date-naegele-vs-ivf-guide' },
  { title: 'Pregnancy Milestones: Trimesters & Fetal Development', path: '/blog/pregnancy-due-date-naegele-vs-ivf-guide' },
  { title: 'MET Values Exercise Chart & Calories Burned Guide', path: '/blog/met-values-exercise-chart-guide' },
  { title: 'How Exercise Burns Calories: MET Values & Energy Guide', path: '/blog/met-values-exercise-chart-guide' },
  { title: 'Daily Water Intake: The Science of Proper Hydration', path: '/blog/water-intake-guide' },
];

const healthFaqs = [
  {
    question: 'Why should I use both the BMI Calculator and the U.S. Navy Body Fat Calculator?',
    answer:
      'Body Mass Index (BMI = kg / m²) is a rapid population-level screening metric for weight-to-height proportion, but it cannot distinguish between skeletal muscle mass and adipose fat tissue. Pairing BMI with the U.S. Navy Body Fat Calculator—which measures neck, waist, and hip circumferences relative to height—identifies whether an elevated BMI is due to athletic muscularity or excess visceral adiposity.',
  },
  {
    question: 'Which equation is most accurate for estimating TDEE and Basal Metabolic Rate?',
    answer:
      'The Academy of Nutrition and Dietetics found the Mifflin-St Jeor equation (1990) to be the most accurate BMR predictor for general adults when body fat percentage is unknown. However, if you know your body fat percentage from our Body Fat Calculator, the Katch-McArdle equation—which calculates resting metabolism directly from Lean Body Mass (LBM)—is more accurate for lean or muscular individuals.',
  },
  {
    question: 'How does the Pregnancy Due Date Calculator adjust for irregular menstrual cycles or IVF?',
    answer:
      'Standard Naegele’s Rule assumes a 28-day menstrual cycle with ovulation on day 14 (LMP + 280 days). When your cycle length differs from 28 days, our calculator applies Parikh’s formula (LMP + 280 days + [Cycle Length − 28 days]) to account for earlier or later ovulation. For IVF pregnancies, it uses exact embryonic age (+263 days for a Day-3 transfer or +261 days for a Day-5 blastocyst transfer), aligned with ACOG and NHS dating standards.',
  },
  {
    question: 'How are exercise calories burned calculated from MET values?',
    answer:
      'Metabolic Equivalent of Task (MET) measures the energy cost of physical activities as a multiple of resting metabolic rate (1 MET ≈ 3.5 mL O₂/kg/min). Our Calories Burned Calculator uses the clinical ACSM/Ainsworth formula: Calories/min = (MET × 3.5 × Body Weight in kg) / 200, multiplied by exercise duration in minutes.',
  },
  {
    question: 'How much protein do I need per day when cutting body fat versus building muscle?',
    answer:
      'Published sports nutrition literature (ISSN Position Stand) recommends 1.6 to 2.2 grams of protein per kilogram of body weight (0.73 to 1.0 g/lb) daily to preserve lean muscle mass during a calorie deficit or maximize myofibrillar protein synthesis during resistance training. Our Macro Calculator lets you customize protein, fat, and carbohydrate ratios for your exact goal.',
  },
];

const HealthCalculators = () => {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: healthFaqs.map((item) => ({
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
        title="Health & Fitness Calculators: BMI, TDEE, Macros & Pregnancy | CalcZoon"
        description="Explore CalcZoon's 7 clinical health and fitness calculators for BMI, TDEE, macronutrients, U.S. Navy body fat, exercise calories burned, hydration, and pregnancy due dates."
        canonicalUrl="/health-fitness-calculators"
        schema={faqSchema}
      />
      <div className="container mx-auto px-4 py-12 max-w-7xl space-y-16">
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-rose-500 to-pink-600 rounded-2xl mb-6 shadow-lg">
            <HeartPulse className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Health &amp; Fitness Calculators
          </h1>

          {/* 40-60 Word Direct Answer Block */}
          <div className="bg-slate-900/70 border-l-4 border-rose-400 p-5 rounded-r-2xl text-left shadow-lg">
            <p className="text-sm md:text-base text-slate-200 leading-relaxed">
              <strong>Direct Summary:</strong> CalcZoon&apos;s <strong>Health &amp; Fitness Calculators Hub</strong> provides 7 clinical-grade tools for metabolic energy expenditure (TDEE/BMR), macronutrient planning, U.S. Navy body fat estimation, WHO/NHS/CDC Body Mass Index screening, Ainsworth MET exercise burn, daily hydration, and ACOG/NHS pregnancy dating. Every tool supports Metric and US/UK Imperial units with 100% browser-local privacy.
            </p>
          </div>
        </motion.div>

        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
            Available Health &amp; Fitness Calculators (7 Active Tools)
          </h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {healthCalculators.map((calc, index) => (
              <motion.div
                key={calc.path}
                initial={{ opacity: 1, y: 0 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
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
          
      <section aria-label="Health Calculators Overview" className="mt-12 p-8 bg-slate-900/60 border border-slate-700/80 rounded-2xl space-y-5 text-slate-300 leading-relaxed max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-white">Evidence-Based Health, Nutrition &amp; Clinical Calculators</h2>
        <p>
          Online health tools are often built on oversimplified rules of thumb that ignore individual physiology. At CalcZoon, every health and fitness calculator is grounded in published clinical research and consensus guidelines from organizations such as the World Health Organization (WHO), the American College of Obstetricians and Gynecologists (ACOG), the NHS, and the Compendium of Physical Activities. All calculations run locally in your browser so your weight, body measurements, and health milestones remain completely private.
        </p>
        <h3 className="text-xl font-semibold text-white">Energy Balance, Macros &amp; Body Composition</h3>
        <p>
          Sustainable fat loss, muscle hypertrophy, and athletic performance start with accurate energy expenditure data. Our <a href="/health/tdee-calculator" className="text-sky-400 hover:underline">TDEE Calculator</a> computes your Basal Metabolic Rate (BMR) using both the Mifflin-St Jeor equation (validated as the most accurate predictive formula for general populations) and the Katch-McArdle equation (ideal if you know your lean body mass). Once you have your maintenance calories, our <a href="/health/macro-calculator" className="text-sky-400 hover:underline">Macro Calculator</a> translates your daily target into exact grams of protein, carbohydrates, and dietary fat—supporting both US (lbs) and UK (kg/stone) benchmarks.
        </p>
        <p>
          To track body composition beyond simple scale weight, our <a href="/health/bmi-calculator" className="text-sky-400 hover:underline">BMI Calculator</a> provides standard WHO/CDC/NHS weight-for-height classifications, while our <a href="/health/body-fat-calculator" className="text-sky-400 hover:underline">Body Fat Calculator</a> applies the U.S. Navy circumference method using neck, waist, and hip measurements. For active individuals, our <a href="/health/calories-burned-calculator" className="text-sky-400 hover:underline">Calories Burned Calculator</a> uses standardized MET (Metabolic Equivalent of Task) values, and our <a href="/health/water-intake-calculator" className="text-sky-400 hover:underline">Water Intake Calculator</a> estimates daily fluid needs in both fluid ounces (fl oz) and liters.
        </p>
        <h3 className="text-xl font-semibold text-white">Obstetric &amp; Pregnancy Dating</h3>
        <p>
          Expectant parents can use our <a href="/health/pregnancy-due-date-calculator" className="text-sky-400 hover:underline">Pregnancy Due Date Calculator</a> to estimate their Estimated Due Date (EDD) and track trimester milestones. It supports Last Menstrual Period (LMP) dating via Naegele's Rule, irregular cycle adjustments via Parikh's Formula, and exact Day-3 or Day-5 IVF embryo transfer dating per ACOG Committee Opinion No. 700. Review all underlying clinical citations on our <a href="/scientific-references" className="text-sky-400 hover:underline">Scientific References</a> page.
        </p>
      </section>
</motion.div>
        </section>

        {/* Static Health Calculator Comparison Table */}
        <section className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 md:p-10 space-y-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
              Clinical Health &amp; Fitness Calculator Comparison Matrix
            </h2>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              Each physiological metric answers a distinct wellness question. Compare our 7 health calculators below by their published clinical equation, required bodily measurements, and ideal application.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-700 bg-slate-800/70 text-white">
                  <th className="p-3.5 font-bold">Calculator</th>
                  <th className="p-3.5 font-bold">Validated Clinical Equation / Standard</th>
                  <th className="p-3.5 font-bold">Required Measurements</th>
                  <th className="p-3.5 font-bold">Primary Clinical / Fitness Output</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                <tr className="hover:bg-slate-800/30">
                  <td className="p-3.5 font-semibold text-rose-400">
                    <Link to="/health/bmi-calculator" className="hover:underline">BMI Calculator</Link>
                  </td>
                  <td className="p-3.5">Quetelet Index (kg/m&sup2;) &amp; WHO Adult Thresholds</td>
                  <td className="p-3.5">Height, body weight (lbs/ft-in or kg/cm)</td>
                  <td className="p-3.5">BMI score, WHO weight category &amp; healthy weight range</td>
                </tr>
                <tr className="hover:bg-slate-800/30">
                  <td className="p-3.5 font-semibold text-rose-400">
                    <Link to="/health/tdee-calculator" className="hover:underline">TDEE Calculator</Link>
                  </td>
                  <td className="p-3.5">Mifflin-St Jeor (1990) &amp; Katch-McArdle BMR &times; PAL</td>
                  <td className="p-3.5">Age, sex, height, weight, physical activity level</td>
                  <td className="p-3.5">Resting BMR, maintenance TDEE &amp; deficit/surplus targets</td>
                </tr>
                <tr className="hover:bg-slate-800/30">
                  <td className="p-3.5 font-semibold text-rose-400">
                    <Link to="/health/macro-calculator" className="hover:underline">Macro Calculator</Link>
                  </td>
                  <td className="p-3.5">Atwater Energy Factors (4 kcal/g P &amp; C, 9 kcal/g Fat)</td>
                  <td className="p-3.5">Daily calorie target, fitness goal, dietary preference</td>
                  <td className="p-3.5">Daily grams of protein, carbohydrates, and dietary fat</td>
                </tr>
                <tr className="hover:bg-slate-800/30">
                  <td className="p-3.5 font-semibold text-rose-400">
                    <Link to="/health/body-fat-calculator" className="hover:underline">Body Fat Calculator</Link>
                  </td>
                  <td className="p-3.5">Hodgdon &amp; Beckett (1984) U.S. Navy Circumference Log10</td>
                  <td className="p-3.5">Sex, height, weight, neck, waist (&amp; hip for women)</td>
                  <td className="p-3.5">Body fat %, fat mass, lean body mass &amp; ACE category</td>
                </tr>
                <tr className="hover:bg-slate-800/30">
                  <td className="p-3.5 font-semibold text-rose-400">
                    <Link to="/health/calories-burned-calculator" className="hover:underline">Calories Burned</Link>
                  </td>
                  <td className="p-3.5">Ainsworth Compendium METs: (MET &times; 3.5 &times; kg)/200 &times; min</td>
                  <td className="p-3.5">Body weight, specific exercise/activity, duration</td>
                  <td className="p-3.5">Total kilocalories expended per workout session</td>
                </tr>
                <tr className="hover:bg-slate-800/30">
                  <td className="p-3.5 font-semibold text-rose-400">
                    <Link to="/health/water-intake-calculator" className="hover:underline">Water Intake Calculator</Link>
                  </td>
                  <td className="p-3.5">NAM / EFSA Baseline (35 mL/kg) + Sweat &amp; Climate Offset</td>
                  <td className="p-3.5">Body weight, daily exercise minutes, ambient climate</td>
                  <td className="p-3.5">Recommended daily fluid intake in liters, fl oz, and cups</td>
                </tr>
                <tr className="hover:bg-slate-800/30">
                  <td className="p-3.5 font-semibold text-rose-400">
                    <Link to="/health/pregnancy-due-date-calculator" className="hover:underline">Pregnancy Due Date</Link>
                  </td>
                  <td className="p-3.5">Naegele&apos;s Rule (1812), Parikh Cycle Formula &amp; ACOG/NHS</td>
                  <td className="p-3.5">LMP date + cycle length, conception date, or IVF transfer</td>
                  <td className="p-3.5">Estimated due date (EDD), gestational week &amp; trimester milestones</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Educational Methodology & Health Guidance Section */}
        <section className="text-slate-300 space-y-10">
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 md:p-10 space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white">
              Understanding Energy Balance, Body Composition &amp; Clinical Screening
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              Effective nutrition and physical training depend on combining complementary physiological biomarkers rather than relying on scale weight alone. Thermodynamics dictates that human body mass shifts according to net energy balance—the difference between dietary energy intake and Total Daily Energy Expenditure (TDEE). Your Basal Metabolic Rate (BMR) accounts for roughly 60% to 70% of total daily calorie burn to maintain vital organ function at rest, while Non-Exercise Activity Thermogenesis (NEAT), the Thermic Effect of Food (TEF), and structured exercise make up the remainder.
            </p>
            <p className="text-base text-slate-300 leading-relaxed">
              However, calorie balance only dictates <em>how much</em> weight changes, whereas macronutrient partitioning and resistance stimulus dictate <em>what kind</em> of tissue changes. By combining our{' '}
              <Link to="/health/body-fat-calculator" className="text-rose-400 hover:underline font-semibold">
                U.S. Navy Body Fat Calculator
              </Link>{' '}
              with the{' '}
              <Link to="/health/tdee-calculator" className="text-rose-400 hover:underline font-semibold">
                TDEE Calculator
              </Link>{' '}
              and{' '}
              <Link to="/health/macro-calculator" className="text-rose-400 hover:underline font-semibold">
                Macro Calculator
              </Link>
              , you can establish a sustainable 300 to 500 kcal deficit with sufficient dietary protein (0.73–1.0 g/lb or 1.6–2.2 g/kg) to oxidize adipose tissue while preserving skeletal muscle mass.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-900/60 border border-slate-700/70 p-6 md:p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <HeartPulse className="w-5 h-5 text-rose-400" /> Evidence-Based Formulas &amp; Clinical Citations
              </h3>
              <ul className="space-y-3 text-sm md:text-base text-slate-300 leading-relaxed list-disc list-inside">
                <li>
                  <strong>Resting &amp; Active Expenditure:</strong> Our TDEE engine pairs the Mifflin-St Jeor (1990) equation with standard Physical Activity Level (PAL) multipliers, while our{' '}
                  <Link to="/health/calories-burned-calculator" className="text-rose-400 hover:underline font-semibold">
                    Calories Burned Calculator
                  </Link>{' '}
                  uses task-specific MET values from the Ainsworth Compendium of Physical Activities.
                </li>
                <li>
                  <strong>Anthropometric Body Composition:</strong> The Hodgdon &amp; Beckett (1984) logarithmic circumference equations estimate body fat within &plusmn;3.5% of hydrostatic weighing using only a flexible tape measure.
                </li>
                <li>
                  <strong>Obstetric Gestational Dating:</strong> Our{' '}
                  <Link to="/health/pregnancy-due-date-calculator" className="text-rose-400 hover:underline font-semibold">
                    Pregnancy Due Date Calculator
                  </Link>{' '}
                  aligns with ACOG Committee Opinion No. 700, NHS antenatal guidelines, and Parikh&apos;s (2007) cycle-length adjustment for non-28-day ovulatory cycles.
                </li>
              </ul>
            </div>

            <div className="bg-slate-900/60 border border-slate-700/70 p-6 md:p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-rose-400" /> Clinical Limitations &amp; Individual Biological Variance
              </h3>
              <p className="text-sm md:text-base text-slate-300 leading-relaxed mb-3">
                All quantitative health tools are population-calibrated screening models and educational aids, not medical diagnostics:
              </p>
              <ul className="space-y-2.5 text-sm md:text-base text-slate-300 leading-relaxed list-disc list-inside">
                <li>
                  <strong>Ethnic &amp; Age BMI Nuances:</strong> South Asian and East Asian populations experience elevated cardiometabolic risk at lower BMI cutoffs (overweight &ge; 23.0 kg/m&sup2; per WHO/NHS guidance), whereas older adults (65+) benefit from slightly higher protective reserves.
                </li>
                <li>
                  <strong>Metabolic Adaptation:</strong> Prolonged caloric restriction reduces resting energy expenditure via adaptive thermogenesis, requiring periodic TDEE recalculation every 4 to 6 weeks.
                </li>
                <li>
                  <strong>Medical Supervision:</strong> Always consult a licensed physician, NHS GP, obstetrician, or registered dietitian before initiating aggressive caloric deficits or prenatal care regimens.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Companion In-Depth Health & Fitness Blog Guides */}
        <section className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 md:p-10">
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="w-6 h-6 text-rose-400" />
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              In-Depth Health, Nutrition &amp; Physiology Guides
            </h2>
          </div>
          <p className="text-slate-300 text-sm md:text-base mb-6">
            Explore our complete library of science-backed health guides covering metabolic equations, protein intake per pound vs. kilogram, DEXA versus U.S. Navy tape accuracy, IVF vs. LMP due dates, and MET exercise tables:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {healthGuides.map((guide) => (
              <Link
                key={guide.path}
                to={guide.path}
                className="flex items-center justify-between p-3.5 rounded-xl bg-slate-800/50 border border-slate-700/60 hover:border-rose-500/50 hover:bg-slate-800 transition-all group"
              >
                <span className="text-sm font-medium text-slate-200 group-hover:text-rose-400 transition-colors pr-2">
                  {guide.title}
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-rose-400 group-hover:translate-x-0.5 transition-all shrink-0" />
              </Link>
            ))}
          </div>
        </section>

        <Faq items={healthFaqs} />
      </div>
    </>
  );
};

export default HealthCalculators;
