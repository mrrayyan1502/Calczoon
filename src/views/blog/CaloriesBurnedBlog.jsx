'use client';

import React from 'react';
import { Clock, User, Calendar, ArrowLeft, Flame, Calculator, HelpCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import RelatedBlogs from '@/components/blog/RelatedBlogs';
import RelatedTools from '@/components/calculators/tdee/RelatedTools';

const CaloriesBurnedBlog = () => {
    const pageTitle = "Calories Burned Guide: MET Values, Exercise Intensity & Weight Loss Math";
    const pageDescription = "Understand how calories burned during exercise are calculated using MET values, body weight, and duration, plus why fitness trackers often overestimate energy expenditure.";
    const canonicalUrl = "/blog/calories-burned-guide";

    const faqItems = [
        {
            question: "What is a MET value in exercise science?",
            answer: "A Metabolic Equivalent of Task (MET) measures the energy cost of physical activity relative to sitting quietly at rest. 1 MET equals 1 kcal/kg/hour. Running at 6 mph (10 min/mile) is roughly 9.8 METs, meaning it burns 9.8 times more calories per minute than resting."
        },
        {
            question: "How accurate are smartwatches and gym cardio machines for calories burned?",
            answer: "Stanford University and UK sports science studies show that wrist-worn fitness trackers and treadmill consoles often overestimate calories burned by 15% to 40%, especially during strength training or interval workouts."
        },
        {
            question: "Does a heavier person burn more calories doing the same workout?",
            answer: "Yes. Moving a larger body mass against gravity requires more mechanical work. A 200 lb (90.7 kg) person running for 30 minutes burns roughly 33% more calories than a 150 lb (68 kg) person running at the exact same pace."
        },
        {
            question: "How many calories do I need to burn to lose 1 pound of fat?",
            answer: "One pound (0.45 kg) of body fat stores approximately 3,500 kcal of energy. Creating a 500 kcal daily deficit through a combination of diet and exercise yields roughly 1 pound of fat loss per week."
        },
        {
            question: "Is walking or running better for burning calories?",
            answer: "Running burns roughly twice as many calories per minute as walking, making it more time-efficient. However, brisk walking is low-impact, easier to recover from, and sustainable daily without increasing injury risk."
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
        "image": "https://calczoon.com/calczoon-logo-full.png",
        "author": {
            "@type": "Organization",
            "name": "Muhammad Qureshi"
        },
        "publisher": {
            "@type": "Organization",
            "name": "CalcZoon",
            "logo": {
                "@type": "ImageObject",
                "url": "https://calczoon.com/calczoon-logo-full.png"
            }
        },
        "datePublished": "2023-10-31",
        "dateModified": "2026-12-17"
    };

    return (
        <>
            <Seo
                title={pageTitle}
                description={pageDescription}
                canonicalUrl={canonicalUrl}
                schema={blogSchema}
                faqSchema={faqItems}
            />
            <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <Link to="/blog" className="inline-flex items-center text-primary hover:text-primary/80 mb-8 transition-colors">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to all articles
                </Link>

                <article>
                    <header className="mb-10">
                        <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
                            Calories Burned Guide: MET Values, Exercise Intensity &amp; Weight Loss Math
                        </h1>

                        <div className="flex flex-wrap items-center gap-6 text-slate-400 text-sm mb-8">
                            <div className="flex items-center">
                                <User className="h-4 w-4 mr-2 text-primary" />
                                <span>Muhammad Qureshi</span>
                            </div>
                            <div className="flex items-center">
                                <Calendar className="h-4 w-4 mr-2 text-primary" />
                                <span>Updated Late 2026</span>
                            </div>
                            <div className="flex items-center">
                                <Clock className="h-4 w-4 mr-2 text-primary" />
                                <span>8 min read</span>
                            </div>
                        </div>

                        <div className="relative rounded-2xl overflow-hidden mb-10 shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=1200&q=80"
                                alt="Runner tracking exercise intensity and calories burned"
                                width={1200}
                                height={630}
                                className="w-full h-64 md:h-96 object-cover"
                            />
                        </div>

                        <div className="p-6 bg-slate-900/80 border-l-4 border-primary rounded-r-xl mb-8">
                            <p className="text-slate-200 text-base leading-relaxed m-0">
                                <strong className="text-white">Direct Answer:</strong> Exercise calorie burn is calculated using the Compendium of Physical Activities MET formula: Calories/min = (MET &times; 3.5 &times; Weight in kg) &divide; 200. A 75 kg (165 lb) adult running at 6 mph (9.8 METs) for 30 minutes burns approximately 386 kcal.
                            </p>
                        </div>
                    </header>

                    <div className="prose prose-lg prose-invert max-w-none space-y-8 text-slate-300">
                        <p>
                            Whether you are training for a marathon in London, cycling in Colorado, or managing a daily calorie deficit, knowing how much energy your workouts actually expend prevents the classic "I earned this" overeating trap.
                        </p>

                        <h2 className="text-2xl font-bold text-white mt-10 mb-4">1. The MET Formula Explained</h2>
                        <div className="p-5 bg-slate-900/70 rounded-xl border border-slate-800 space-y-2">
                            <p className="font-mono text-primary text-sm md:text-base m-0">
                                Total Calories Burned = Duration (min) &times; (MET &times; 3.5 &times; Weight in kg) &divide; 200
                            </p>
                        </div>

                        <div className="overflow-x-auto my-8">
                            <table className="w-full text-left border-collapse border border-slate-800 rounded-xl overflow-hidden">
                                <thead>
                                    <tr className="bg-slate-900 text-white">
                                        <th className="p-4 border-b border-slate-800">Activity</th>
                                        <th className="p-4 border-b border-slate-800">MET Value</th>
                                        <th className="p-4 border-b border-slate-800">30 min (150 lb / 68 kg)</th>
                                        <th className="p-4 border-b border-slate-800">30 min (190 lb / 86 kg)</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-800 text-sm">
                                    <tr className="bg-slate-950/50">
                                        <td className="p-4 font-medium text-white">Brisk Walking (3.5 mph)</td>
                                        <td className="p-4">4.3 METs</td>
                                        <td className="p-4">154 kcal</td>
                                        <td className="p-4">194 kcal</td>
                                    </tr>
                                    <tr className="bg-slate-900/30">
                                        <td className="p-4 font-medium text-white">Weight Training (Vigorous)</td>
                                        <td className="p-4">6.0 METs</td>
                                        <td className="p-4">214 kcal</td>
                                        <td className="p-4">271 kcal</td>
                                    </tr>
                                    <tr className="bg-slate-950/50">
                                        <td className="p-4 font-medium text-white">Cycling (12–14 mph)</td>
                                        <td className="p-4">8.0 METs</td>
                                        <td className="p-4">286 kcal</td>
                                        <td className="p-4">361 kcal</td>
                                    </tr>
                                    <tr className="bg-slate-900/30">
                                        <td className="p-4 font-medium text-white">Running (6 mph / 10 min mile)</td>
                                        <td className="p-4">9.8 METs</td>
                                        <td className="p-4 text-emerald-400 font-semibold">350 kcal</td>
                                        <td className="p-4 text-emerald-400 font-semibold">442 kcal</td>
                                    </tr>
                                    <tr className="bg-slate-950/50">
                                        <td className="p-4 font-medium text-white">Swimming Laps (Moderate)</td>
                                        <td className="p-4">7.0 METs</td>
                                        <td className="p-4">250 kcal</td>
                                        <td className="p-4">316 kcal</td>
                                    </tr>
                                    <tr className="bg-slate-900/30">
                                        <td className="p-4 font-medium text-white">Jump Rope (100 skips/min)</td>
                                        <td className="p-4">11.8 METs</td>
                                        <td className="p-4 text-emerald-400 font-semibold">421 kcal</td>
                                        <td className="p-4 text-emerald-400 font-semibold">533 kcal</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <h2 className="text-2xl font-bold text-white mt-10 mb-4">2. Gross vs. Net Calories Burned</h2>
                        <p>
                            Fitness trackers and treadmills often display <strong>gross calories</strong>—the total energy your body uses during the workout, including your Basal Metabolic Rate (BMR) that you would have burned just sitting on the sofa. To find your <strong>net calories burned</strong> (the true extra energy from exercise), subtract 1.0 MET (your resting metabolic rate) from the activity's MET value:
                        </p>
                        <div className="p-5 bg-slate-900/70 rounded-xl border border-slate-800 space-y-2">
                            <p className="font-mono text-primary text-sm md:text-base m-0">
                                Net Calories = Duration (min) &times; ((MET - 1.0) &times; 3.5 &times; Weight in kg) &divide; 200
                            </p>
                        </div>
                        <p>
                            Understanding this distinction is crucial for weight management. Whether you are paying $150/month for a boutique US gym membership or £40/month for a UK leisure centre, overestimating workout burn by 100–150 kcal per session can easily stall fat loss if you eat those calories back.
                        </p>

                        <h2 className="text-2xl font-bold text-white mt-10 mb-4">3. Two Detailed Worked Numerical Examples</h2>
                        <div className="p-6 bg-slate-900/60 rounded-xl border border-slate-800 my-6">
                            <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                                <Calculator className="h-5 w-5 text-primary" /> Example 1 (US): 165 lb (75 kg) Runner for 45 Minutes at 6 mph (9.8 METs)
                            </h3>
                            <ul className="text-sm space-y-1 text-slate-300 list-disc list-inside">
                                <li><strong>Gross Burn Rate:</strong> (9.8 &times; 3.5 &times; 75) &divide; 200 = 2,572.5 &divide; 200 = <strong className="text-white">12.86 kcal/min</strong>.</li>
                                <li><strong>Total Gross Calories (45 min):</strong> 12.86 &times; 45 = <strong className="text-emerald-400">579 kcal</strong>.</li>
                                <li><strong>Net Calories (subtracting 1.0 MET resting):</strong> 45 &times; ((8.8 &times; 3.5 &times; 75) &divide; 200) = <strong className="text-white">520 kcal</strong>.</li>
                            </ul>
                        </div>

                        <div className="p-6 bg-slate-900/60 rounded-xl border border-slate-800 my-6">
                            <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                                <Calculator className="h-5 w-5 text-primary" /> Example 2 (UK): 68 kg Cyclist Commuting 40 Minutes at 13 mph (8.0 METs)
                            </h3>
                            <ul className="text-sm space-y-1 text-slate-300 list-disc list-inside">
                                <li><strong>Gross Burn Rate:</strong> (8.0 &times; 3.5 &times; 68) &divide; 200 = 1,904 &divide; 200 = <strong className="text-white">9.52 kcal/min</strong>.</li>
                                <li><strong>Total Gross Calories (40 min):</strong> 9.52 &times; 40 = <strong className="text-emerald-400">381 kcal</strong>.</li>
                                <li><strong>Weekly Impact (5 days/week):</strong> 381 &times; 5 = <strong className="text-white">1,905 kcal/week</strong> (roughly 0.25 kg or 0.54 lbs of fat-energy equivalent, while saving £25–£40/week on UK rail or fuel costs).</li>
                            </ul>
                        </div>

                        <h2 className="text-2xl font-bold text-white mt-12 mb-6">Frequently Asked Questions</h2>
                        <div className="space-y-4 my-6">
                            {faqItems.map((item, idx) => (
                                <div key={idx} className="p-5 bg-slate-900/60 rounded-xl border border-slate-800">
                                    <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2">
                                        <HelpCircle className="h-5 w-5 text-primary shrink-0" /> {item.question}
                                    </h3>
                                    <p className="text-sm text-slate-300 leading-relaxed m-0">{item.answer}</p>
                                </div>
                            ))}
                        </div>

                        <div className="p-6 bg-slate-900/80 rounded-xl border border-primary/30 my-8">
                            <h3 className="text-lg font-bold text-white mb-2">Calculate Your Workout Energy Burn</h3>
                            <p className="text-slate-300 text-sm mb-4">
                                Use our Calories Burned Calculator to estimate energy expenditure across dozens of activities based on your exact weight and duration.
                            </p>
                            <Link
                                to="/health/calories-burned-calculator"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-slate-950 font-bold hover:bg-primary/90 transition-colors"
                            >
                                <Calculator className="h-4 w-4" /> Open Calories Burned Calculator <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>

                    <div className="mt-16 pt-8 border-t border-slate-800">
                        
          <section aria-label="Official Reference Sources" className="mt-8 pt-6 border-t border-slate-800 text-xs text-slate-400">
            <p><strong className="text-slate-200">Official Reference Sources:</strong> <a href="https://pacompendium.com/" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">Compendium of Physical Activities (Ainsworth et al.)</a> &bull; <a href="https://www.cdc.gov/physical-activity-basics/guidelines/adults.html" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">CDC: Physical Activity Guidelines</a></p>
          </section>

          <RelatedBlogs currentSlug="calories-burned-guide" />
                        <RelatedTools category="health" />
                    </div>
                </article>
            </div>
        </>
    );
};

export default CaloriesBurnedBlog;
