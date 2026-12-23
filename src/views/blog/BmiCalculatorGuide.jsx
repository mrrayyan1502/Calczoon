'use client';

import React from 'react';
import RelatedBlogs from '@/components/blog/RelatedBlogs';
import Seo from '@/components/Seo';
import { Activity, Heart, Scale, ArrowRight, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

const BmiCalculatorGuide = () => {
  const canonicalUrl = '/blog/understanding-bmi';

  const faqItems = [
    {
      question: 'How do you calculate BMI manually in metric (kg/m²) and US/UK imperial (lbs/inches) units?',
      answer:
        'In metric units, divide your body weight in kilograms by the square of your height in meters: BMI = kg / m². In US/UK imperial units, divide your weight in pounds (note: 1 UK stone = 14 lbs) by the square of your total height in inches, then multiply by the dimensional conversion constant 703: BMI = 703 × lbs / in².'
    },
    {
      question: 'Why do the UK NHS, NICE, and US CDC use lower BMI risk thresholds for Asian adults?',
      answer:
        'Clinical cohort data across South Asian, Chinese, and Southeast Asian populations demonstrate higher visceral organ adiposity, insulin resistance, and type 2 diabetes onset at lower total BMI levels than White European populations. Consequently, UK NICE Guideline CG189 and WHO guidance flag increased cardiometabolic risk at BMI 23.0–27.4 and high/obese risk at BMI 27.5+ (or 25.0+ under WHO Asia-Pacific criteria).'
    },
    {
      question: 'Why do muscular athletes often classify as overweight on a BMI chart?',
      answer:
        'Because Adolphe Quetelet’s 1832 BMI ratio divides total gravitational scale weight by height squared without distinguishing skeletal muscle from adipose fat, rugby players, American football athletes, and resistance trainees frequently record BMIs between 26.0 and 31.0 kg/m² while carrying under 13% body fat and completely healthy waist circumferences.'
    },
    {
      question: 'What is UK NICE’s Waist-to-Height Ratio (WHtR < 0.5) rule and how does it improve upon BMI?',
      answer:
        'Updated UK NICE obesity clinical guidelines advise all adults with a BMI below 35 kg/m² to keep their waist circumference strictly less than half their height (Waist-to-Height Ratio under 0.50). Measuring waist circumference midway between the bottom rib and top of the hip bone directly captures dangerous intra-abdominal visceral fat that a normal BMI score can miss.'
    },
    {
      question: 'What is Oxford mathematician Nick Trefethen’s New BMI exponent formula?',
      answer:
        'Professor Nick Trefethen of Oxford University observed that because human bodies are three-dimensional, dividing by height squared (m²) systematically penalizes tall adults (>6 ft 2 in / 188 cm) by inflating their BMI while making short adults (<5 ft 1 in / 155 cm) appear artificially lean. His scaling adjustment—New BMI = 1.3 × kg / m^2.5—corrects height distortion.'
    },
    {
      question: 'Do adult BMI categories apply to children, teenagers, or pregnant women?',
      answer:
        'No. Growing children and adolescents aged 2 to 19 experience rapid shifts in bone density and lean mass, so US CDC and UK Royal College of Paediatrics growth charts evaluate youth BMI via age- and sex-specific percentiles (5th to 85th percentile is healthy weight). Similarly, pre-pregnancy BMI guides gestational weight-gain targets rather than standard adult cutoffs.'
    }
  ];

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://calczoon.com/blog/understanding-bmi'
    },
    headline: 'Understanding BMI: CDC, NHS & WHO Ranges, Imperial/Metric Math & Limitations',
    description:
      'Explore the Body Mass Index formula in kg/m², US pounds/inches, and UK stone, CDC/NHS/WHO weight tiers, ethnic cutoffs, and why waist-to-height ratio complements BMI.',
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
    datePublished: '2023-10-31',
    dateModified: '2026-12-17'
  };

  return (
    <div className="bg-gradient-to-b from-slate-900 to-slate-800 text-white min-h-screen">
      <Seo
        title="Understanding BMI: Clinical History, Ranges & Health"
        description="Explore the Body Mass Index formula in kg/m², US pounds/inches, and UK stone, CDC/NHS/WHO weight tiers, ethnic cutoffs, and why waist-to-height ratio complements BMI."
        canonicalUrl={canonicalUrl}
        schema={blogSchema}
        faqSchema={faqItems}
      />

      <article>
        <header className="relative border-b border-slate-800">
          <div className="relative h-72 md:h-96 w-full overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&q=80"
              alt="Clinician and patient reviewing Body Mass Index and waist-to-height ratio charts"
              className="w-full h-full object-cover"
              width="1200"
              height="630"
            />
            <div className="absolute inset-0 bg-slate-950/75"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center max-w-4xl mx-auto">
              <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider uppercase bg-blue-500/20 text-blue-300 border border-blue-500/40 rounded-full">
                Epidemiology &amp; Clinical Anthropometry
              </span>
              <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-4">
                Understanding BMI: CDC, NHS &amp; WHO Ranges, Formula Math &amp; Clinical Limits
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
            Body Mass Index (BMI) is a clinical screening ratio comparing adult body weight against squared stature. It is calculated in metric units as Weight (kg) &divide; Height (m)&sup2; or in US/UK imperial units as 703 &times; Weight (lbs) &divide; Height (in)&sup2;, with the CDC, NHS, and WHO defining healthy adult weight between 18.5 and 24.9 kg/m&sup2;.
          </p>

          <section className="space-y-4">
            <h2 className="text-3xl font-bold text-white mb-4 flex items-center gap-3">
              <Activity className="text-blue-400 flex-shrink-0" />
              From Quetelet&apos;s 1832 Index to Modern US CDC &amp; UK NHS Screening
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Body Mass Index was never originally designed as a standalone diagnostic verdict for individual patients. It was derived in 1832 by Belgian astronomer and statistician <strong>Adolphe Quetelet</strong> while mapping population bell curves across European military conscripts. Quetelet noticed that while geometric spheres triple their volume exponent with height (<em>h</em><sup>3</sup>), human adults lengthen proportionally faster in the legs than they broaden across the trunk—meaning population body mass scaled empirically with the <strong>square of stature</strong> (<em>h</em><sup>2</sup>).
            </p>
            <p className="text-slate-300 leading-relaxed">
              In 1972, American physiologist <strong>Ancel Keys</strong> validated Quetelet&apos;s equation against underwater hydrodensitometry and skinfold thickness across 7,426 men in the <em>Journal of Chronic Diseases</em>, coining the modern term <strong>Body Mass Index</strong>. Today, the US Centers for Disease Control and Prevention (CDC), the UK National Health Service (NHS), and the World Health Organization (WHO) use BMI as a rapid first-line population screen—which you can compute in metric, US pounds, or UK stone inside our{' '}
              <Link to="/health/bmi-calculator" className="text-blue-400 hover:underline font-semibold">
                Clinical BMI Calculator
              </Link>
              .
            </p>

            <h3 className="text-2xl font-bold text-white mt-6">Exact Metric, US Customary &amp; UK Stone Derivations</h3>
            <div className="bg-slate-800/80 p-5 rounded-xl border border-slate-700 my-4 font-mono text-sm md:text-base text-blue-300 space-y-2">
              <div>Metric (meters): BMI (kg/m&sup2;) = Weight (kg) &divide; [Height (m)]&sup2;</div>
              <div>Metric (centimeters): BMI (kg/m&sup2;) = [Weight (kg) &divide; Height (cm)&sup2;] &times; 10,000</div>
              <div>US Imperial (lbs &amp; inches): BMI = [703 &times; Weight (lbs)] &divide; [Height (in)]&sup2;</div>
              <div>UK Imperial (stone &amp; lbs): Convert Total lbs = (Stone &times; 14) + Remaining lbs, then apply 703 &times; lbs &divide; in&sup2;</div>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Why multiply imperial measurements by <strong>703</strong>? Because <code>1 lb = 0.45359237 kg</code> and <code>1 inch = 0.0254 m</code> (so <code>1 in&sup2; = 0.00064516 m&sup2;</code>). Dividing <code>0.45359237</code> by <code>0.00064516</code> yields the exact conversion scalar <strong>703.06958</strong>, allowing pound-and-inch calculations to land on the identical kg/m<sup>2</sup> scale used worldwide.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-bold text-white mb-4 flex items-center gap-3">
              <Scale className="text-blue-400 flex-shrink-0" />
              CDC, NHS &amp; WHO Adult BMI Tiers (Including Ethnic Action Cutoffs)
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Both US CDC guidelines and UK NICE Guideline CG189 recognize that South Asian, Chinese, Middle Eastern, and Black African/Caribbean adults can develop elevated visceral fat and type 2 diabetes risk at lower BMI thresholds than White European cohorts. Review both sets of clinical cutoffs below:
            </p>

            <div className="overflow-x-auto my-6">
              <table className="w-full text-left border-collapse border border-slate-700 rounded-xl overflow-hidden">
                <thead>
                  <tr className="bg-slate-800 text-white">
                    <th className="p-4 border-b border-slate-700 font-semibold">Clinical Category</th>
                    <th className="p-4 border-b border-slate-700 font-semibold">CDC / NHS / WHO Standard</th>
                    <th className="p-4 border-b border-slate-700 font-semibold">NICE / WHO Asian Cutoff</th>
                    <th className="p-4 border-b border-slate-700 font-semibold">Associated Clinical &amp; Metabolic Risk Profile</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300 text-sm">
                  <tr className="border-b border-slate-700/70 bg-slate-900/40">
                    <td className="p-4 font-bold text-blue-300">Severe Underweight</td>
                    <td className="p-4 font-mono">&lt; 16.5 kg/m&sup2;</td>
                    <td className="p-4 font-mono">&lt; 16.5 kg/m&sup2;</td>
                    <td className="p-4">Electrolyte depletion, osteopenia, amenorrhea, impaired immunity</td>
                  </tr>
                  <tr className="border-b border-slate-700/70 bg-slate-800/30">
                    <td className="p-4 font-bold text-blue-400">Underweight</td>
                    <td className="p-4 font-mono">16.5 – 18.49</td>
                    <td className="p-4 font-mono">16.5 – 18.49</td>
                    <td className="p-4">Low lean muscle reserve, micronutrient deficiency screening advised</td>
                  </tr>
                  <tr className="border-b border-slate-700/70 bg-slate-900/40">
                    <td className="p-4 font-bold text-emerald-400">Healthy / Normal Weight</td>
                    <td className="p-4 font-mono">18.5 – 24.99</td>
                    <td className="p-4 font-mono">18.5 – 22.99</td>
                    <td className="p-4">Lowest population cardiometabolic risk when waist-to-height &lt; 0.50</td>
                  </tr>
                  <tr className="border-b border-slate-700/70 bg-slate-800/30">
                    <td className="p-4 font-bold text-amber-300">Overweight</td>
                    <td className="p-4 font-mono">25.0 – 29.99</td>
                    <td className="p-4 font-mono">23.0 – 27.49</td>
                    <td className="p-4">Increased hypertension, dyslipidemia, and insulin resistance if fat-driven</td>
                  </tr>
                  <tr className="border-b border-slate-700/70 bg-slate-900/40">
                    <td className="p-4 font-bold text-orange-400">Obesity Class I</td>
                    <td className="p-4 font-mono">30.0 – 34.99</td>
                    <td className="p-4 font-mono">27.5 – 32.49</td>
                    <td className="p-4">High risk of type 2 diabetes, fatty liver (MASLD), and cardiovascular strain</td>
                  </tr>
                  <tr className="border-b border-slate-700/70 bg-slate-800/30">
                    <td className="p-4 font-bold text-red-400">Obesity Class II</td>
                    <td className="p-4 font-mono">35.0 – 39.99</td>
                    <td className="p-4 font-mono">32.5 – 37.49</td>
                    <td className="p-4">Very high risk of sleep apnea, coronary heart disease, joint load</td>
                  </tr>
                  <tr className="bg-slate-900/40">
                    <td className="p-4 font-bold text-red-500">Obesity Class III (Severe)</td>
                    <td className="p-4 font-mono">&ge; 40.0 kg/m&sup2;</td>
                    <td className="p-4 font-mono">&ge; 37.5 kg/m&sup2;</td>
                    <td className="p-4">Priority threshold for specialist medical nutrition &amp; clinical care</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-bold text-white mb-4 flex items-center gap-3">
              <Heart className="text-blue-400 flex-shrink-0" />
              Step-by-Step Worked US &amp; UK BMI Case Studies
            </h2>

            <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-6 my-6 space-y-3">
              <h3 className="text-2xl font-bold text-white">
                Case Study 1 (US Pounds &amp; UK Stone): Dual-Unit Calculation &amp; Healthy Weight Range
              </h3>
              <p className="text-slate-300 text-sm">
                <strong className="text-white">Profile:</strong> An adult stands <strong>5 ft 8 in</strong> tall (68 inches = 172.72 cm = 1.7272 m) and weighs <strong>190 lbs</strong> (<strong>13 stone 8 lbs</strong> = 86.18 kg).
              </p>
              <ol className="list-decimal list-inside space-y-2 text-slate-300 text-sm">
                <li>
                  <strong className="text-white">US/UK Imperial Derivation:</strong> <code>BMI = (703 &times; 190) &divide; (68)&sup2; = 133,570 &divide; 4,624 = 28.89 kg/m&sup2;</code>.
                </li>
                <li>
                  <strong className="text-white">Metric Verification:</strong> <code>BMI = 86.18 kg &divide; (1.7272 m)&sup2; = 86.18 &divide; 2.9832 = 28.89 kg/m&sup2;</code> (Overweight tier: 25.0–29.9).
                </li>
                <li>
                  <strong className="text-white">Reverse-Solving Healthy Weight Span (BMI 18.5 to 24.9):</strong>
                  <br />
                  <code>Lower Bound = 18.5 &times; 2.9832 = 55.2 kg (121.7 lbs / 8 st 10 lb)</code>
                  <br />
                  <code>Upper Bound = 24.9 &times; 2.9832 = 74.3 kg (163.8 lbs / 11 st 10 lb)</code>. Reaching 163.8 lbs requires a 26.2 lb fat-loss phase planned via our{' '}
                  <Link to="/health/tdee-calculator" className="text-blue-400 hover:underline font-semibold">
                    TDEE Calculator
                  </Link>
                  .
                </li>
              </ol>
            </div>

            <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-6 my-6 space-y-3">
              <h3 className="text-2xl font-bold text-white">
                Case Study 2: Tall Athlete Distortion — Quetelet BMI vs. Oxford New BMI &amp; Waist-to-Height
              </h3>
              <p className="text-slate-300 text-sm">
                <strong className="text-white">Profile:</strong> A 6 ft 4 in (76 in = 1.9304 m) rower weighs 212 lbs (15 st 2 lb = 96.16 kg) with a 32.5-inch (82.5 cm) waist and 12.5% body fat.
              </p>
              <ol className="list-decimal list-inside space-y-2 text-slate-300 text-sm">
                <li>
                  <strong className="text-white">Standard Quetelet BMI:</strong> <code>96.16 &divide; (1.9304)&sup2; = 96.16 &divide; 3.7264 = 25.81 kg/m&sup2;</code> (misclassified as &ldquo;Overweight&rdquo; due to height-squared scaling).
                </li>
                <li>
                  <strong className="text-white">Oxford Trefethen New BMI:</strong> <code>1.3 &times; 96.16 &divide; (1.9304)^2.5 = 125.01 &divide; 5.1774 = 24.15</code> (inside Normal Weight!).
                </li>
                <li>
                  <strong className="text-white">UK NICE Waist-to-Height Check:</strong> <code>32.5 in &divide; 76 in = 0.428</code> (well below the 0.50 visceral-risk boundary, confirming robust metabolic health).
                </li>
              </ol>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-bold text-white mb-4 flex items-center gap-3">
              <Info className="text-blue-400 flex-shrink-0" />
              Four Clinical Limitations of BMI &amp; Superior Complementary Metrics
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Both the American Medical Association (AMA) 2023 policy statement and UK NICE obesity guidelines stress pairing BMI with direct adiposity and fat-distribution metrics:
            </p>
            <ul className="list-disc list-inside space-y-2 text-slate-300 pl-2">
              <li>
                <strong className="text-white">1. Muscle vs. Fat Blindness:</strong> Differentiate lean muscle hypertrophy from adipose storage using our{' '}
                <Link to="/health/body-fat-calculator" className="text-blue-400 hover:underline font-semibold">
                  U.S. Navy Body Fat Calculator
                </Link>{' '}
                and our{' '}
                <Link to="/blog/us-navy-body-fat-formula-accuracy" className="text-blue-400 hover:underline font-semibold">
                  Body Fat Percentage Guide
                </Link>
                .
              </li>
              <li>
                <strong className="text-white">2. Normal-Weight Central Obesity (&ldquo;Skinny Fat&rdquo;):</strong> Sedentary adults with low muscle mass can score a &ldquo;Normal&rdquo; BMI of 23.0 while carrying dangerous visceral abdominal fat (WHtR &ge; 0.50).
              </li>
              <li>
                <strong className="text-white">3. Age-Related Sarcopenia:</strong> Adults over age 60 naturally lose skeletal muscle mass unless resistance-trained, meaning a constant scale BMI can mask creeping fat accumulation.
              </li>
              <li>
                <strong className="text-white">4. Pregnancy &amp; Gestational Dating:</strong> Standard BMI tiers do not apply during pregnancy; expectant parents should track gestational weeks and trimester milestones via our{' '}
                <Link to="/health/pregnancy-due-date-calculator" className="text-blue-400 hover:underline font-semibold">
                  Pregnancy Due Date Calculator
                </Link>
                .
              </li>
            </ul>

            <div className="overflow-x-auto my-6">
              <table className="w-full text-left border-collapse border border-slate-700 rounded-xl overflow-hidden">
                <thead>
                  <tr className="bg-slate-800 text-white">
                    <th className="p-4 border-b border-slate-700 font-semibold">Screening Metric</th>
                    <th className="p-4 border-b border-slate-700 font-semibold">Formula</th>
                    <th className="p-4 border-b border-slate-700 font-semibold">Healthy Adult Target</th>
                    <th className="p-4 border-b border-slate-700 font-semibold">What It Captures Best</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300 text-sm">
                  <tr className="border-b border-slate-700/70 bg-slate-900/40">
                    <td className="p-4 font-bold text-white">Standard BMI</td>
                    <td className="p-4 font-mono text-blue-300">kg / m&sup2; (or 703 &times; lb / in&sup2;)</td>
                    <td className="p-4">18.5 – 24.9 (18.5–22.9 Asian)</td>
                    <td className="p-4">Fast population mass-to-height baseline</td>
                  </tr>
                  <tr className="border-b border-slate-700/70 bg-slate-800/30">
                    <td className="p-4 font-bold text-white">Waist-to-Height Ratio</td>
                    <td className="p-4 font-mono text-blue-300">Waist &divide; Height (same units)</td>
                    <td className="p-4">0.40 – 0.49 (&lt; 0.50 NICE rule)</td>
                    <td className="p-4">Central visceral fat &amp; cardiometabolic risk</td>
                  </tr>
                  <tr className="border-b border-slate-700/70 bg-slate-900/40">
                    <td className="p-4 font-bold text-white">Waist Circumference</td>
                    <td className="p-4 font-mono text-blue-300">Midpoint tape measurement</td>
                    <td className="p-4">&lt; 40 in (102 cm) M / &lt; 35 in (88 cm) F</td>
                    <td className="p-4">AHA / NHLBI metabolic syndrome threshold</td>
                  </tr>
                  <tr className="border-b border-slate-700/70 bg-slate-800/30">
                    <td className="p-4 font-bold text-white">Oxford New BMI</td>
                    <td className="p-4 font-mono text-blue-300">1.3 &times; kg / m^2.5</td>
                    <td className="p-4">18.5 – 24.9</td>
                    <td className="p-4">Removes height distortion for tall/short adults</td>
                  </tr>
                  <tr className="border-b border-slate-700/70 bg-slate-900/40">
                    <td className="p-4 font-bold text-white">U.S. Navy Body Fat %</td>
                    <td className="p-4 font-mono text-blue-300">Log10 trunk/neck regression</td>
                    <td className="p-4">10%–20% Men / 18%–28% Women</td>
                    <td className="p-4">Separates adipose tissue from lean muscle</td>
                  </tr>
                  <tr className="bg-slate-800/30">
                    <td className="p-4 font-bold text-white">Fat-Free Mass Index</td>
                    <td className="p-4 font-mono text-blue-300">Lean Mass (kg) / m&sup2;</td>
                    <td className="p-4">18–22 Men / 14.5–17.5 Women</td>
                    <td className="p-4">Quantifies skeletal muscularity directly</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-white">5. Waist-to-Height Ratio &amp; US/UK Clinical Screening</h2>
            <p className="text-slate-300 leading-relaxed">
              Because BMI cannot distinguish visceral abdominal fat from lean muscle mass, both the UK National Institute for Health and Care Excellence (NICE) and US preventive cardiology guidelines recommend pairing BMI with <strong>Waist-to-Height Ratio (WHtR)</strong>. Simply divide your waist circumference (measured midway between your lowest rib and hip bone) by your height in the same units. Keeping your waist circumference below half your height (WHtR &lt; 0.50) strongly correlates with lower cardiometabolic risk, regardless of whether your BMI sits at 23 or 26.
            </p>
            <p className="text-slate-300 leading-relaxed">
              For individuals with a BMI between 25.0 and 29.9 who strength-train regularly, combining BMI with WHtR, fasting lipid panels, and blood pressure readings prevents false-positive risk classification while ensuring genuine central adiposity is addressed early.
            </p>
          </section>

          <section>
            <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 border border-blue-500/30 p-8 rounded-2xl text-center my-8">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Calculate Your Clinical BMI &amp; Healthy Weight Range</h2>
              <p className="text-slate-300 max-w-2xl mx-auto mb-6">
                Compute your exact BMI in US pounds/inches, UK stone, or metric kg/cm—then structure your nutrition targets in our{' '}
                <Link to="/health/macro-calculator" className="text-blue-300 hover:underline font-semibold">
                  Macro Calculator
                </Link>
                .
              </p>
              <Link
                to="/health/bmi-calculator"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition-all shadow-lg"
              >
                Go to BMI Calculator <ArrowRight className="w-5 h-5" />
              </Link>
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

          <div className="mt-8 pt-6 border-t border-slate-700 text-sm text-slate-400 text-center">
            <p>
              <strong>Medical Disclaimer:</strong> The Body Mass Index formulas, CDC/NHS/WHO ranges, and examples in this guide are for educational purposes only and are not a substitute for personalized medical advice or diagnosis from a licensed US physician or UK GP.
            </p>
          </div>
          
          <section aria-label="Official Reference Sources" className="mt-8 pt-6 border-t border-slate-800 text-xs text-slate-400">
            <p><strong className="text-slate-200">Official Reference Sources:</strong> <a href="https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">WHO: Obesity and Overweight</a> &bull; <a href="https://www.cdc.gov/bmi/about/index.html" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">CDC: About Adult BMI</a></p>
          </section>

          <RelatedBlogs currentPath="/blog/understanding-bmi" category="health" />
        </div>
      </article>
    </div>
  );
};

export default BmiCalculatorGuide;
