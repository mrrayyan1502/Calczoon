'use client';

import React from 'react';
import { Clock, User, Calendar, ArrowLeft, Flame, Activity, CheckCircle2, HelpCircle, Droplet } from 'lucide-react';
import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import RelatedBlogs from '@/components/blog/RelatedBlogs';

const MetValuesExerciseChartGuide = () => {
  const canonicalUrl = '/blog/met-values-exercise-chart-guide';
  const pageTitle = 'MET Values Exercise Chart & Calories Burned Formula Guide';
  const pageDescription = 'Explore the Ainsworth Compendium MET values exercise chart for 30+ workouts. Learn the clinical formula kcal/min = (MET x Weight_kg x 3.5) / 200 for US lbs and UK kg/stone.';

  const faqItems = [
    {
      question: 'What does 1.0 MET mean in exercise physiology?',
      answer: 'One Metabolic Equivalent of Task (1.0 MET) represents the resting oxygen uptake and energy expenditure of an average adult sitting quietly in a chair. Clinically, 1.0 MET equals 3.5 milliliters of oxygen consumed per kilogram of body weight per minute (3.5 ml O2/kg/min), which translates to roughly 1.05 kilocalories per kilogram per hour (or 0.48 kcal per pound per hour). An exercise rated at 8.0 METs demands eight times your quiet resting metabolic rate.'
    },
    {
      question: 'Why does the clinical MET calorie formula multiply by 3.5 and divide by 200?',
      answer: 'In indirect calorimetry, human skeletal muscle liberates approximately 5.0 kilocalories of energy for every 1.0 liter (1,000 milliliters) of oxygen consumed across a mixed carbohydrate-and-fat respiratory exchange ratio. Multiplying METs by body weight in kilograms and 3.5 gives milliliters of oxygen per minute. Dividing by 1,000 converts milliliters into liters, and multiplying by 5 kcal/L yields calories per minute. Algebraically, multiplying by 5/1,000 simplifies directly to dividing by 200: kcal/min = (MET x Weight_kg x 3.5) / 200.'
    },
    {
      question: 'How do I convert US pounds (lbs) or UK stone into kilograms for the MET equation?',
      answer: 'To convert US pounds to kilograms, divide your weight in pounds by 2.20462 (for example, 165 lbs / 2.20462 = 74.84 kg). If you weigh yourself in UK stone and pounds, first multiply stone by 14 and add the remaining pounds (for example, 14 stone 4 lbs = 200 lbs), then divide by 2.20462 to get 90.72 kg.'
    },
    {
      question: 'What is the difference between gross calories burned and net exercise calories?',
      answer: 'Gross exercise calories include both the active mechanical energy of your workout and the baseline resting calories you would have burned sitting still during that same time window. Net exercise calories subtract the 1.0 MET resting baseline—Net kcal/min = [(MET - 1.0) x Weight_kg x 3.5] / 200—so you only count the extra energy burned above your sedentary TDEE. Always use net calories when adding individual workouts to a sedentary daily calorie target to avoid double-counting your Basal Metabolic Rate.'
    },
    {
      question: 'Why do gym cardio machines and wrist fitness trackers overestimate calorie burn?',
      answer: 'Commercial treadmills, ellipticals, and stationary bikes display gross calories rather than net active calories, often rely on generic default weights when users skip profile setup, and fail to subtract mechanical unloading when users lean on handrails (which cuts oxygen uptake by 20% to 25%). Optical wrist trackers infer energy expenditure from heart rate, which can spike due to ambient heat, dehydration, or caffeine even when mechanical power output remains low.'
    },
    {
      question: 'How many MET-minutes per week do US CDC and UK NHS physical activity guidelines recommend?',
      answer: 'Both the US Department of Health and Human Services (CDC) and the UK Chief Medical Officers (NHS) recommend at least 150 minutes of moderate-intensity aerobic activity (3.0 to 5.9 METs) or 75 minutes of vigorous-intensity activity (6.0+ METs) per week, plus two weekly muscle-strengthening sessions. Expressed in metabolic volume, this equates to 500 to 1,000 MET-minutes per week for foundational cardiovascular protection, with 1,000 to 2,000 MET-minutes optimal for visceral fat loss.'
    }
  ];

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://calczoon.com${canonicalUrl}`
    },
    headline: pageTitle,
    description: pageDescription,
    image: 'https://calczoon.com/calczoon-logo-full.png',
    author: {
      '@type': 'Organization',
      name: 'CalcZoon Editorial & Research Team'
    },
    publisher: {
      '@type': 'Organization',
      name: 'CalcZoon',
      logo: {
        '@type': 'ImageObject',
        url: 'https://calczoon.com/calczoon-logo-full.png'
      }
    },
    datePublished: '2026-12-01',
    dateModified: '2026-12-17'
  };

  const metChartRows = [
    { cat: 'Daily NEAT', act: 'Sleeping quietly', met: '0.95', c59: 59, c75: 75, c91: 91 },
    { cat: 'Daily NEAT', act: 'Sitting quietly / watching TV', met: '1.3', c59: 81, c75: 102, c91: 124 },
    { cat: 'Daily NEAT', act: 'Office desk work / computer typing', met: '1.5', c59: 93, c75: 118, c91: 143 },
    { cat: 'Daily NEAT', act: 'Standing desk / cooking meal prep', met: '1.8', c59: 112, c75: 142, c91: 172 },
    { cat: 'Daily NEAT', act: 'Casual walking (2.0 mph / 3.2 km/h)', met: '2.8', c59: 173, c75: 221, c91: 268 },
    { cat: 'Daily NEAT', act: 'Housework (vacuuming, mopping floors)', met: '3.3', c59: 204, c75: 260, c91: 315 },
    { cat: 'Daily NEAT', act: 'Lawn mowing / active gardening', met: '3.8', c59: 235, c75: 299, c91: 363 },
    { cat: 'Daily NEAT', act: 'Brisk walking (3.5 mph / 5.6 km/h)', met: '4.3', c59: 266, c75: 339, c91: 411 },
    { cat: 'Daily NEAT', act: 'Carrying household boxes upstairs', met: '6.5', c59: 403, c75: 512, c91: 621 },
    { cat: 'Gym & Strength', act: 'Dynamic stretching & foam rolling', met: '2.3', c59: 142, c75: 181, c91: 220 },
    { cat: 'Gym & Strength', act: 'Hatha Yoga / mat Pilates', met: '2.5', c59: 155, c75: 197, c91: 239 },
    { cat: 'Gym & Strength', act: 'Resistance machines (light-to-moderate)', met: '3.5', c59: 217, c75: 276, c91: 334 },
    { cat: 'Gym & Strength', act: 'Bodyweight calisthenics (moderate)', met: '3.8', c59: 235, c75: 299, c91: 363 },
    { cat: 'Gym & Strength', act: 'Circuit weight training (short rests)', met: '4.3', c59: 266, c75: 339, c91: 411 },
    { cat: 'Gym & Strength', act: 'Vigorous barbell squats, deadlifts & bench', met: '6.0', c59: 372, c75: 473, c91: 573 },
    { cat: 'Gym & Strength', act: 'HIIT / kettlebell metabolic conditioning', met: '7.3', c59: 452, c75: 575, c91: 698 },
    { cat: 'Cardio', act: 'Leisure cycling (<10 mph / 16 km/h)', met: '4.0', c59: 248, c75: 315, c91: 382 },
    { cat: 'Cardio', act: 'Rowing machine ergometer (moderate, 100W)', met: '4.8', c59: 297, c75: 378, c91: 459 },
    { cat: 'Cardio', act: 'Elliptical cross-trainer (moderate)', met: '5.0', c59: 310, c75: 394, c91: 478 },
    { cat: 'Cardio', act: 'Swimming freestyle laps (moderate effort)', met: '5.8', c59: 359, c75: 457, c91: 554 },
    { cat: 'Cardio', act: 'Uphill hiking / cross-country trail walk', met: '6.0', c59: 372, c75: 473, c91: 573 },
    { cat: 'Cardio', act: 'Road cycling (12–13.9 mph / 19–22 km/h)', met: '8.0', c59: 496, c75: 630, c91: 764 },
    { cat: 'Cardio', act: 'Jogging (5.0 mph / 12:00 min/mi)', met: '8.3', c59: 514, c75: 654, c91: 793 },
    { cat: 'Cardio', act: 'Rowing machine ergometer (vigorous, 150W+)', met: '8.5', c59: 527, c75: 669, c91: 812 },
    { cat: 'Cardio', act: 'Revolving stair-climber stepmill', met: '9.0', c59: 558, c75: 709, c91: 860 },
    { cat: 'Cardio', act: 'Running (6.0 mph / 10:00 min/mi)', met: '9.8', c59: 607, c75: 772, c91: 936 },
    { cat: 'Cardio', act: 'Jumping rope / skipping (100–120 rpm)', met: '11.8', c59: 731, c75: 929, c91: 1127 },
    { cat: 'Cardio', act: 'Fast road cycling (16–19 mph / 26–30 km/h)', met: '12.0', c59: 743, c75: 945, c91: 1147 },
    { cat: 'Cardio', act: 'Running fast (7.5 mph / 8:00 min/mi)', met: '12.8', c59: 793, c75: 1008, c91: 1223 },
    { cat: 'Cardio', act: 'Running competitive (10.0 mph / 6:00 min/mi)', met: '14.5', c59: 898, c75: 1142, c91: 1385 },
    { cat: 'Sports', act: 'Golf (18 holes walking with clubs)', met: '4.3', c59: 266, c75: 339, c91: 411 },
    { cat: 'Sports', act: 'Football / soccer (recreational match)', met: '7.0', c59: 434, c75: 551, c91: 669 },
    { cat: 'Sports', act: 'Boxing (heavy bag & ring sparring)', met: '7.8', c59: 483, c75: 614, c91: 745 },
    { cat: 'Sports', act: 'Singles tennis / full-court basketball', met: '8.0', c59: 496, c75: 630, c91: 764 }
  ];

  return (
    <>
      <Seo
        title={pageTitle}
        description={pageDescription}
        canonicalUrl={canonicalUrl}
        schema={blogSchema}
        faqSchema={faqItems}
        keywords={[
          'met values exercise chart calories burned',
          'ainsworth compendium met values chart',
          'how to calculate calories burned from mets',
          'gross vs net calories burned exercise',
          'metabolic equivalent of task table'
        ]}
      />
      <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <Link to="/blog" className="inline-flex items-center text-primary hover:text-primary/80 mb-8 transition-colors">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to all articles
        </Link>

        <article>
          <header className="mb-10">
            <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
              MET Values Exercise Chart &amp; Calories Burned Formula: The Complete Ainsworth Compendium Guide
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-slate-400 text-sm mb-8">
              <div className="flex items-center">
                <User className="h-4 w-4 mr-2 text-primary" />
                <span>CalcZoon Editorial &amp; Research Team</span>
              </div>
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-primary" />
                <span>Updated December 2026</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2 text-primary" />
                <span>11 min read</span>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden mb-12 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=1200&q=80"
                alt="Runner training outdoors illustrating the MET values exercise chart and clinical calories burned formula"
                width="1200"
                height="630"
                className="w-full h-64 md:h-96 object-cover"
              />
            </div>
          </header>

          <div className="prose prose-invert prose-lg max-w-none prose-headings:text-white prose-a:text-primary hover:prose-a:text-primary/80">
            <p className="text-xl text-slate-300 leading-relaxed mb-8 border-l-4 border-primary pl-6">
              A Metabolic Equivalent of Task (MET) expresses exercise intensity as a multiple of quiet sitting oxygen uptake (1.0 MET = 3.5 ml O2/kg/min). Using a clinical MET values exercise chart, exact calories burned per minute equal (MET &times; Weight_kg &times; 3.5) &divide; 200, or approximately MET &times; Weight_kg &times; 1.05 per hour.
            </p>

            <h2 className="text-2xl font-bold text-white mt-12 mb-6">1. Physiological Definition of a MET: How Oxygen Uptake Translates Into Calories</h2>
            <p className="text-slate-300 leading-relaxed mb-4">
              Whether you are training for a 10K road race in Boston, commuting by bicycle across London, or tracking daily steps to support a structured fat-loss phase, accurately quantifying exercise energy expenditure requires more than generic smartphone estimates. In clinical exercise physiology, cardiac rehabilitation, and our online <Link to="/health/calories-burned-calculator" className="text-primary underline hover:text-primary/80 font-medium">Calories Burned Calculator</Link>, human movement intensity is standardized through the <strong>Metabolic Equivalent of Task (MET)</strong>.
            </p>
            <p className="text-slate-300 leading-relaxed mb-4">
              Validated via laboratory indirect calorimetry&mdash;where an athlete breathes into a metabolic mask measuring pulmonary oxygen uptake (VO2) and carbon dioxide output (VCO2)&mdash;<strong>1.0 MET</strong> represents the baseline metabolic energy required to sit quietly awake at room temperature:
            </p>
            <ul className="list-disc list-inside text-slate-300 space-y-2 mb-6">
              <li><strong>Clinical Oxygen Standard:</strong> 1.0 MET equals <strong>3.5 milliliters of oxygen per kilogram of body weight per minute</strong> (3.5 ml O2/kg/min).</li>
              <li><strong>Caloric Conversion Factor:</strong> Human cells generate roughly 5.0 kilocalories of energy per liter (1,000 ml) of oxygen consumed. Consequently, 1.0 MET equals <strong>1.05 kcal per kilogram per hour</strong> (or <strong>0.476 kcal per US pound per hour</strong>).</li>
              <li><strong>US CDC &amp; UK NHS Intensity Classifications:</strong> Public health authorities group all activities into <em>Sedentary</em> (1.0&ndash;1.5 METs), <em>Light</em> (1.6&ndash;2.9 METs), <em>Moderate</em> (3.0&ndash;5.9 METs, where breathing deepens but conversation remains comfortable), and <em>Vigorous</em> (&ge; 6.0 METs, where elevated ventilation limits speech to short phrases).</li>
            </ul>

            <h2 className="text-2xl font-bold text-white mt-12 mb-6">2. The Clinical MET Calorie Formula &amp; Gross vs. Net Expenditure</h2>
            <p className="text-slate-300 leading-relaxed mb-4">
              First systematized by Dr. Barbara E. Ainsworth and colleagues in the 1993 <em>Compendium of Physical Activities</em> and refined through the 2011 and 2024 Adult Compendium editions, MET scores convert directly into personalized caloric burn via the American College of Sports Medicine (ACSM) equation. If you normally track body weight in US pounds or UK stone, first convert your scale weight to kilograms (`Weight_kg = Weight_lbs ÷ 2.20462`, where `1 UK stone = 14 lbs = 6.3503 kg`).
            </p>

            <div className="bg-slate-900/60 p-6 rounded-xl border border-slate-800 my-6 font-mono text-sm space-y-3">
              <div className="p-4 bg-slate-950/80 rounded-lg border border-slate-800">
                <span className="text-xs text-slate-400 block mb-1">1. ACSM Gross Calorie Expenditure Equation</span>
                <span className="text-emerald-400 font-bold text-sm md:text-base block">Gross kcal/min = (MET &times; Weight in kg &times; 3.5) &divide; 200</span>
                <span className="text-white font-bold text-sm md:text-base block mt-1">Total Session Gross kcal = [(MET &times; Weight_kg &times; 3.5) &divide; 200] &times; Duration in Minutes</span>
              </div>
              <div className="p-4 bg-slate-950/80 rounded-lg border border-slate-800">
                <span className="text-xs text-slate-400 block mb-1">2. Net (Active) Calorie Expenditure Equation — Subtracting 1.0 Resting MET</span>
                <span className="text-sky-400 font-bold text-sm md:text-base block">Total Session Net kcal = [((MET &minus; 1.0) &times; Weight_kg &times; 3.5) &divide; 200] &times; Duration in Minutes</span>
              </div>
            </div>

            <h3 className="text-xl font-bold text-white mt-8 mb-4">Why Confusing Gross and Net Calories Sabotages Fat-Loss Deficits</h3>
            <p className="text-slate-300 leading-relaxed mb-4">
              As highlighted in our <Link to="/blog/calories-burned-guide" className="text-primary underline hover:text-primary/80 font-medium">Calories Burned Guide</Link>, commercial cardio consoles almost universally display <strong>Gross Calories</strong> because higher numbers look more motivating on screen. However, when you compute your baseline daily energy budget using our <Link to="/health/tdee-calculator" className="text-primary underline hover:text-primary/80 font-medium">TDEE Calculator</Link>, every hour of your 24-hour day already includes 1.0 MET of Basal Metabolic Rate (BMR).
            </p>
            <p className="text-slate-300 leading-relaxed mb-4">
              For a 165 lb (75 kg) adult walking briskly at 3.5 mph (4.3 METs) for 60 minutes, gross expenditure is <strong>339 kcal</strong>. Yet sitting on the sofa for that exact same hour would have burned 1.0 MET, or <strong>79 kcal</strong>. Subtracting that resting overlap reveals a true <strong>Net Active Burn of 260 kcal</strong>. If you &ldquo;eat back&rdquo; gross treadmill readouts on top of an active TDEE target, you systematically double-count resting metabolism and erase your planned weekly fat loss.
            </p>

            <h2 className="text-2xl font-bold text-white mt-12 mb-6">3. Comprehensive MET Values Chart (34 Daily, Gym, Cardio &amp; Sports Activities)</h2>
            <p className="text-slate-300 leading-relaxed mb-4">
              The static HTML reference table below lists official Ainsworth Compendium MET values across 34 popular activities alongside <strong>60-minute Gross Calorie Expenditure</strong> across three representative US/UK body weights: <strong>130 lbs (59 kg / 9st 4lb)</strong>, <strong>165 lbs (75 kg / 11st 11lb)</strong>, and <strong>200 lbs (91 kg / 14st 4lb)</strong>:
            </p>

            <div className="overflow-x-auto border border-slate-800 rounded-xl my-6 shadow-xl">
              <table className="w-full text-left text-xs sm:text-sm border-collapse bg-slate-950">
                <thead>
                  <tr className="bg-slate-900 border-b border-slate-800 text-slate-300">
                    <th className="p-3 font-semibold">Group</th>
                    <th className="p-3 font-semibold">Activity &amp; Speed / Effort</th>
                    <th className="p-3 font-semibold text-primary">MET</th>
                    <th className="p-3 font-semibold text-sky-400">130 lb (59 kg)</th>
                    <th className="p-3 font-semibold text-emerald-400">165 lb (75 kg)</th>
                    <th className="p-3 font-semibold text-amber-400">200 lb (91 kg)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300 font-mono">
                  {metChartRows.map((r, i) => (
                    <tr key={i} className="hover:bg-slate-900/50">
                      <td className="p-2.5 text-xs text-slate-400 font-sans">{r.cat}</td>
                      <td className="p-2.5 font-semibold text-white font-sans">{r.act}</td>
                      <td className="p-2.5 font-bold text-primary">{r.met}</td>
                      <td className="p-2.5 text-sky-400">{r.c59} kcal/hr</td>
                      <td className="p-2.5 text-emerald-400">{r.c75} kcal/hr</td>
                      <td className="p-2.5 text-amber-400">{r.c91} kcal/hr</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 className="text-2xl font-bold text-white mt-12 mb-6">4. Step-by-Step Worked Numerical Examples (US Imperial &amp; UK Metric/Stone)</h2>
            <p className="text-slate-300 leading-relaxed mb-4">
              Let us apply the exact clinical equation to two real-world workouts so you can audit any fitness app or smart watch calculation by hand:
            </p>

            <div className="bg-slate-900/70 rounded-xl border border-slate-800 p-6 my-6 space-y-4">
              <h3 className="text-lg font-bold text-emerald-400 border-b border-slate-800 pb-2">
                Worked Example 1: 185 lb US Runner Completing a 40-Minute 6.0 mph Run (10:00/mile = 9.8 METs)
              </h3>
              <div className="space-y-3 text-sm text-slate-300 font-mono">
                <div className="border-b border-slate-800/60 pb-2">
                  <span className="text-slate-400 block">Step 1: Convert Body Mass from US Pounds to Kilograms</span>
                  <span className="text-white">185 lbs &divide; 2.20462 = <strong>83.91 kg</strong></span>
                </div>
                <div className="border-b border-slate-800/60 pb-2">
                  <span className="text-slate-400 block">Step 2: Compute Gross Calorie Burn Rate per Minute</span>
                  <span className="text-white">(9.8 METs &times; 83.91 kg &times; 3.5) &divide; 200 = 2,878.1 &divide; 200 = <strong>14.39 gross kcal/min</strong></span>
                </div>
                <div className="border-b border-slate-800/60 pb-2">
                  <span className="text-slate-400 block">Step 3: Multiply by 40-Minute Duration (Gross Expenditure)</span>
                  <span className="text-emerald-400 font-bold">14.39 kcal/min &times; 40 min = <strong>575.6 Gross Calories</strong></span>
                </div>
                <div className="pt-1">
                  <span className="text-slate-400 block">Step 4: Compute True Net Active Burn (9.8 &minus; 1.0 = 8.8 Net METs)</span>
                  <span className="text-sky-400 font-bold">[(8.8 &times; 83.91 &times; 3.5) &divide; 200] &times; 40 min = 12.92 &times; 40 = <strong>516.9 Net Active Calories</strong></span>
                </div>
              </div>
            </div>

            <div className="bg-slate-900/70 rounded-xl border border-slate-800 p-6 my-6 space-y-4">
              <h3 className="text-lg font-bold text-sky-400 border-b border-slate-800 pb-2">
                Worked Example 2: 11 Stone 6 lb (72.6 kg) UK Lifter Performing a 60-Minute Hybrid Gym Workout
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                A Manchester gym member weighing 11st 6lb (`(11 × 14) + 6 = 160 lbs = 72.57 kg`) completes 10 minutes of rowing warm-up (4.8 METs), 35 minutes of vigorous barbell squats and presses (6.0 METs), and 15 minutes of moderate incline treadmill walking (4.3 METs).
              </p>
              <div className="space-y-3 text-sm text-slate-300 font-mono">
                <div className="border-b border-slate-800/60 pb-2">
                  <span className="text-slate-400 block">Segment A: 10 Min Rowing Warm-Up (4.8 METs)</span>
                  <span className="text-white">[(4.8 &times; 72.57 &times; 3.5) &divide; 200] &times; 10 = 6.096 &times; 10 = <strong>61.0 kcal</strong></span>
                </div>
                <div className="border-b border-slate-800/60 pb-2">
                  <span className="text-slate-400 block">Segment B: 35 Min Vigorous Barbell Lifting (6.0 METs)</span>
                  <span className="text-white">[(6.0 &times; 72.57 &times; 3.5) &divide; 200] &times; 35 = 7.620 &times; 35 = <strong>266.7 kcal</strong></span>
                </div>
                <div className="border-b border-slate-800/60 pb-2">
                  <span className="text-slate-400 block">Segment C: 15 Min Brisk Walk Cooldown (4.3 METs)</span>
                  <span className="text-white">[(4.3 &times; 72.57 &times; 3.5) &divide; 200] &times; 15 = 5.461 &times; 15 = <strong>81.9 kcal</strong></span>
                </div>
                <div className="pt-1">
                  <span className="text-slate-400 block">Combined Session Totals:</span>
                  <span className="text-emerald-400 font-bold block">Total Gross Calories = 61.0 + 266.7 + 81.9 = <strong>409.6 Gross kcal</strong></span>
                  <span className="text-sky-400 font-bold block">Total Net Active Calories = 409.6 &minus; [(1.0 &times; 72.57 &times; 3.5 &divide; 200) &times; 60] = 409.6 &minus; 76.2 = <strong>333.4 Net kcal</strong></span>
                </div>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-white mt-12 mb-6">5. EPOC Afterburn, Aging Adjustments &amp; Weekly MET-Minutes Targets</h2>
            <p className="text-slate-300 leading-relaxed mb-4">
              Two physiological factors refine raw Compendium MET calculations. First, vigorous intervals (&ge;7.0 METs) and heavy multi-joint resistance training generate an oxygen debt known as <strong>Excess Post-Exercise Oxygen Consumption (EPOC)</strong>. Over the 2 to 12 hours following heavy training, your body burns an extra <strong>6% to 14%</strong> above session expenditure to replenish adenosine triphosphate (ATP), resynthesize intramuscular glycogen from lactate, and lower core temperature. Always pair high-MET sessions with structured fluid replacement calculated in our <Link to="/health/water-intake-calculator" className="text-primary underline hover:text-primary/80 font-medium">Water Intake Calculator</Link>.
            </p>
            <p className="text-slate-300 leading-relaxed mb-4">
              Second, the 2024 Adult Compendium notes that in older adults over age 60 (`MET60+`) and individuals with high adipose percentage, true quiet sitting VO2 averages closer to <strong>2.7 to 3.0 ml O2/kg/min</strong> rather than 3.5 ml O2/kg/min, meaning a 4.0-MET walk represents a higher relative cardiovascular workload for seniors. To benchmark your weekly training volume against US CDC, American Heart Association (AHA), and UK NHS longevity targets, multiply each workout&rsquo;s MET rating by its duration in minutes:
            </p>

            <div className="overflow-x-auto border border-slate-800 rounded-xl my-6 shadow-xl">
              <table className="w-full text-left text-xs sm:text-sm border-collapse bg-slate-950">
                <thead>
                  <tr className="bg-slate-900 border-b border-slate-800 text-slate-300">
                    <th className="p-3 font-semibold">Public Health Activity Tier</th>
                    <th className="p-3 font-semibold text-emerald-400">Weekly MET-Minutes</th>
                    <th className="p-3 font-semibold text-sky-400">Sample Weekly Schedule</th>
                    <th className="p-3 font-semibold">Clinical Health Outcome</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300">
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3 font-bold text-white">Under-Active Baseline</td>
                    <td className="p-3 font-mono text-rose-400">&lt; 500 MET-min/wk</td>
                    <td className="p-3">Desk job with &lt;2 hours light walking/wk</td>
                    <td className="p-3">Elevated visceral fat, insulin resistance, and cardiovascular risk.</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3 font-bold text-white">CDC / NHS Core Target</td>
                    <td className="p-3 font-mono text-amber-400">500 &ndash; 1,000 MET-min/wk</td>
                    <td className="p-3">5 &times; 30m brisk walks (645) or 3 &times; 30m runs (882)</td>
                    <td className="p-3">25%&ndash;30% lower all-cause and cardiovascular mortality.</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3 font-bold text-white">Optimal Performance Zone</td>
                    <td className="p-3 font-mono text-emerald-400">1,000 &ndash; 2,000 MET-min/wk</td>
                    <td className="p-3">3 &times; 45m lifting (810) + 2 &times; 35m cycling (560) + walks</td>
                    <td className="p-3">Maximum longevity benefit (~38%&ndash;42% risk drop) and weight maintenance.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 my-8">
              <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-primary" /> Practical Tip: Stack Daily NEAT Multipliers
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Replacing 2.5 hours of evening sofa sitting (1.3 METs) with light meal prep (1.8 METs), 20 minutes of household tidying (3.3 METs), and a 35-minute brisk walk after dinner (4.3 METs) burns an extra <strong>220 to 310 net calories per day</strong>&mdash;equivalent to nearly 24 lbs (11 kg) of annual fat energy turnover without high-impact joint strain.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-white mt-12 mb-6">6. Frequently Asked Questions (FAQ)</h2>
            <div className="space-y-4 my-6">
              {faqItems.map((item, idx) => (
                <div key={idx} className="p-5 bg-slate-900/60 rounded-xl border border-slate-800">
                  <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2">
                    <HelpCircle className="h-5 w-5 text-primary shrink-0" /> {item.question}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{item.answer}</p>
                </div>
              ))}
            </div>

            <div className="p-6 bg-slate-900/80 rounded-xl border border-primary/30 my-8">
              <h3 className="text-lg font-bold text-white mb-2">Compute Your Exact Exercise Calories, TDEE &amp; Sweat Replacement</h3>
              <p className="text-slate-300 text-sm mb-4">
                Plug your weight in pounds or kilograms and your workout duration into our free physiology calculators:
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/health/calories-burned-calculator"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-slate-950 font-bold hover:bg-primary/90 transition-colors"
                >
                  <Flame className="h-4 w-4" /> Calories Burned Calculator
                </Link>
                <Link
                  to="/health/tdee-calculator"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-800 text-slate-200 border border-slate-700 font-medium hover:bg-slate-700 transition-colors"
                >
                  <Activity className="h-4 w-4" /> TDEE Calculator
                </Link>
                <Link
                  to="/health/water-intake-calculator"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-800 text-slate-200 border border-slate-700 font-medium hover:bg-slate-700 transition-colors"
                >
                  <Droplet className="h-4 w-4" /> Water Intake Calculator
                </Link>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-800 text-xs text-slate-400 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">References &amp; Clinical Sources:</h3>
              <ul className="list-disc list-inside space-y-1">
                <li>Herrmann SD, Willis EA, Ainsworth BE, et al. 2024 Adult Compendium of Physical Activities: A third update of the energy costs of human activities. <em>Journal of Sport and Health Science</em>, 13(1):6-12 (2024).</li>
                <li>Ainsworth BE, Haskell WL, Herrmann SD, et al. 2011 Compendium of Physical Activities: a second update of codes and MET values. <em>Medicine &amp; Science in Sports &amp; Exercise</em>, 43(8):1575-1581 (2011).</li>
                <li>American College of Sports Medicine. <em>ACSM&rsquo;s Guidelines for Exercise Testing and Prescription</em> (11th ed.). Wolters Kluwer (2021).</li>
                <li>UK Chief Medical Officers&rsquo; Physical Activity Guidelines &amp; US Department of Health and Human Services Physical Activity Guidelines for Americans (2nd ed.).</li>
              </ul>
            </div>
          </div>

          <RelatedBlogs currentPath={canonicalUrl} category="health" />
        </article>
      </div>
    </>
  );
};

export default MetValuesExerciseChartGuide;
