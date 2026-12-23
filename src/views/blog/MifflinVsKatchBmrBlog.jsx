'use client';

import React from 'react';
import RelatedBlogs from '@/components/blog/RelatedBlogs';
import Seo from '@/components/Seo';
import Faq from '@/components/Faq';
import { Link } from 'react-router-dom';

const BlogPost = () => {
  const pageTitle = "Mifflin-St Jeor vs Katch-McArdle BMR Guide";
  const pageDescription = "Compare the Mifflin-St Jeor and Katch-McArdle BMR equations to find which calorie formula is most accurate for your body composition and fitness goals.";
  const canonicalUrl = "/blog/mifflin-st-jeor-vs-katch-mcardle-bmr";

  const faqItems = [
    {
      question: "Which BMR formula is more accurate: Mifflin-St Jeor or Katch-McArdle?",
      answer: "Mifflin-St Jeor is the most accurate formula for the general population. Katch-McArdle is more accurate for lean, muscular athletes—provided they know their true body fat percentage."
    },
    {
      question: "Does Katch-McArdle require body fat percentage?",
      answer: "Yes. Katch-McArdle calculates BMR using Lean Body Mass (LBM), so you must know your body fat percentage first."
    },
    {
      question: "Why does Mifflin-St Jeor use age and sex while Katch-McArdle does not?",
      answer: "Age and sex primarily affect BMR because men and younger adults tend to carry more lean muscle mass. Katch-McArdle accounts for lean mass directly, making age and sex unnecessary."
    },
    {
      question: "What is the difference between BMR and TDEE?",
      answer: "BMR (Basal Metabolic Rate) is the calories you burn at complete rest. TDEE (Total Daily Energy Expenditure) multiplies your BMR by an activity factor to include movement and exercise."
    },
    {
      question: "Can I use Mifflin-St Jeor if I am overweight?",
      answer: "Yes. Clinical studies show Mifflin-St Jeor is the most reliable equation for both normal-weight and overweight adults when body fat percentage is unknown."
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
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Mifflin-St Jeor vs Katch-McArdle: Which BMR Formula Should You Use?</h1>
            <p className="text-lg text-slate-300">Every fat-loss or muscle-gain plan starts with Basal Metabolic Rate (BMR). Learn which equation fits your body type best.</p>
          </header>

          <img
            src="/og-preview.png"
            alt="Mifflin-St Jeor versus Katch-McArdle BMR comparison"
            width={1200}
            height={630}
            className="w-full h-auto rounded-xl mb-8 object-cover"
          />

          <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-6 mb-8">
            <h2 className="text-xl font-bold text-white mb-2">Quick Answer</h2>
            <p className="text-slate-200 leading-relaxed">
              Use the Mifflin-St Jeor equation if you do not know your exact body fat percentage—it is the most accurate general-purpose BMR formula. Switch to the Katch-McArdle equation if you are lean or muscular and have a reliable body fat measurement, as it bases calorie burn directly on Lean Body Mass.
            </p>
          </div>

          <div className="prose prose-lg prose-invert mx-auto">
            <p>
              Whether you are cutting calories for summer or planning a lean bulk, your starting point is Basal Metabolic Rate (BMR)—the number of calories your body burns each day just to keep your heart beating, lungs breathing, and organs functioning. Two equations dominate modern nutrition science: Mifflin-St Jeor and Katch-McArdle.
            </p>
            <p>
              You can calculate your BMR and daily calorie target instantly with our <Link to="/health/tdee-calculator" className="text-primary hover:underline">TDEE Calculator</Link>, and check your body composition baseline using our <Link to="/health/bmi-calculator" className="text-primary hover:underline">BMI Calculator</Link>.
            </p>

            <h2 className="text-3xl font-bold text-white mt-12 mb-4">1. The Mifflin-St Jeor Equation (Best for Most People)</h2>
            <p>
              Published in 1990, Mifflin-St Jeor replaced the older Harris-Benedict equation as the clinical gold standard. It uses weight (kg), height (cm), age (years), and biological sex:
            </p>
            <ul>
              <li><strong>Men:</strong> (10 × weight in kg) + (6.25 × height in cm) − (5 × age) + 5</li>
              <li><strong>Women:</strong> (10 × weight in kg) + (6.25 × height in cm) − (5 × age) − 161</li>
            </ul>

            <h2 className="text-3xl font-bold text-white mt-12 mb-4">2. The Katch-McArdle Equation (Best for Athletes)</h2>
            <p>
              Katch-McArdle ignores age and sex completely and focuses on Lean Body Mass (LBM) in kilograms:
            </p>
            <p className="bg-slate-800/50 p-4 rounded-lg text-white font-mono text-sm">
              BMR = 370 + (21.6 × Lean Body Mass in kg)
            </p>
            <p>
              Because muscle tissue burns more calories at rest than fat tissue, Katch-McArdle prevents underestimating calories for muscular athletes and overestimating calories for individuals with higher body fat.
            </p>

            <h2 className="text-3xl font-bold text-white mt-12 mb-4">6-Point Comparison Table: Mifflin-St Jeor vs Katch-McArdle</h2>
            <div className="overflow-x-auto my-8">
              <table className="w-full text-left border-collapse border border-slate-700">
                <thead>
                  <tr className="bg-slate-800 text-white">
                    <th className="p-3 border border-slate-700">Feature</th>
                    <th className="p-3 border border-slate-700">Mifflin-St Jeor</th>
                    <th className="p-3 border border-slate-700">Katch-McArdle</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-3 border border-slate-700 font-semibold text-white">Inputs Needed</td>
                    <td className="p-3 border border-slate-700">Weight, height, age, sex</td>
                    <td className="p-3 border border-slate-700">Weight + Body Fat % (LBM)</td>
                  </tr>
                  <tr className="bg-slate-800/40">
                    <td className="p-3 border border-slate-700 font-semibold text-white">Best For</td>
                    <td className="p-3 border border-slate-700">General population &amp; beginners</td>
                    <td className="p-3 border border-slate-700">Lean / muscular athletes</td>
                  </tr>
                  <tr>
                    <td className="p-3 border border-slate-700 font-semibold text-white">Main Limitation</td>
                    <td className="p-3 border border-slate-700">Ignores muscle-to-fat ratio</td>
                    <td className="p-3 border border-slate-700">Inaccurate if body fat % is guessed</td>
                  </tr>
                  <tr className="bg-slate-800/40">
                    <td className="p-3 border border-slate-700 font-semibold text-white">Clinical Accuracy</td>
                    <td className="p-3 border border-slate-700">Within ±10% for ~82% of adults</td>
                    <td className="p-3 border border-slate-700">Highest when DEXA/caliper LBM is known</td>
                  </tr>
                  <tr>
                    <td className="p-3 border border-slate-700 font-semibold text-white">Age &amp; Sex Adjustment</td>
                    <td className="p-3 border border-slate-700">Built-in (−5 × age, +5 / −161)</td>
                    <td className="p-3 border border-slate-700">None (LBM captures sex/age differences)</td>
                  </tr>
                  <tr className="bg-slate-800/40">
                    <td className="p-3 border border-slate-700 font-semibold text-white">Assessment Cost (US / UK)</td>
                    <td className="p-3 border border-slate-700">$0 / £0 (Scale + tape measure)</td>
                    <td className="p-3 border border-slate-700">$50–$150 / £60–£120 (DEXA scan)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 className="text-3xl font-bold text-white mt-12 mb-4">Two Detailed Worked Numerical Examples</h2>
            <h3 className="text-2xl font-bold text-white mt-8 mb-3">Worked Example 1: 30-Year-Old Male (80 kg / 176 lb, 180 cm, 15% Body Fat)</h3>
            <p>
              Consider a 30-year-old male in Austin, Texas who weighs 80 kg, stands 180 cm tall, and had a $95 DEXA scan confirming 15% body fat.
            </p>
            <ul>
              <li><strong>Mifflin-St Jeor:</strong> (10 × 80) + (6.25 × 180) − (5 × 30) + 5 = 800 + 1,125 − 150 + 5 = <strong>1,780 kcal/day</strong>.</li>
              <li><strong>Katch-McArdle:</strong> Lean Body Mass = 80 × (1 − 0.15) = 68 kg. BMR = 370 + (21.6 × 68) = 370 + 1,468.8 = <strong>1,839 kcal/day</strong>.</li>
              <li><strong>Takeaway:</strong> Because he carries above-average muscle mass, Katch-McArdle estimates 59 kcal/day higher BMR. Multiplied by a 1.55 moderate activity factor, that is a 91 kcal/day difference in TDEE.</li>
            </ul>

            <h3 className="text-2xl font-bold text-white mt-8 mb-3">Worked Example 2: 38-Year-Old Female (72 kg / 159 lb, 165 cm, 34% Body Fat)</h3>
            <p>
              Now consider a 38-year-old female in London, UK who weighs 72 kg, is 165 cm tall, and has 34% body fat measured via skinfold calipers (£40 assessment).
            </p>
            <ul>
              <li><strong>Mifflin-St Jeor:</strong> (10 × 72) + (6.25 × 165) − (5 × 38) − 161 = 720 + 1,031.25 − 190 − 161 = <strong>1,400 kcal/day</strong>.</li>
              <li><strong>Katch-McArdle:</strong> Lean Body Mass = 72 × (1 − 0.34) = 47.52 kg. BMR = 370 + (21.6 × 47.52) = 370 + 1,026.4 = <strong>1,396 kcal/day</strong>.</li>
              <li><strong>Takeaway:</strong> Both formulas converge within 4 kcal/day, proving why Mifflin-St Jeor is so reliable for everyday adults without needing a paid body-fat scan.</li>
            </ul>

            <h2 className="text-3xl font-bold text-white mt-12 mb-4">How to Turn BMR into Your Daily Calorie Target</h2>
            <p>
              Never eat at your raw BMR—doing so under-fuels basic daily movement and can trigger fatigue and muscle loss. Instead, multiply your BMR by an activity multiplier (1.2 for sedentary desk work, 1.375 for light exercise 1–3 days/week, 1.55 for moderate training 3–5 days/week, or 1.725 for heavy daily training) to find your Total Daily Energy Expenditure (TDEE).
            </p>
            <p>
              From your TDEE, subtract 300 to 500 kcal/day for sustainable fat loss (roughly 0.5 to 1 lb or 0.25 to 0.5 kg per week), or add 200 to 300 kcal/day for lean muscle gain. Re-evaluate your weight trend every 14 days and adjust by 100 kcal if progress stalls.
            </p>
          </div>

          <Faq items={faqItems} />
          
          <section aria-label="Official Reference Sources" className="mt-8 pt-6 border-t border-slate-800 text-xs text-slate-400">
            <p><strong className="text-slate-200">Official Reference Sources:</strong> <a href="https://pubmed.ncbi.nlm.nih.gov/2305711/" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">Mifflin-St Jeor (1990) - PubMed</a></p>
          </section>

          <RelatedBlogs currentSlug={canonicalUrl} />
        </article>
      </div>
    </>
  );
};

export default BlogPost;
