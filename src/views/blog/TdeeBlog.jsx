'use client';

import React from 'react';
import RelatedBlogs from '@/components/blog/RelatedBlogs';
import { Link } from 'react-router-dom';
import { Flame, Utensils, Zap, Activity, ArrowRight, Scale, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Seo from '@/components/Seo';

const TdeeBlog = () => {
  const canonicalUrl = '/blog/tdee-calculator-guide';

  const faqItems = [
    {
      question: 'What is the difference between BMR and TDEE?',
      answer:
        'Basal Metabolic Rate (BMR) is the minimum number of kilocalories your body requires at complete physical and digestive rest to sustain vital organ functions such as breathing, blood circulation, and cellular repair. Total Daily Energy Expenditure (TDEE) is your BMR plus all additional calories burned through daily movement, structured workouts, and food digestion over 24 hours.'
    },
    {
      question: 'Why do US and UK clinical dietitians prefer Mifflin-St Jeor over Harris-Benedict?',
      answer:
        'Published in 1990, the Mifflin-St Jeor equation was calibrated on modern populations with contemporary body composition profiles. A systematic review by the US Academy of Nutrition and Dietetics and UK British Dietetic Association clinical guidance confirm that Mifflin-St Jeor predicts resting metabolic rate within 10% of indirect calorimetry more reliably than the 1919 or 1984 Harris-Benedict formulas.'
    },
    {
      question: 'How do I convert US pounds/inches or UK stone into the metric Mifflin-St Jeor formula?',
      answer:
        'Divide your weight in US pounds by 2.20462 to obtain kilograms (or convert UK stone and pounds by multiplying stone by 14, adding remaining pounds, and dividing by 2.20462). Multiply total height in inches by 2.54 to obtain centimeters (for example, 5 ft 10 in equals 70 inches or 177.8 cm), then plug those exact values into Mifflin-St Jeor.'
    },
    {
      question: 'When should I choose the Katch-McArdle equation instead of Mifflin-St Jeor?',
      answer:
        'The Katch-McArdle formula calculates BMR directly from Lean Body Mass (BMR = 370 + 21.6 × LBM in kg) rather than total scale weight. If you know your body fat percentage within 2% to 3% accuracy—especially if you are a muscular strength athlete or carry higher adiposity—Katch-McArdle prevents total weight from distorting your metabolic baseline.'
    },
    {
      question: 'How do I pick an activity multiplier without overestimating daily calorie burn?',
      answer:
        'Select your Physical Activity Level (PAL) multiplier based on your full 168-hour week rather than solely your gym sessions. If you lift weights three or four times per week for 45 minutes but work at an office desk averaging under 5,500 daily steps, choose Lightly Active (1.375) rather than Moderately Active (1.55) to avoid inflating maintenance calories.'
    },
    {
      question: 'Why did my fat loss plateau even though I am eating 500 kcal below my original TDEE?',
      answer:
        'As you lose weight in pounds, stone, or kilograms, carrying a lighter body reduces both resting organ energy demand and the mechanical cost of walking. Simultaneously, prolonged calorie restriction triggers adaptive thermogenesis, down-regulating Non-Exercise Activity Thermogenesis (NEAT). Recalculate your TDEE after every 10 lbs (4.5 kg or roughly half a stone) of weight change.'
    }
  ];

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://calczoon.com/blog/tdee-calculator-guide'
    },
    headline: 'TDEE & Energy Balance Guide: Mifflin-St Jeor, PAL Multipliers & Deficit Math',
    description:
      'Master Total Daily Energy Expenditure (TDEE) in US pounds/inches and UK stone/kg with Mifflin-St Jeor and Katch-McArdle equations, PAL benchmarks, and worked fat-loss examples.',
    image: 'https://calczoon.com/calczoon-logo-full.png',
    author: {
      '@type': 'Organization',
      name: 'Muhammad Qureshi'
    },
    publisher: {
      '@type': 'Organization',
      name: 'CalcZoon',
      logo: {
        '@type': 'ImageObject',
        url: 'https://calczoon.com/calczoon-logo-full.png'
      }
    },
    datePublished: '2025-11-19',
    dateModified: '2026-12-17'
  };

  return (
    <>
      <Seo
        title="TDEE & Energy Balance: How Daily Calories Are Burned"
        description="Master Total Daily Energy Expenditure (TDEE) in US pounds/inches and UK stone/kg with Mifflin-St Jeor and Katch-McArdle equations, PAL benchmarks, and worked fat-loss examples."
        canonicalUrl={canonicalUrl}
        schema={blogSchema}
        faqSchema={faqItems}
      />
      <article className="bg-gradient-to-b from-slate-900 to-slate-800 text-white min-h-screen">
        <header className="relative border-b border-slate-800">
          <div className="relative h-72 md:h-96 w-full overflow-hidden">
            <img
              alt="Clinical sports nutritionist measuring metabolic expenditure and preparing balanced whole-food meals"
              className="w-full h-full object-cover"
              src="https://images.unsplash.com/photo-1609096458733-95b38583ac4e?auto=format&fit=crop&w=1200&q=80"
              width="1200"
              height="630"
            />
            <div className="absolute inset-0 bg-slate-950/75"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center max-w-4xl mx-auto">
              <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full">
                Clinical Exercise Physiology &amp; Nutrition
              </span>
              <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-4">
                TDEE &amp; Energy Balance Guide: Mifflin-St Jeor, NEAT &amp; Clinical Deficit Math
              </h1>
              <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-300">
                <span>By CalcZoon Editorial &amp; Research Team</span>
                <span>&bull;</span>
                <span>Updated November 2026</span>
                <span>&bull;</span>
                <span>11 min read</span>
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 space-y-12">
          <p className="text-xl text-slate-300 leading-relaxed mb-8 border-l-4 border-primary pl-6">
            Total Daily Energy Expenditure (TDEE) is the total number of kilocalories your body burns in 24 hours across resting organ metabolism, digestion, workouts, and daily movement. Clinicians calculate TDEE by multiplying Basal Metabolic Rate (BMR)—derived via the Mifflin-St Jeor formula—by a Physical Activity Level (PAL) factor from 1.20 to 1.90.
          </p>

          <section className="space-y-4">
            <h2 className="text-3xl font-bold text-primary mb-4 flex items-center">
              <Flame className="mr-3 flex-shrink-0" />
              The Four Thermodynamic Pillars of Daily Human Energy Expenditure
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Human weight regulation is governed by the First Law of Thermodynamics: chemical bond energy ingested from food and drink must equal internal thermal and mechanical work performed plus or minus changes in bodily tissue stores. Whether you track body weight in US pounds (lbs), UK stone and pounds (st/lb), or metric kilograms (kg), running your measurements through our{' '}
              <Link to="/health/tdee-calculator" className="text-primary hover:underline font-semibold">
                Total Daily Energy Expenditure (TDEE) Calculator
              </Link>{' '}
              sums four distinct physiological compartments across a 24-hour cycle:
            </p>
            <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-5 my-6 text-center font-mono text-emerald-400 text-lg">
              TDEE (kcal/day) = BMR + NEAT + TEF + EAT
            </div>

            <h3 className="text-2xl font-bold text-white mt-6">1. Basal Metabolic Rate (BMR): 60% to 70% of Total Expenditure</h3>
            <p className="text-slate-300 leading-relaxed">
              Your Basal Metabolic Rate represents the minimum energy required to sustain life while lying awake at complete physical and digestive rest in a thermoneutral room. Even without lifting a finger, your liver (~27% of BMR), brain (~19%), skeletal muscle (~18%), kidneys (~10%), and heart (~7%) continuously hydrolyze adenosine triphosphate (ATP) to pump sodium-potassium ions across membranes, circulate oxygenated blood, and repair proteins. Because lean skeletal muscle burns roughly 6 kcal per pound (13 kcal/kg) per day at rest compared to just 2 kcal per pound (4.5 kcal/kg) for white adipose tissue, muscular individuals display a significantly higher BMR at the exact same scale weight.
            </p>

            <h3 className="text-2xl font-bold text-white mt-6">2. Non-Exercise Activity Thermogenesis (NEAT): 15% to 30% of TDEE</h3>
            <p className="text-slate-300 leading-relaxed">
              Investigated extensively by endocrinologist Dr. James Levine at the Mayo Clinic, Non-Exercise Activity Thermogenesis captures every calorie expended through movement outside structured workouts: commuting to work, walking the dog, climbing stairs, cooking dinner, standing at a workbench, and unconscious fidgeting. Doubly labeled water studies across US and UK adults demonstrate that NEAT is the most variable slice of human metabolism—varying by up to 1,500 to 2,000 kcal/day between a sedentary remote office worker logging 3,000 steps and an NHS hospital nurse, warehouse technician, or tradesperson logging 15,000 steps.
            </p>

            <h3 className="text-2xl font-bold text-white mt-6">3. Thermic Effect of Food (TEF): 8% to 12% of TDEE</h3>
            <p className="text-slate-300 leading-relaxed">
              Also termed Diet-Induced Thermogenesis, TEF represents the enzymatic energy spent digesting, absorbing, transporting, and storing nutrients across the gastrointestinal tract. Each macronutrient imposes a distinct metabolic tax:
            </p>
            <ul className="list-disc list-inside space-y-2 text-slate-300 pl-2">
              <li>
                <strong className="text-white">Dietary Fats (0% to 3% TEF):</strong> Dietary lipids require minimal chemical modification before esterification into adipose stores, returning 97 to 100 net kcal per 100 kcal consumed.
              </li>
              <li>
                <strong className="text-white">Carbohydrates (5% to 10% TEF):</strong> Glucose oxidation and glycogen synthesis consume moderate ATP, netting 90 to 95 kcal per 100 kcal eaten (high-fiber oats, legumes, and root vegetables sit near the upper 10% expenditure mark).
              </li>
              <li>
                <strong className="text-white">Dietary Protein (20% to 30% TEF):</strong> Peptide cleavage, hepatic deamination, urea synthesis, and myofibrillar protein turnover consume up to 30% of ingested protein calories—one key reason high-protein diets configured in our{' '}
                <Link to="/health/macro-calculator" className="text-primary hover:underline font-semibold">
                  Macro Calculator
                </Link>{' '}
                accelerate fat loss while curbing hunger.
              </li>
            </ul>

            <h3 className="text-2xl font-bold text-white mt-6">4. Exercise Activity Thermogenesis (EAT): 5% to 15% of TDEE</h3>
            <p className="text-slate-300 leading-relaxed">
              EAT measures purposeful athletic conditioning—barbell resistance sessions, 5K parkruns, cycling commutes, or lap swimming. While competitive marathoners or triathletes training two hours daily can push EAT above 25% of total expenditure, for a recreational gym member exercising 3 to 4 hours per week, formal workouts average only 150 to 300 kcal/day when amortized across seven days. You can quantify individual workouts precisely using our{' '}
              <Link to="/health/calories-burned-calculator" className="text-primary hover:underline font-semibold">
                Calories Burned Calculator
              </Link>{' '}
              and our companion{' '}
              <Link to="/blog/met-values-exercise-chart-guide" className="text-primary hover:underline font-semibold">
                MET Values Exercise Chart Guide
              </Link>
              .
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-bold text-primary mb-4 flex items-center">
              <Activity className="mr-3 flex-shrink-0" />
              Clinical BMR Formulas in Metric (kg/cm) &amp; US/UK Imperial (lbs/stone/inches)
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Outside hospital metabolic carts measuring oxygen uptake (VO<sub>2</sub>), both the US National Institutes of Health (NIH) and UK NHS nutrition frameworks rely on validated regression formulas. Before substituting imperial measurements, note the exact unit conversions: <code>1 kg = 2.20462 lbs</code>, <code>1 UK stone = 14 lbs = 6.35029 kg</code>, and <code>1 inch = 2.54 cm</code>.
            </p>

            <h3 className="text-2xl font-bold text-white mt-6">1. The Mifflin-St Jeor Equation (1990 Clinical Gold Standard)</h3>
            <p className="text-slate-300 leading-relaxed">
              Validated across 498 normal-weight, overweight, and obese adults, Mifflin-St Jeor is the top-ranked formula when body fat percentage is unknown. Below are both the standard metric equations and the direct US/UK imperial equivalents:
            </p>
            <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-5 my-4 font-mono text-sm md:text-base text-emerald-300 space-y-2">
              <div>Men (Metric): BMR = (10 &times; kg) + (6.25 &times; cm) &minus; (5 &times; Age) + 5</div>
              <div>Women (Metric): BMR = (10 &times; kg) + (6.25 &times; cm) &minus; (5 &times; Age) &minus; 161</div>
              <div className="pt-2 border-t border-slate-700 text-blue-300">Men (US/UK Imperial): BMR = (4.536 &times; lbs) + (15.875 &times; inches) &minus; (5 &times; Age) + 5</div>
              <div className="text-blue-300">Women (US/UK Imperial): BMR = (4.536 &times; lbs) + (15.875 &times; inches) &minus; (5 &times; Age) &minus; 161</div>
            </div>

            <h3 className="text-2xl font-bold text-white mt-6">2. The Katch-McArdle Lean Body Mass Formula (For Athletes &amp; Known Body Fat %)</h3>
            <p className="text-slate-300 leading-relaxed">
              Standard height-weight formulas cannot tell whether a 200 lb (14 st 4 lb / 90.7 kg) adult is a lean rugby player at 12% body fat or a sedentary commuter at 33% body fat. If you measure your body fat fraction first with our{' '}
              <Link to="/health/body-fat-calculator" className="text-primary hover:underline font-semibold">
                U.S. Navy Body Fat Calculator
              </Link>
              , Katch-McArdle computes BMR directly from Lean Body Mass (LBM), eliminating sex and stature adjustments altogether (for a deep dive, see our{' '}
              <Link to="/blog/mifflin-st-jeor-vs-katch-mcardle-bmr" className="text-primary hover:underline font-semibold">
                Mifflin-St Jeor vs. Katch-McArdle BMR Comparison
              </Link>
              ):
            </p>
            <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-5 my-4 font-mono text-sm md:text-base text-amber-300 space-y-2">
              <div>Lean Body Mass (kg) = Weight (kg) &times; [1 &minus; (Body Fat % / 100)]</div>
              <div>Katch-McArdle BMR (kcal/day) = 370 + (21.6 &times; Lean Body Mass in kg)</div>
              <div>Imperial Equivalent: BMR = 370 + (9.798 &times; Lean Body Mass in lbs)</div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-bold text-primary mb-4 flex items-center">
              <Scale className="mr-3 flex-shrink-0" />
              Physical Activity Level (PAL) Multiplier Benchmark Table
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Match your combined occupational daily step count and weekly workout schedule against the clinical PAL tiers below to convert BMR into maintenance TDEE:
            </p>

            <div className="overflow-x-auto my-6">
              <table className="w-full text-left border-collapse border border-slate-700 rounded-xl overflow-hidden">
                <thead>
                  <tr className="bg-slate-800 text-white">
                    <th className="p-4 border-b border-slate-700 font-semibold">Activity Tier</th>
                    <th className="p-4 border-b border-slate-700 font-semibold">PAL Factor</th>
                    <th className="p-4 border-b border-slate-700 font-semibold">Daily Step Count &amp; Lifestyle Profile</th>
                    <th className="p-4 border-b border-slate-700 font-semibold">Structured Training</th>
                    <th className="p-4 border-b border-slate-700 font-semibold">TDEE (BMR = 1,700 kcal)</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300 text-sm">
                  <tr className="border-b border-slate-700/70 bg-slate-900/40">
                    <td className="p-4 font-bold text-white">Sedentary</td>
                    <td className="p-4 font-mono text-emerald-400">1.20</td>
                    <td className="p-4">&lt; 4,000 steps/day; desk job, car commute, minimal walking</td>
                    <td className="p-4">0–1 light sessions/week</td>
                    <td className="p-4 font-mono">2,040 kcal/day</td>
                  </tr>
                  <tr className="border-b border-slate-700/70 bg-slate-800/30">
                    <td className="p-4 font-bold text-white">Lightly Active</td>
                    <td className="p-4 font-mono text-emerald-400">1.375</td>
                    <td className="p-4">5,000–7,500 steps/day; teacher, retail, or desk worker who walks</td>
                    <td className="p-4">1–3 workouts/week (30–45m)</td>
                    <td className="p-4 font-mono">2,338 kcal/day</td>
                  </tr>
                  <tr className="border-b border-slate-700/70 bg-slate-900/40">
                    <td className="p-4 font-bold text-white">Moderately Active</td>
                    <td className="p-4 font-mono text-emerald-400">1.55</td>
                    <td className="p-4">8,000–10,500 steps/day; active commuter + regular gym routine</td>
                    <td className="p-4">3–5 workouts/week (45–60m)</td>
                    <td className="p-4 font-mono">2,635 kcal/day</td>
                  </tr>
                  <tr className="border-b border-slate-700/70 bg-slate-800/30">
                    <td className="p-4 font-bold text-white">Very Active</td>
                    <td className="p-4 font-mono text-emerald-400">1.725</td>
                    <td className="p-4">11,000–14,500 steps/day; hospital ward nurse, hospitality, athlete</td>
                    <td className="p-4">6–7 vigorous sessions/week</td>
                    <td className="p-4 font-mono">2,933 kcal/day</td>
                  </tr>
                  <tr className="border-b border-slate-700/70 bg-slate-900/40">
                    <td className="p-4 font-bold text-white">Extra Active</td>
                    <td className="p-4 font-mono text-emerald-400">1.90</td>
                    <td className="p-4">15,000+ steps/day; construction trade, postal carrier, 2-a-day sport</td>
                    <td className="p-4">Daily intense labor/sport</td>
                    <td className="p-4 font-mono">3,230 kcal/day</td>
                  </tr>
                  <tr className="bg-slate-800/30">
                    <td className="p-4 font-bold text-white">Endurance Peak</td>
                    <td className="p-4 font-mono text-emerald-400">2.10+</td>
                    <td className="p-4">Competitive marathon, cycling, or triathlon peak volume block</td>
                    <td className="p-4">14+ hours/week endurance</td>
                    <td className="p-4 font-mono">3,570+ kcal/day</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-bold text-primary mb-4 flex items-center">
              <Utensils className="mr-3 flex-shrink-0" />
              Step-by-Step Worked US &amp; UK TDEE Case Studies
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Follow these two worked examples showing exact imperial-to-metric derivations for fat loss and lean muscle gain.
            </p>

            <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-6 my-6 space-y-3">
              <h3 className="text-2xl font-bold text-white">
                Case Study 1 (US Customary Units): Sustainable 1 lb/Week Fat Loss for a 35-Year-Old Woman
              </h3>
              <p className="text-slate-300 text-sm">
                <strong className="text-white">Profile:</strong> Female in Chicago, Age 35, Height = 5 ft 5 in (65 inches = 165.1 cm), Weight = 165 lbs (74.84 kg). She works an office job (~5,500 daily steps) and completes three 40-minute strength sessions weekly (Lightly Active PAL = 1.375). Goal: Lose 1.0 lb (0.45 kg) per week safely per CDC clinical guidelines.
              </p>
              <ol className="list-decimal list-inside space-y-2 text-slate-300 text-sm">
                <li>
                  <strong className="text-white">Calculate Mifflin-St Jeor BMR:</strong>
                  <br />
                  <code>Metric: (10 &times; 74.84) + (6.25 &times; 165.1) &minus; (5 &times; 35) &minus; 161 = 748.4 + 1,031.9 &minus; 175 &minus; 161 = 1,444 kcal/day</code>
                  <br />
                  <code>Imperial check: (4.536 &times; 165) + (15.875 &times; 65) &minus; 175 &minus; 161 = 748.4 + 1,031.9 &minus; 336 = 1,444 kcal/day</code>
                </li>
                <li>
                  <strong className="text-white">Compute Maintenance TDEE:</strong>
                  <br />
                  <code>TDEE = 1,444 kcal &times; 1.375 = 1,986 kcal/day</code>
                </li>
                <li>
                  <strong className="text-white">Set Clinical Calorie Deficit (&minus;500 kcal/day):</strong>
                  <br />
                  Because 1 lb of human adipose tissue stores approximately 3,500 kcal (roughly 7,700 kcal per kg), a <strong>500 kcal/day deficit</strong> (3,500 kcal/week) targets ~1.0 lb/week of fat loss at <strong>1,486 kcal/day</strong>—comfortably above her 1,444 kcal basal metabolic floor, supported by optimal hydration checked in our{' '}
                  <Link to="/health/water-intake-calculator" className="text-primary hover:underline font-semibold">
                    Water Intake Calculator
                  </Link>
                  .
                </li>
              </ol>
            </div>

            <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-6 my-6 space-y-3">
              <h3 className="text-2xl font-bold text-white">
                Case Study 2 (UK Stone &amp; Metric): Lean Muscle Surplus for a 28-Year-Old Male Athlete
              </h3>
              <p className="text-slate-300 text-sm">
                <strong className="text-white">Profile:</strong> Male in Manchester, Age 28, Height = 5 ft 11 in (180.3 cm), Weight = 13 stone 2 lbs (184 lbs = 83.46 kg) at 13% body fat. He walks 9,500 steps daily and lifts weights 5 days/week (Moderately Active PAL = 1.55).
              </p>
              <ol className="list-decimal list-inside space-y-2 text-slate-300 text-sm">
                <li>
                  <strong className="text-white">Compare Mifflin-St Jeor vs. Katch-McArdle BMR:</strong>
                  <br />
                  <code>Mifflin-St Jeor BMR = (10 &times; 83.46) + (6.25 &times; 180.3) &minus; (5 &times; 28) + 5 = 1,826 kcal/day</code>
                  <br />
                  <code>Lean Body Mass = 83.46 kg &times; (1 &minus; 0.13) = 72.61 kg &rarr; Katch-McArdle BMR = 370 + (21.6 &times; 72.61) = 1,938 kcal/day</code> (reflecting +112 kcal/day higher resting burn from above-average muscle tissue).
                </li>
                <li>
                  <strong className="text-white">Calculate Maintenance TDEE &amp; +10% Controlled Hypertrophy Surplus:</strong>
                  <br />
                  <code>TDEE = 1,938 kcal &times; 1.55 = 3,004 kcal/day</code>. Adding a 10% anabolic surplus (+300 kcal/day) yields a daily target of <strong>3,304 kcal/day</strong>, minimizing visceral fat spillover while fueling ~0.5 lb (0.25 kg) of weekly lean tissue gain.
                </li>
              </ol>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-bold text-primary mb-4 flex items-center">
              <ShieldCheck className="mr-3 flex-shrink-0" />
              Adaptive Thermogenesis &amp; Safe Calorie Adjustment Guidelines
            </h2>
            <p className="text-slate-300 leading-relaxed">
              NIH mathematical models developed by Dr. Kevin Hall show that energy balance is dynamic rather than linear. Over 8 to 16 weeks of dieting, circulating leptin and active T3 thyroid hormone decline while unconscious NEAT drops by 150 to 300 kcal/day. Protect lean muscle mass and metabolic rate by keeping your deficit within 15% to 25% of TDEE, maintaining a 7,500+ daily step floor, lifting weights twice or thrice weekly, and cross-checking your weight tier in our{' '}
              <Link to="/health/bmi-calculator" className="text-primary hover:underline font-semibold">
                BMI Calculator
              </Link>{' '}
              and{' '}
              <Link to="/blog/macro-calculator-guide" className="text-primary hover:underline font-semibold">
                Macro Balancing Guide
              </Link>
              .
            </p>

            <div className="overflow-x-auto my-6">
              <table className="w-full text-left border-collapse border border-slate-700 rounded-xl overflow-hidden">
                <thead>
                  <tr className="bg-slate-800 text-white">
                    <th className="p-4 border-b border-slate-700 font-semibold">Body Composition Goal</th>
                    <th className="p-4 border-b border-slate-700 font-semibold">TDEE Adjustment (%)</th>
                    <th className="p-4 border-b border-slate-700 font-semibold">Daily Calorie Delta</th>
                    <th className="p-4 border-b border-slate-700 font-semibold">Target Weekly Rate (US / UK)</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300 text-sm">
                  <tr className="border-b border-slate-700/70 bg-slate-900/40">
                    <td className="p-4 font-bold text-white">Aggressive Cut (BMI &gt; 30)</td>
                    <td className="p-4 font-mono text-amber-400">&minus;25% to &minus;30%</td>
                    <td className="p-4 font-mono">&minus;650 to &minus;850 kcal</td>
                    <td className="p-4">&minus;1.5 to &minus;2.0 lbs/wk (&minus;0.7 to &minus;0.9 kg)</td>
                  </tr>
                  <tr className="border-b border-slate-700/70 bg-slate-800/30">
                    <td className="p-4 font-bold text-white">Standard Sustainable Fat Loss</td>
                    <td className="p-4 font-mono text-emerald-400">&minus;15% to &minus;20%</td>
                    <td className="p-4 font-mono">&minus;350 to &minus;500 kcal</td>
                    <td className="p-4">&minus;0.75 to &minus;1.0 lb/wk (&minus;0.35 to &minus;0.45 kg)</td>
                  </tr>
                  <tr className="border-b border-slate-700/70 bg-slate-900/40">
                    <td className="p-4 font-bold text-white">Body Recomposition</td>
                    <td className="p-4 font-mono text-emerald-400">&minus;5% to 0%</td>
                    <td className="p-4 font-mono">&minus;100 kcal to TDEE</td>
                    <td className="p-4">Scale stable; waist inches/cm drop</td>
                  </tr>
                  <tr className="border-b border-slate-700/70 bg-slate-800/30">
                    <td className="p-4 font-bold text-white">Isocaloric Maintenance</td>
                    <td className="p-4 font-mono text-blue-300">100% of TDEE</td>
                    <td className="p-4 font-mono">&plusmn; 50 kcal</td>
                    <td className="p-4">0.0 lb/kg net 14-day rolling trend</td>
                  </tr>
                  <tr className="border-b border-slate-700/70 bg-slate-900/40">
                    <td className="p-4 font-bold text-white">Lean Hypertrophy (Clean Bulk)</td>
                    <td className="p-4 font-mono text-emerald-400">+8% to +12%</td>
                    <td className="p-4 font-mono">+200 to +350 kcal</td>
                    <td className="p-4">+0.4 to +0.6 lb/wk (+0.2 to +0.27 kg)</td>
                  </tr>
                  <tr className="bg-slate-800/30">
                    <td className="p-4 font-bold text-white">High-Volume Athletic Surplus</td>
                    <td className="p-4 font-mono text-amber-400">+15% to +18%</td>
                    <td className="p-4 font-mono">+400 to +550 kcal</td>
                    <td className="p-4">+0.75 to +1.0 lb/wk (+0.35 to +0.45 kg)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <div className="my-8 bg-slate-900/90 border border-slate-700 rounded-2xl p-8 text-center shadow-xl">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 flex items-center justify-center">
                <Zap className="mr-2 text-emerald-400" />
                Calculate Your Clinical BMR &amp; TDEE Now
              </h2>
              <p className="text-slate-300 max-w-2xl mx-auto mb-6">
                Enter your measurements in US imperial or UK/metric units to compute your exact Mifflin-St Jeor BMR, maintenance TDEE, and personalized fat-loss or muscle-gain targets.
              </p>
              <Button asChild size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-3 rounded-xl shadow-lg">
                <Link to="/health/tdee-calculator" className="inline-flex items-center gap-2">
                  Open Free TDEE Calculator <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
            </div>
          </section>

          <section className="space-y-6 pt-6 border-t border-slate-700">
            <h2 className="text-3xl font-bold text-white">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqItems.map((item, idx) => (
                <div key={idx} className="bg-slate-800/60 border border-slate-700 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{item.question}</h3>
                  <p className="text-slate-300 leading-relaxed">{item.answer}</p>
                </div>
              ))}
            </div>
          </section>

          
          <section aria-label="Official Reference Sources" className="mt-8 pt-6 border-t border-slate-800 text-xs text-slate-400">
            <p><strong className="text-slate-200">Official Reference Sources:</strong> <a href="https://pubmed.ncbi.nlm.nih.gov/2305711/" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">Mifflin-St Jeor (1990) - PubMed</a></p>
          </section>

          <RelatedBlogs currentPath="/blog/tdee-calculator-guide" category="health" />
        </div>
      </article>
    </>
  );
};

export default TdeeBlog;
