'use client';

import React from 'react';
import RelatedBlogs from '@/components/blog/RelatedBlogs';
import Seo from '@/components/Seo';
import Faq from '@/components/Faq';
import { Link } from 'react-router-dom';

const BlogPost = () => {
  const pageTitle = "MET Values & Exercise Calorie Burn Chart Guide";
  const pageDescription = "Learn how MET values calculate calories burned during running, cycling, swimming, and walking, with a complete exercise chart and worked examples.";
  const canonicalUrl = "/blog/met-values-exercise-chart-guide";

  const faqItems = [
    {
      question: "What is a MET value in exercise?",
      answer: "MET stands for Metabolic Equivalent of Task. One MET equals the energy you burn sitting quietly at rest (roughly 1 kcal per kilogram of body weight per hour)."
    },
    {
      question: "How do I calculate calories burned using METs?",
      answer: "Multiply the activity's MET value by 3.5, multiply by your weight in kilograms, divide by 200, and multiply by the duration in minutes."
    },
    {
      question: "Why do two people burn different calories doing the same workout?",
      answer: "Heavier individuals burn more calories for the same activity because moving a larger body mass requires more mechanical energy."
    },
    {
      question: "Are fitness tracker calorie estimates accurate?",
      answer: "Wrist-based trackers often overestimate or underestimate calorie burn by 15% to 30%. Using standardized MET formulas provides a reliable baseline."
    },
    {
      question: "What is a good MET level for fat loss?",
      answer: "Moderate-intensity activities (3 to 6 METs, like brisk walking or cycling) and vigorous activities (6+ METs, like running or HIIT) both support fat loss when paired with a calorie deficit."
    }
  ];

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://calczoon.com${canonicalUrl}`
    },
    "headline": pageTitle,
    "description": pageDescription,
    "image": "https://calczoon.com/og-preview.png",
    "author": {
      "@type": "Organization",
      "name": "CalcZoon"
    },
    "publisher": {
      "@type": "Organization",
      "name": "CalcZoon",
      "logo": {
        "@type": "ImageObject",
        "url": "https://calczoon.com/calczoon-logo-full.png"
      }
    },
    "datePublished": "2026-12-19",
    "dateModified": "2026-12-19"
  };

  return (
    <>
      <Seo title={pageTitle} description={pageDescription} canonicalUrl={canonicalUrl} schema={blogSchema} faqSchema={faqItems} />
      <div className="w-full max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8 text-slate-300">
        <article>
          <header className="mb-8 text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">MET Values & Exercise Calorie Burn: The Science-Backed Chart</h1>
            <p className="text-lg text-slate-300">Discover how exercise physiologists use Metabolic Equivalents (METs) to measure workout intensity and estimate true calorie burn.</p>
          </header>

          <img
            src="/og-preview.png"
            alt="MET values and exercise calorie burn chart"
            width={1200}
            height={630}
            className="w-full h-auto rounded-xl mb-8 object-cover"
          />

          <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-6 mb-8">
            <h2 className="text-xl font-bold text-white mb-2">Quick Answer</h2>
            <p className="text-slate-200 leading-relaxed">
              A MET (Metabolic Equivalent of Task) measures how much energy an activity burns compared to resting. Sitting quietly is 1.0 MET, brisk walking is ~3.8 METs, and running at 6 mph (10 km/h) is ~9.8 METs. Multiply (MET × 3.5 × Weight in kg ÷ 200) × Minutes to find your exact calorie burn.
            </p>
          </div>

          <div className="prose prose-lg prose-invert mx-auto">
            <p>
              If you have ever finished a 45-minute workout and wondered whether your smartwatch's "600 calories burned" readout is realistic, you need to understand MET values. Developed by exercise physiologists in the Compendium of Physical Activities, METs provide the gold-standard framework for estimating energy expenditure across hundreds of daily activities and sports.
            </p>
            <p>
              You can calculate your exact workout burn in seconds using our <Link to="/health/calories-burned-calculator" className="text-primary hover:underline">Calories Burned Calculator</Link> and factor it into your daily nutrition with our <Link to="/health/tdee-calculator" className="text-primary hover:underline">TDEE Calculator</Link>.
            </p>

            <h2 className="text-3xl font-bold text-white mt-12 mb-4">How the MET Formula Works</h2>
            <p>
              One MET equals 3.5 milliliters of oxygen consumed per kilogram of body weight per minute. To convert METs into kilocalories (kcal) burned per minute, physiologists use this standard equation:
            </p>
            <p className="bg-slate-800/50 p-4 rounded-lg text-white font-mono text-sm">
              Calories Burned per Minute = (MET × 3.5 × Body Weight in kg) ÷ 200
            </p>
            <p>
              If you weigh 176 lbs (80 kg) and go for a 45-minute run at 6 mph (9.8 METs):
            </p>
            <ul>
              <li><strong>Per minute:</strong> (9.8 × 3.5 × 80) ÷ 200 = <strong>13.72 kcal/min</strong></li>
              <li><strong>45 minutes total:</strong> 13.72 × 45 = <strong>617 calories burned</strong></li>
            </ul>

            <h2 className="text-3xl font-bold text-white mt-12 mb-4">Exercise MET Values & Calorie Burn Chart</h2>
            <div className="overflow-x-auto my-8">
              <table className="w-full text-left border-collapse border border-slate-700">
                <thead>
                  <tr className="bg-slate-800 text-white">
                    <th className="p-3 border border-slate-700">Activity</th>
                    <th className="p-3 border border-slate-700">MET Value</th>
                    <th className="p-3 border border-slate-700">30 Min Burn (70 kg / 154 lb)</th>
                    <th className="p-3 border border-slate-700">30 Min Burn (85 kg / 187 lb)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-3 border border-slate-700 font-semibold text-white">Brisk Walking (3.5 mph)</td>
                    <td className="p-3 border border-slate-700">4.3</td>
                    <td className="p-3 border border-slate-700">158 kcal</td>
                    <td className="p-3 border border-slate-700">192 kcal</td>
                  </tr>
                  <tr className="bg-slate-800/40">
                    <td className="p-3 border border-slate-700 font-semibold text-white">Weight Lifting (Moderate)</td>
                    <td className="p-3 border border-slate-700">5.0</td>
                    <td className="p-3 border border-slate-700">184 kcal</td>
                    <td className="p-3 border border-slate-700">223 kcal</td>
                  </tr>
                  <tr>
                    <td className="p-3 border border-slate-700 font-semibold text-white">Cycling (12–14 mph)</td>
                    <td className="p-3 border border-slate-700">8.0</td>
                    <td className="p-3 border border-slate-700">294 kcal</td>
                    <td className="p-3 border border-slate-700">357 kcal</td>
                  </tr>
                  <tr className="bg-slate-800/40">
                    <td className="p-3 border border-slate-700 font-semibold text-white">Running (6 mph / 10 min mile)</td>
                    <td className="p-3 border border-slate-700">9.8</td>
                    <td className="p-3 border border-slate-700">360 kcal</td>
                    <td className="p-3 border border-slate-700">437 kcal</td>
                  </tr>
                  <tr>
                    <td className="p-3 border border-slate-700 font-semibold text-white">Swimming (Vigorous Laps)</td>
                    <td className="p-3 border border-slate-700">9.8</td>
                    <td className="p-3 border border-slate-700">360 kcal</td>
                    <td className="p-3 border border-slate-700">437 kcal</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 className="text-3xl font-bold text-white mt-12 mb-4">Net vs Gross Calories: Don't Double-Count</h2>
            <p>
              Remember that 1.0 MET represents your resting metabolic rate—calories you would have burned sitting on the sofa anyway. When calculating extra calories burned for fat loss, avoid eating back 100% of your workout calories, as your TDEE already accounts for baseline daily movement.
            </p>
            <p>
              To isolate the true <strong>net</strong> calorie burn of any workout, subtract 1.0 from the activity's MET value before multiplying. For example, if brisk walking is 4.3 METs, the net exercise burn above resting is 3.3 METs. This distinction is critical for anyone in the US or UK using a calorie-tracking app alongside a smartwatch, because many wearables report <em>gross</em> calories (resting + exercise) as if they were all bonus calories earned.
            </p>

            <h2 className="text-3xl font-bold text-white mt-12 mb-4">6-Activity MET Intensity &amp; Cost-Per-Calorie Comparison</h2>
            <p>
              Exercise physiologists classify physical activity into three intensity zones: light (under 3.0 METs), moderate (3.0 to 5.9 METs), and vigorous (6.0 METs and above). The table below compares six common workouts across intensity zones, 45-minute calorie burn for a 75 kg (165 lb) adult, and typical equipment or gym membership costs in both the US ($) and UK (£).
            </p>
            <div className="overflow-x-auto my-8">
              <table className="w-full text-left border-collapse border border-slate-700">
                <thead>
                  <tr className="bg-slate-800 text-white">
                    <th className="p-3 border border-slate-700">Activity</th>
                    <th className="p-3 border border-slate-700">MET Value</th>
                    <th className="p-3 border border-slate-700">Intensity Zone</th>
                    <th className="p-3 border border-slate-700">45-Min Gross Burn (75 kg)</th>
                    <th className="p-3 border border-slate-700">Typical US / UK Monthly Cost</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-3 border border-slate-700 font-semibold text-white">Casual Walking (2.5 mph)</td>
                    <td className="p-3 border border-slate-700">3.0</td>
                    <td className="p-3 border border-slate-700">Moderate (Low)</td>
                    <td className="p-3 border border-slate-700">177 kcal</td>
                    <td className="p-3 border border-slate-700">$0 / £0 (Outdoor)</td>
                  </tr>
                  <tr className="bg-slate-800/40">
                    <td className="p-3 border border-slate-700 font-semibold text-white">Vinyasa Yoga</td>
                    <td className="p-3 border border-slate-700">4.0</td>
                    <td className="p-3 border border-slate-700">Moderate</td>
                    <td className="p-3 border border-slate-700">236 kcal</td>
                    <td className="p-3 border border-slate-700">$80–$150 / £50–£110</td>
                  </tr>
                  <tr>
                    <td className="p-3 border border-slate-700 font-semibold text-white">Moderate Weight Training</td>
                    <td className="p-3 border border-slate-700">5.0</td>
                    <td className="p-3 border border-slate-700">Moderate</td>
                    <td className="p-3 border border-slate-700">295 kcal</td>
                    <td className="p-3 border border-slate-700">$30–$60 / £20–£45 (Gym)</td>
                  </tr>
                  <tr className="bg-slate-800/40">
                    <td className="p-3 border border-slate-700 font-semibold text-white">Doubles Tennis</td>
                    <td className="p-3 border border-slate-700">6.0</td>
                    <td className="p-3 border border-slate-700">Vigorous</td>
                    <td className="p-3 border border-slate-700">354 kcal</td>
                    <td className="p-3 border border-slate-700">$20–$50 / £15–£40 (Court)</td>
                  </tr>
                  <tr>
                    <td className="p-3 border border-slate-700 font-semibold text-white">Cycling (12–14 mph)</td>
                    <td className="p-3 border border-slate-700">8.0</td>
                    <td className="p-3 border border-slate-700">Vigorous</td>
                    <td className="p-3 border border-slate-700">473 kcal</td>
                    <td className="p-3 border border-slate-700">$0–$40 / £0–£30 (Road/Spin)</td>
                  </tr>
                  <tr className="bg-slate-800/40">
                    <td className="p-3 border border-slate-700 font-semibold text-white">Jump Rope (Moderate Pace)</td>
                    <td className="p-3 border border-slate-700">11.8</td>
                    <td className="p-3 border border-slate-700">Vigorous (High)</td>
                    <td className="p-3 border border-slate-700">697 kcal</td>
                    <td className="p-3 border border-slate-700">$15 / £12 (One-time rope)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 className="text-3xl font-bold text-white mt-12 mb-4">Two Detailed Worked Numerical Examples</h2>
            <h3 className="text-2xl font-bold text-white mt-8 mb-3">Worked Example 1: US Commuter Cycling vs. Running (165 lb / 75 kg)</h3>
            <p>
              Suppose a 165 lb (75 kg) office worker in Chicago wants to burn 3,500 kcal per month through evening cardio—roughly equivalent to 1 pound of body fat—without paying for a $65/month boutique fitness studio. They compare 40 minutes of moderate cycling (8.0 METs) against 30 minutes of running at 6 mph (9.8 METs).
            </p>
            <ul>
              <li><strong>Cycling (8.0 METs, 40 min):</strong> (8.0 × 3.5 × 75) ÷ 200 = 10.50 kcal/min. Over 40 minutes, gross burn = <strong>420 kcal</strong>. Net burn above rest (7.0 METs) = <strong>367.5 kcal</strong>.</li>
              <li><strong>Running (9.8 METs, 30 min):</strong> (9.8 × 3.5 × 75) ÷ 200 = 12.86 kcal/min. Over 30 minutes, gross burn = <strong>386 kcal</strong>. Net burn above rest (8.8 METs) = <strong>346.5 kcal</strong>.</li>
              <li><strong>Monthly Result:</strong> Doing 10 cycling sessions per month yields 3,675 net kcal—exceeding the 3,500 kcal target while saving $65/month ($780/year) in studio fees.</li>
            </ul>

            <h3 className="text-2xl font-bold text-white mt-8 mb-3">Worked Example 2: UK Hybrid Worker Combining Walking &amp; Strength Training (68 kg / 150 lb)</h3>
            <p>
              A 68 kg (150 lb) hybrid worker in Manchester walks briskly (4.3 METs) for 35 minutes on lunch breaks three times a week and lifts weights (5.0 METs) for 50 minutes twice a week at a £25/month local gym.
            </p>
            <ul>
              <li><strong>Brisk Walking (4.3 METs, 35 min):</strong> (4.3 × 3.5 × 68) ÷ 200 = 5.12 kcal/min × 35 = <strong>179 kcal per walk</strong> (537 kcal across 3 walks).</li>
              <li><strong>Weight Training (5.0 METs, 50 min):</strong> (5.0 × 3.5 × 68) ÷ 200 = 5.95 kcal/min × 50 = <strong>297.5 kcal per session</strong> (595 kcal across 2 sessions).</li>
              <li><strong>Weekly Total:</strong> 537 + 595 = <strong>1,132 gross kcal/week</strong>. Over a 4-week month, that equals 4,528 gross kcal for just £25/month (roughly £0.0055 per calorie burned).</li>
            </ul>

            <h2 className="text-3xl font-bold text-white mt-12 mb-4">Why MET Values Beat Wrist-Based Fitness Trackers</h2>
            <p>
              Independent validation studies from Stanford University and the University of Bath have shown that wrist-worn optical heart-rate trackers can misestimate energy expenditure by 15% to 30%, especially during strength training, rowing, or intervals where wrist movement and blood-flow constriction confuse the sensor. By contrast, standardized MET equations anchored to your exact body mass in kilograms give you a repeatable, transparent baseline.
            </p>
            <p>
              For best results, pair your MET-based workout estimate with a consistent daily step target (7,000 to 10,000 steps) and track your weekly average weight rather than reacting to single-day fluctuations.
            </p>
          </div>

          <Faq items={faqItems} />
          
          <section aria-label="Official Reference Sources" className="mt-8 pt-6 border-t border-slate-800 text-xs text-slate-400">
            <p><strong className="text-slate-200">Official Reference Sources:</strong> <a href="https://pacompendium.com/" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">Compendium of Physical Activities</a> &bull; <a href="https://www.cdc.gov/physical-activity-basics/measuring/index.html" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">CDC: Measuring Physical Activity Intensity</a></p>
          </section>

          <RelatedBlogs currentSlug={canonicalUrl} />
        </article>
      </div>
    </>
  );
};

export default BlogPost;
