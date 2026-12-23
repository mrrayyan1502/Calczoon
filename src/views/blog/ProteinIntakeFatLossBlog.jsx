'use client';

import React from 'react';
import RelatedBlogs from '@/components/blog/RelatedBlogs';
import Seo from '@/components/Seo';
import Faq from '@/components/Faq';
import { Link } from 'react-router-dom';

const BlogPost = () => {
  const pageTitle = "Protein Intake for Fat Loss: Macro Guide";
  const pageDescription = "Learn how much protein you need per day for fat loss and muscle retention, with worked gram targets in pounds and kilograms plus a macro breakdown table.";
  const canonicalUrl = "/blog/protein-intake-fat-loss-macro-guide";

  const faqItems = [
    {
      question: "How much protein should I eat per day to lose fat?",
      answer: "Research supports 0.7 to 1.0 grams of protein per pound of body weight (1.6 to 2.2 grams per kilogram) during a calorie deficit to preserve lean muscle and control hunger."
    },
    {
      question: "Should I base protein intake on current weight or goal weight?",
      answer: "If you are significantly overweight, base your protein target on your goal weight or lean body mass (roughly 1 gram per cm of height is a simple alternative)."
    },
    {
      question: "Does eating high protein harm healthy kidneys?",
      answer: "No. Clinical studies consistently show that high-protein diets (up to 2.2+ g/kg) are safe for individuals with healthy kidney function."
    },
    {
      question: "How many calories are in 1 gram of protein?",
      answer: "Protein provides 4 calories per gram, the same as carbohydrates, while fat provides 9 calories per gram."
    },
    {
      question: "Can I hit my protein goals on a vegetarian or vegan diet?",
      answer: "Yes, by combining high-protein plant foods like tofu, tempeh, seitan, lentils, edamame, and plant-based protein powders."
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
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Protein Intake for Fat Loss: How Much Do You Really Need?</h1>
            <p className="text-lg text-slate-300">The evidence-based macro guide to preserving lean muscle, curbing cravings, and maximizing fat loss in a calorie deficit.</p>
          </header>

          <img
            src="/og-preview.png"
            alt="Protein intake for fat loss macro guide"
            width={1200}
            height={630}
            className="w-full h-auto rounded-xl mb-8 object-cover"
          />

          <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-6 mb-8">
            <h2 className="text-xl font-bold text-white mb-2">Quick Answer</h2>
            <p className="text-slate-200 leading-relaxed">
              For optimal fat loss without losing muscle, aim for 0.7 to 1.0 grams of protein per pound of body weight (1.6 to 2.2 grams per kilogram) daily. High protein boosts satiety, burns more calories during digestion, and protects lean tissue while you diet.
            </p>
          </div>

          <div className="prose prose-lg prose-invert mx-auto">
            <p>
              When you cut calories to lose weight, your body does not automatically burn only fat—it can also break down valuable muscle tissue for energy. Eating enough protein is the single most effective nutritional lever to ensure the weight you lose comes from body fat, not lean muscle.
            </p>
            <p>
              You can dial in your exact daily protein, carb, and fat targets using our <Link to="/health/macro-calculator" className="text-primary hover:underline">Macro Calculator</Link> and find your starting calorie deficit with our <Link to="/health/tdee-calculator" className="text-primary hover:underline">TDEE Calculator</Link>.
            </p>

            <h2 className="text-3xl font-bold text-white mt-12 mb-4">Daily Protein Targets by Body Weight (6-Tier Chart)</h2>
            <div className="overflow-x-auto my-8">
              <table className="w-full text-left border-collapse border border-slate-700">
                <thead>
                  <tr className="bg-slate-800 text-white">
                    <th className="p-3 border border-slate-700">Body Weight</th>
                    <th className="p-3 border border-slate-700">Minimum (1.6 g/kg)</th>
                    <th className="p-3 border border-slate-700">Optimal (2.0 g/kg)</th>
                    <th className="p-3 border border-slate-700">Aggressive Cut (2.2 g/kg)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-3 border border-slate-700 font-semibold text-white">121 lbs (55 kg)</td>
                    <td className="p-3 border border-slate-700">88 g (352 kcal)</td>
                    <td className="p-3 border border-slate-700">110 g (440 kcal)</td>
                    <td className="p-3 border border-slate-700">121 g (484 kcal)</td>
                  </tr>
                  <tr className="bg-slate-800/40">
                    <td className="p-3 border border-slate-700 font-semibold text-white">132 lbs (60 kg)</td>
                    <td className="p-3 border border-slate-700">96 g (384 kcal)</td>
                    <td className="p-3 border border-slate-700">120 g (480 kcal)</td>
                    <td className="p-3 border border-slate-700">132 g (528 kcal)</td>
                  </tr>
                  <tr>
                    <td className="p-3 border border-slate-700 font-semibold text-white">154 lbs (70 kg)</td>
                    <td className="p-3 border border-slate-700">112 g (448 kcal)</td>
                    <td className="p-3 border border-slate-700">140 g (560 kcal)</td>
                    <td className="p-3 border border-slate-700">154 g (616 kcal)</td>
                  </tr>
                  <tr className="bg-slate-800/40">
                    <td className="p-3 border border-slate-700 font-semibold text-white">165 lbs (75 kg)</td>
                    <td className="p-3 border border-slate-700">120 g (480 kcal)</td>
                    <td className="p-3 border border-slate-700">150 g (600 kcal)</td>
                    <td className="p-3 border border-slate-700">165 g (660 kcal)</td>
                  </tr>
                  <tr>
                    <td className="p-3 border border-slate-700 font-semibold text-white">187 lbs (85 kg)</td>
                    <td className="p-3 border border-slate-700">136 g (544 kcal)</td>
                    <td className="p-3 border border-slate-700">170 g (680 kcal)</td>
                    <td className="p-3 border border-slate-700">187 g (748 kcal)</td>
                  </tr>
                  <tr className="bg-slate-800/40">
                    <td className="p-3 border border-slate-700 font-semibold text-white">198 lbs (90 kg)</td>
                    <td className="p-3 border border-slate-700">144 g (576 kcal)</td>
                    <td className="p-3 border border-slate-700">180 g (720 kcal)</td>
                    <td className="p-3 border border-slate-700">198 g (792 kcal)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 className="text-3xl font-bold text-white mt-12 mb-4">Why Protein Accelerates Fat Loss: The Thermic Effect</h2>
            <p>
              Beyond protecting muscle tissue, protein has the highest Thermic Effect of Food (TEF) of all macronutrients. Roughly <strong>20% to 30%</strong> of the calories you eat from protein are burned just digesting and processing it, compared to 5% to 10% for carbohydrates and 0% to 3% for dietary fat. If you eat 160 grams of protein (640 kcal), your body expends roughly 130 to 190 kcal simply metabolizing those amino acids.
            </p>
            <p>
              Protein also stimulates satiety hormones like PYY and GLP-1 while suppressing ghrelin, the primary hunger hormone. That is why swapping a 400-calorie pastry breakfast for a 400-calorie egg-white and Greek yogurt bowl dramatically reduces afternoon snacking—and keeps your grocery budget predictable in both the US ($) and UK (£).
            </p>

            <h2 className="text-3xl font-bold text-white mt-12 mb-4">Two Detailed Worked Numerical Examples</h2>
            <h3 className="text-2xl font-bold text-white mt-8 mb-3">Worked Example 1: US Male on a 2,100 kcal Fat-Loss Cut (180 lb / 81.6 kg)</h3>
            <p>
              Suppose a 180 lb (81.6 kg) man in Denver has a maintenance TDEE of 2,600 kcal and sets a 500 kcal deficit for a <strong>2,100 kcal/day</strong> fat-loss target.
            </p>
            <ul>
              <li><strong>Protein Target (0.9 g/lb):</strong> 180 × 0.9 = <strong>162 g/day</strong> (162 × 4 = 648 kcal, or 31% of total calories).</li>
              <li><strong>Fat Target (0.35 g/lb):</strong> 180 × 0.35 = <strong>63 g/day</strong> (63 × 9 = 567 kcal, or 27% of total calories).</li>
              <li><strong>Remaining Carbohydrates:</strong> 2,100 − 648 − 567 = 885 kcal ÷ 4 = <strong>221 g/day</strong> (42% of total calories).</li>
              <li><strong>Budget Check:</strong> Using chicken breast ($3.99/lb), eggs ($3.50/dozen), and whey isolate ($1.10/scoop), hitting 162 g of protein costs roughly $6.50 to $8.00 per day.</li>
            </ul>

            <h3 className="text-2xl font-bold text-white mt-8 mb-3">Worked Example 2: UK Female on a 1,650 kcal Cut (68 kg / 150 lb)</h3>
            <p>
              Now consider a 68 kg (150 lb) woman in Leeds with a 2,050 kcal TDEE aiming for a 400 kcal deficit (<strong>1,650 kcal/day</strong>).
            </p>
            <ul>
              <li><strong>Protein Target (2.0 g/kg):</strong> 68 × 2.0 = <strong>136 g/day</strong> (136 × 4 = 544 kcal, or 33% of total calories).</li>
              <li><strong>Fat Target (0.8 g/kg):</strong> 68 × 0.8 = <strong>54 g/day</strong> (54 × 9 = 486 kcal, or 29% of total calories).</li>
              <li><strong>Remaining Carbohydrates:</strong> 1,650 − 544 − 486 = 620 kcal ÷ 4 = <strong>155 g/day</strong> (38% of total calories).</li>
              <li><strong>Budget Check:</strong> Combining 0% fat Greek yogurt (£1.65/500g), tinned tuna (£0.95/tin), and chicken thighs (£3.20/kg) easily delivers 136 g/day for under £5.50/day.</li>
            </ul>

            <h2 className="text-3xl font-bold text-white mt-12 mb-4">Meal Timing &amp; Protein Distribution</h2>
            <p>
              To maximize muscle protein synthesis, divide your daily total across 3 to 4 meals containing 30 to 45 grams of protein each. Spreading intake evenly—rather than eating 15 g at breakfast and 90 g at dinner—keeps muscle-building signals elevated all day.
            </p>
          </div>

          <Faq items={faqItems} />
          
          <section aria-label="Official Reference Sources" className="mt-8 pt-6 border-t border-slate-800 text-xs text-slate-400">
            <p><strong className="text-slate-200">Official Reference Sources:</strong> <a href="https://www.dietaryguidelines.gov/" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">USDA Dietary Guidelines for Americans</a></p>
          </section>

          <RelatedBlogs currentSlug={canonicalUrl} />
        </article>
      </div>
    </>
  );
};

export default BlogPost;
