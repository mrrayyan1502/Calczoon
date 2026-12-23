'use client';

import React from 'react';
import RelatedBlogs from '@/components/blog/RelatedBlogs';
import { Link } from 'react-router-dom';
import { Utensils, TrendingDown, Target, Zap, ArrowRight, Scale, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Seo from '@/components/Seo';

const MacroCalculatorGuide = () => {
  const canonicalUrl = '/blog/macro-calculator-guide';

  const faqItems = [
    {
      question: 'What are the exact Atwater calorie values per gram for protein, carbs, fat, and alcohol?',
      answer:
        'Under the clinical Atwater energy system used on US FDA Nutrition Facts labels and UK/EU nutrition tables, 1 gram of protein supplies 4 kilocalories (kcal), 1 gram of digestible carbohydrate supplies 4 kcal, 1 gram of dietary fat supplies 9 kcal, and 1 gram of pure ethanol (alcohol) supplies 7 kcal. Fermentable dietary fiber averages roughly 2 kcal per gram.'
    },
    {
      question: 'Should I set my macros using percentage splits or grams per pound / kilogram of body weight?',
      answer:
        'Sports nutritionists recommend anchoring protein and essential dietary fat to body weight first—specifically 0.73 to 1.0 grams of protein per pound (1.6 to 2.2 g/kg) and 0.3 to 0.45 g/lb (0.7 to 1.0 g/kg) of fat—then assigning remaining calories to carbohydrates. Fixed percentage ratios work well around 2,000 kcal, but can under-allocate protein on low-calorie cuts or over-allocate protein on high-calorie bulks.'
    },
    {
      question: 'Why do US FDA and UK food labels list carbohydrates differently regarding dietary fiber?',
      answer:
        'On US FDA Nutrition Facts panels, Total Carbohydrate includes both digestible starches/sugars and non-digestible dietary fiber, which is why US dieters sometimes subtract insoluble fiber. On UK and European food packaging, "Carbohydrate" already reports net available digestible carbohydrates, with "Fibre" listed on a separate line—never subtract fibre from a UK food label or you will double-deduct it!'
    },
    {
      question: 'Why does protein intake need to increase when cutting calories for fat loss?',
      answer:
        'During an energy deficit, the liver increases amino acid oxidation and gluconeogenesis, raising the risk of lean skeletal muscle loss. Eating 0.8 to 1.1 grams of protein per pound of body weight (1.8 to 2.4 g/kg)—or scaling to Lean Body Mass if BMI exceeds 30—stimulates mTORC1 muscle protein synthesis, elevates peptide YY satiety hormones, and preserves resting metabolic rate.'
    },
    {
      question: 'What is the lowest safe daily fat intake for hormone production?',
      answer:
        'Clinical endocrinology and USDA/NHS dietary guidelines advise keeping dietary fat at or above 20% of total daily energy intake—or at least 0.3 grams per pound (0.65 g/kg) of body weight. Dietary lipids supply essential omega-3 and omega-6 fatty acids, enable absorption of fat-soluble vitamins A, D, E, and K, and provide cholesterol precursors for testosterone, estrogen, and progesterone.'
    },
    {
      question: 'Should I weigh meats and grains raw or cooked on my kitchen scale?',
      answer:
        'Weigh proteins, rice, oats, and pasta raw/dry before cooking whenever possible, or explicitly select the matching cooked database entry. Grilling 6 oz (170 g) of raw chicken breast evaporates water down to roughly 4.5 oz (128 g) cooked while still holding the same 39 grams of protein, whereas 75 g of dry rice absorbs water to weigh over 210 g cooked.'
    }
  ];

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://calczoon.com/blog/macro-calculator-guide'
    },
    headline: 'How to Count & Balance Macros for Fitness Goals',
    description:
      'Learn how to calculate daily protein, carbohydrate, and fat targets in grams using ISSN g/lb and g/kg benchmarks, USDA/NHS ranges, and worked US/UK body-composition examples.',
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
        title="How to Count & Balance Macros for Fitness Goals"
        description="Learn how to calculate daily protein, carbohydrate, and fat targets in grams using ISSN g/lb and g/kg benchmarks, USDA/NHS ranges, and worked US/UK body-composition examples."
        canonicalUrl={canonicalUrl}
        schema={blogSchema}
        faqSchema={faqItems}
      />
      <article className="bg-gradient-to-b from-slate-900 to-slate-800 text-white min-h-screen">
        <header className="relative border-b border-slate-800">
          <div className="relative h-72 md:h-96 w-full overflow-hidden">
            <img
              alt="Fresh whole-food macronutrient sources including lean proteins, complex carbohydrates, and healthy fats arranged on a table"
              className="w-full h-full object-cover"
              src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1200&q=80"
              width="1200"
              height="630"
            />
            <div className="absolute inset-0 bg-slate-950/75"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center max-w-4xl mx-auto">
              <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full">
                Sports Nutrition &amp; Clinical Dietetics
              </span>
              <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-4">
                How to Count &amp; Balance Macros for Fitness Goals: g/lb, g/kg &amp; Ratio Math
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
            Counting macronutrients divides your daily calorie goal into exact gram targets of protein (4 kcal/g), carbohydrates (4 kcal/g), and dietary fat (9 kcal/g). While total calorie balance controls scale weight change, setting protein at 0.73–1.0 g/lb (1.6–2.2 g/kg) ensures you lose adipose fat rather than lean skeletal muscle.
          </p>

          <section className="space-y-4">
            <h2 className="text-3xl font-bold text-primary mb-4 flex items-center">
              <Utensils className="mr-3 flex-shrink-0" />
              What Are Macronutrients? Atwater Biochemistry &amp; Physiological Roles
            </h2>
            <p className="text-slate-300 leading-relaxed">
              In human nutrition science, <strong>macronutrients</strong> are the energy-yielding chemical substrates required in daily gram quantities to synthesize adenosine triphosphate (ATP), repair organ and muscle tissue, and manufacture steroid and peptide hormones. Pioneered by American agricultural chemist Wilbur Olin Atwater via bomb calorimetry and nitrogen-balance experiments, both US FDA Nutrition Facts panels and UK Food Standards Agency / NHS nutrition labels convert macronutrient mass into metabolizable energy using the <strong>4–4–9–7 Atwater General Factor Equation</strong>:
            </p>
            <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-5 my-6 text-center font-mono text-emerald-400 text-base md:text-lg">
              Total Daily Calories (kcal) = (4 &times; Protein g) + (4 &times; Carbohydrate g) + (9 &times; Fat g) + (7 &times; Alcohol g)
            </div>
            <p className="text-slate-300 leading-relaxed">
              Relying on calories alone treats 2,000 kcal of pastries identically to 2,000 kcal of wild salmon, potatoes, olive oil, and greens. Configuring exact gram quotas in our{' '}
              <Link to="/health/macro-calculator" className="text-primary hover:underline font-semibold">
                Free Macronutrient Calculator
              </Link>{' '}
              aligns each substrate with its physiological job:
            </p>

            <h3 className="text-2xl font-bold text-white mt-6">1. Dietary Protein (4 kcal/g): Essential Amino Acids &amp; Muscle Protein Synthesis</h3>
            <p className="text-slate-300 leading-relaxed">
              Unlike fat (stored in adipocytes) or glucose (stored as glycogen), your body maintains no passive reserve tank for amino acids—every gram of structural protein lives inside functional skeletal muscle, enzymes, antibodies, or organs. Dietary protein delivers nine Essential Amino Acids (EAAs) that humans cannot synthesize internally. Specifically, hitting roughly <strong>2.5 to 3.0 grams of L-leucine per meal</strong> (found in 30 to 40 g of poultry, beef, fish, eggs, Greek yogurt, whey, or soy/pea protein isolate) flips the intracellular mTORC1 switch to stimulate Muscle Protein Synthesis (MPS).
            </p>

            <h3 className="text-2xl font-bold text-white mt-6">2. Carbohydrates (4 kcal/g): Anaerobic Glycogen &amp; Central Nervous Fuel</h3>
            <p className="text-slate-300 leading-relaxed">
              Carbohydrates break down into blood glucose and replenish liver glycogen (~80–110 g, maintaining blood sugar for the brain) and intramuscular glycogen (~350–500 g, powering barbell sets, sprinting, and high-intensity exercise above 65% VO<sub>2</sub>max). Because every 1 gram of stored muscle glycogen binds roughly <strong>3 grams of intracellular water</strong>, initial low-carb weight drops of 3 to 5 lbs (1.5 to 2.3 kg) in the first week reflect glycogen-bound water shifts rather than true adipose loss.
            </p>

            <h3 className="text-2xl font-bold text-white mt-6">3. Dietary Fats (9 kcal/g): Cell Membranes, Fat-Soluble Vitamins &amp; Hormones</h3>
            <p className="text-slate-300 leading-relaxed">
              At 9 kcal per gram, dietary fat packs 2.25 times the energy density of protein or carbs. Monounsaturated fats (extra-virgin olive oil, avocados), omega-3 polyunsaturated EPA/DHA (oily fish, walnuts), and moderate saturated fats construct phospholipid cell bilayers, facilitate absorption of Vitamins A, D, E, and K, and supply essential precursors for testosterone, estradiol, and thyroid signaling.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-bold text-primary mb-4 flex items-center">
              <Target className="mr-3 flex-shrink-0" />
              Two Clinical Ways to Calculate Macros: Percentage Splits vs. Body-Weight (g/lb &amp; g/kg)
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Step one is always establishing your daily calorie budget in our{' '}
              <Link to="/health/tdee-calculator" className="text-primary hover:underline font-semibold">
                TDEE Calculator
              </Link>{' '}
              (see our full{' '}
              <Link to="/blog/tdee-calculator-guide" className="text-primary hover:underline font-semibold">
                TDEE &amp; Energy Balance Guide
              </Link>
              ). Once you know your target daily calories, sports dietitians across the International Society of Sports Nutrition (ISSN), US USDA Acceptable Macronutrient Distribution Ranges (AMDR), and UK British Nutrition Foundation apply one of two mathematical methods:
            </p>

            <h3 className="text-2xl font-bold text-white mt-6">Method 1: Percentage Ratio Equations</h3>
            <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-5 my-4 font-mono text-sm md:text-base text-emerald-300 space-y-2">
              <div>Protein (g/day) = [Daily Calorie Target &times; (Protein % / 100)] &divide; 4</div>
              <div>Carbohydrates (g/day) = [Daily Calorie Target &times; (Carb % / 100)] &divide; 4</div>
              <div>Dietary Fat (g/day) = [Daily Calorie Target &times; (Fat % / 100)] &divide; 9</div>
            </div>

            <h3 className="text-2xl font-bold text-white mt-6">Method 2: Evidence-Based Body-Weight Anchoring (g/lb &amp; g/kg)</h3>
            <p className="text-slate-300 leading-relaxed">
              Because muscle protein turnover scales with tissue mass rather than total calorie intake, setting protein by body weight (or Lean Body Mass from our{' '}
              <Link to="/health/body-fat-calculator" className="text-primary hover:underline font-semibold">
                Body Fat Calculator
              </Link>
              ) prevents extreme calorie budgets from skewing protein quotas (explore fat-loss protein scaling further in our{' '}
              <Link to="/blog/protein-intake-fat-loss-macro-guide" className="text-primary hover:underline font-semibold">
                Protein Intake for Fat Loss per Pound vs. kg Guide
              </Link>
              ):
            </p>
            <ol className="list-decimal list-inside space-y-2 text-slate-300 pl-2">
              <li>
                <strong className="text-white">Anchor Protein:</strong> Set <strong>0.73 to 1.0 g per lb</strong> (<strong>1.6 to 2.2 g per kg</strong>) of body weight during maintenance/bulking, or <strong>0.82 to 1.1 g/lb</strong> (<strong>1.8 to 2.4 g/kg</strong>) during a fat-loss cut. Multiply grams by 4 for protein calories.
              </li>
              <li>
                <strong className="text-white">Anchor Essential Fat:</strong> Set <strong>0.30 to 0.45 g per lb</strong> (<strong>0.65 to 1.0 g per kg</strong>) of body weight (roughly 20% to 30% of calories). Multiply grams by 9 for fat calories.
              </li>
              <li>
                <strong className="text-white">Allocate Remaining Budget to Carbs:</strong> Subtract protein and fat calories from your daily calorie target, then divide the remainder by 4.
              </li>
            </ol>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-bold text-primary mb-4 flex items-center">
              <Scale className="mr-3 flex-shrink-0" />
              US &amp; UK Clinical Macronutrient Split &amp; Body-Weight Benchmark Table
            </h2>
            <div className="overflow-x-auto my-6">
              <table className="w-full text-left border-collapse border border-slate-700 rounded-xl overflow-hidden">
                <thead>
                  <tr className="bg-slate-800 text-white">
                    <th className="p-4 border-b border-slate-700 font-semibold">Fitness Goal</th>
                    <th className="p-4 border-b border-slate-700 font-semibold">P / C / F Split</th>
                    <th className="p-4 border-b border-slate-700 font-semibold">Protein (US g/lb | UK g/kg)</th>
                    <th className="p-4 border-b border-slate-700 font-semibold">Fat (US g/lb | UK g/kg)</th>
                    <th className="p-4 border-b border-slate-700 font-semibold">2,000 kcal Example</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300 text-sm">
                  <tr className="border-b border-slate-700/70 bg-slate-900/40">
                    <td className="p-4 font-bold text-white">Fat Loss / Cutting</td>
                    <td className="p-4 font-mono text-emerald-400">40% / 30% / 30%</td>
                    <td className="p-4">0.85–1.1 g/lb (1.9–2.4 g/kg)</td>
                    <td className="p-4">0.30–0.40 g/lb (0.7–0.9 g/kg)</td>
                    <td className="p-4 font-mono">200g P / 150g C / 67g F</td>
                  </tr>
                  <tr className="border-b border-slate-700/70 bg-slate-800/30">
                    <td className="p-4 font-bold text-white">Body Recomposition</td>
                    <td className="p-4 font-mono text-emerald-400">35% / 35% / 30%</td>
                    <td className="p-4">0.85–1.0 g/lb (1.9–2.2 g/kg)</td>
                    <td className="p-4">0.35–0.45 g/lb (0.8–1.0 g/kg)</td>
                    <td className="p-4 font-mono">175g P / 175g C / 67g F</td>
                  </tr>
                  <tr className="border-b border-slate-700/70 bg-slate-900/40">
                    <td className="p-4 font-bold text-white">Lean Muscle Gain</td>
                    <td className="p-4 font-mono text-emerald-400">30% / 45% / 25%</td>
                    <td className="p-4">0.73–0.95 g/lb (1.6–2.1 g/kg)</td>
                    <td className="p-4">0.35–0.50 g/lb (0.8–1.1 g/kg)</td>
                    <td className="p-4 font-mono">150g P / 225g C / 56g F</td>
                  </tr>
                  <tr className="border-b border-slate-700/70 bg-slate-800/30">
                    <td className="p-4 font-bold text-white">Balanced Maintenance</td>
                    <td className="p-4 font-mono text-blue-300">30% / 40% / 30%</td>
                    <td className="p-4">0.68–0.85 g/lb (1.5–1.9 g/kg)</td>
                    <td className="p-4">0.35–0.50 g/lb (0.8–1.1 g/kg)</td>
                    <td className="p-4 font-mono">150g P / 200g C / 67g F</td>
                  </tr>
                  <tr className="border-b border-slate-700/70 bg-slate-900/40">
                    <td className="p-4 font-bold text-white">Endurance Performance</td>
                    <td className="p-4 font-mono text-amber-300">20% / 55% / 25%</td>
                    <td className="p-4">0.65–0.80 g/lb (1.4–1.8 g/kg)</td>
                    <td className="p-4">0.35–0.45 g/lb (0.8–1.0 g/kg)</td>
                    <td className="p-4 font-mono">100g P / 275g C / 56g F</td>
                  </tr>
                  <tr className="bg-slate-800/30">
                    <td className="p-4 font-bold text-white">Low-Carb / Ketogenic</td>
                    <td className="p-4 font-mono text-amber-400">25% / 5% / 70%</td>
                    <td className="p-4">0.70–0.85 g/lb (1.5–1.9 g/kg)</td>
                    <td className="p-4">0.80–1.10 g/lb (1.8–2.4 g/kg)</td>
                    <td className="p-4 font-mono">125g P / 25g C / 156g F</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-bold text-primary mb-4 flex items-center">
              <TrendingDown className="mr-3 flex-shrink-0" />
              Step-by-Step Worked US &amp; UK Macro Case Studies
            </h2>

            <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-6 my-6 space-y-3">
              <h3 className="text-2xl font-bold text-white">
                Case Study 1 (US Pounds): Cutting Macros for a 180 lb Male Lifting 4 Days/Week
              </h3>
              <p className="text-slate-300 text-sm">
                <strong className="text-white">Scenario:</strong> A 180 lb (81.6 kg) man in Austin has a maintenance TDEE of 2,660 kcal/day and sets a 500 kcal daily deficit to target <strong>2,160 kcal/day</strong>.
              </p>
              <ol className="list-decimal list-inside space-y-2 text-slate-300 text-sm">
                <li>
                  <strong className="text-white">Set Protein at 0.95 g/lb:</strong> <code>180 lbs &times; 0.95 = 171 g protein &times; 4 kcal/g = 684 kcal</code> (31.7%).
                </li>
                <li>
                  <strong className="text-white">Set Fat at 0.35 g/lb:</strong> <code>180 lbs &times; 0.35 = 63 g fat &times; 9 kcal/g = 567 kcal</code> (26.2%).
                </li>
                <li>
                  <strong className="text-white">Fill Remaining Calories With Carbs:</strong> <code>2,160 &minus; (684 + 567) = 909 kcal &divide; 4 kcal/g = 227 g carbs</code> (42.1%).
                </li>
                <li>
                  <strong className="text-white">Meal Split (4 Meals/Day):</strong> Roughly <strong>43g protein, 57g carbs, and 16g fat per meal</strong> (~540 kcal/meal).
                </li>
              </ol>
            </div>

            <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-6 my-6 space-y-3">
              <h3 className="text-2xl font-bold text-white">
                Case Study 2 (UK Stone / kg): Recomposition Split for a 10 Stone (63.5 kg) Female Runner
              </h3>
              <p className="text-slate-300 text-sm">
                <strong className="text-white">Scenario:</strong> A 10 st 0 lb (140 lbs / 63.5 kg) woman in London eats at her active maintenance budget of <strong>2,100 kcal/day</strong> using a 30% Protein / 45% Carbohydrate / 25% Fat performance split.
              </p>
              <ol className="list-decimal list-inside space-y-2 text-slate-300 text-sm">
                <li>
                  <strong className="text-white">Protein (30%):</strong> <code>(2,100 &times; 0.30) &divide; 4 = 630 &divide; 4 = 157.5 g</code> (or cap at 2.0 g/kg = 127 g and shift +30.5 g to carbs for extra running glycogen).
                </li>
                <li>
                  <strong className="text-white">Carbohydrates (45%):</strong> <code>(2,100 &times; 0.45) &divide; 4 = 945 &divide; 4 = 236.25 g</code> (3.72 g/kg).
                </li>
                <li>
                  <strong className="text-white">Dietary Fat (25%):</strong> <code>(2,100 &times; 0.25) &divide; 9 = 525 &divide; 9 = 58.3 g</code> (0.92 g/kg).
                </li>
              </ol>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-bold text-primary mb-4 flex items-center">
              <ShieldCheck className="mr-3 flex-shrink-0" />
              Precision Macro Tracking Rules: Food Scales, Fiber &amp; Alcohol Borrowing
            </h2>
            <ul className="list-disc list-inside space-y-2 text-slate-300 pl-2">
              <li>
                <strong className="text-white">Ditch Measuring Cups for a Digital Gram Scale:</strong> Volumetric tablespoons of peanut butter, olive oil, or oats regularly double intended portions (a heaped tablespoon of nut butter weighs 34 g = 200 kcal rather than the 16 g = 95 kcal label serving).
              </li>
              <li>
                <strong className="text-white">Hit the Clinical Fiber Benchmark:</strong> Both the USDA Dietary Guidelines (14 g fiber per 1,000 kcal) and the UK NHS Scientific Advisory Committee on Nutrition (30 g/day adult target) emphasize whole-food soluble and insoluble fiber for glycemic control and satiety.
              </li>
              <li>
                <strong className="text-white">Borrow Alcohol Calories From Carbs or Fats (Never Protein):</strong> A pint of 5% UK lager (~180–210 kcal) or a 5 oz US glass of Cabernet (~125 kcal) delivers ethanol at 7 kcal/g. Divide total drink calories by 4 to deduct from your daily carb quota, or by 9 to deduct from your fat quota, while keeping protein and daily water intake (via our{' '}
                <Link to="/health/water-intake-calculator" className="text-primary hover:underline font-semibold">
                  Water Intake Calculator
                </Link>
                ) untouched.
              </li>
            </ul>
          </section>

          <section>
            <div className="my-8 bg-slate-900/90 border border-slate-700 rounded-2xl p-8 text-center shadow-xl">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 flex items-center justify-center">
                <Zap className="mr-2 text-emerald-400" />
                Calculate Your Custom Macronutrient Targets
              </h2>
              <p className="text-slate-300 max-w-2xl mx-auto mb-6">
                Generate your exact daily grams of protein, carbohydrates, and healthy fats for fat loss, recomposition, or muscle building in under 30 seconds.
              </p>
              <Button asChild size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-3 rounded-xl shadow-lg">
                <Link to="/health/macro-calculator" className="inline-flex items-center gap-2">
                  Open Free Macro Calculator <ArrowRight className="w-5 h-5" />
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

          <RelatedBlogs currentPath="/blog/macro-calculator-guide" category="health" />
        </div>
      </article>
    </>
  );
};

export default MacroCalculatorGuide;
