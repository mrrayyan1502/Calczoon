'use client';

import React from 'react';
import RelatedBlogs from '@/components/blog/RelatedBlogs';
import Seo from '@/components/Seo';
import Faq from '@/components/Faq';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const CaloriesBurnedBlog = () => {
    const pageTitle = "Calories Burned Guide: MET Values, Exercise Physics & Caloric Expenditure";
    const pageDescription = "Understand the clinical science behind exercise caloric burn. Learn how Metabolic Equivalent of Task (MET) values, body weight, and duration dictate workout expenditure.";
    const canonicalUrl = "/blog/calories-burned-guide";

    const faqItems = [
        {
            question: "What is a MET (Metabolic Equivalent of Task) value?",
            answer: "A MET is a standardized physiological measure representing the energy cost of physical activities. One MET (1.0) equals the resting metabolic rate of a seated adult, approximately 3.5 milliliters of oxygen consumption per kilogram of body weight per minute (or ~1 kcal/kg/hour)."
        },
        {
            question: "Why do heavier individuals burn more calories during the same workout?",
            answer: "Moving a larger mass against gravity or resistance requires more mechanical work and oxygen consumption. Because the standard caloric equation scales directly with body weight in kilograms, a 90 kg individual expends more energy performing the same exercise than a 60 kg individual."
        },
        {
            question: "How accurate are wearable fitness trackers compared to MET formulas?",
            answer: "Consumer fitness trackers combine heart-rate photoplethysmography and accelerometers with proprietary algorithms. While helpful for tracking trends, validation studies show wearable error rates typically range between 10% and 25%. The Ainsworth Compendium MET equation provides a standardized clinical benchmark based on laboratory indirect calorimetry."
        },
        {
            question: "Does strength training burn more or fewer calories than cardio?",
            answer: "Traditional strength training burns fewer calories during the active session (MET 3.5 to 6.0) compared to vigorous running or cycling (MET 8.0 to 12.0). However, resistance training preserves and builds lean muscle tissue, which elevates resting metabolic rate and promotes excess post-exercise oxygen consumption (EPOC)."
        },
        {
            question: "What is the difference between the clinical and simple caloric equations?",
            answer: "The clinical formula (MET * weightInKg * 3.5 / 200 * minutes) accounts directly for standard human resting oxygen consumption (3.5 ml O2/kg/min). The simplified approximation (MET * weightInKg * hours) rounds 1 MET to exactly 1.0 kcal/kg/hour, producing nearly identical values suitable for quick estimates."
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
        "url": "https://calczoon.com/logo.png"
      }
    },
    "datePublished": "2023-10-31",
    "dateModified": "2026-11-14"
  };

  return (
        <>
            <Seo title={pageTitle} description={pageDescription} canonicalUrl={canonicalUrl} schema={blogSchema} faqSchema={faqItems} />
            <div className="w-full max-w-4xl mx-auto py-12 px-4 text-slate-300">
                <motion.article 
                    initial={{ opacity: 0, y: 20 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    transition={{ duration: 0.5 }} 
                    className="prose prose-lg prose-invert mx-auto"
                >
                    <header className="mb-8 text-center">
                        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
                            Calories Burned Guide: MET Values, Exercise Physics & Caloric Expenditure
                        </h1>
                        <p className="text-lg text-slate-300">
                            Demystify exercise energy expenditure. Discover how clinical exercise science quantifies the caloric impact of running, cycling, swimming, and strength training.
                        </p>
                    </header>

                    <p>
                        Whether your objective is fat loss, athletic conditioning, or maintaining energy balance, understanding how many calories your body expends during exercise is essential. However, gym equipment displays and smartwatch estimations frequently report wildly divergent numbers for the same workout. To determine reliable figures, exercise physiologists rely on standardized Metabolic Equivalent of Task (MET) ratings established in clinical research.
                    </p>

                    <h2 className="text-3xl font-bold text-white mt-12 mb-4">The Science of Metabolic Equivalents (METs)</h2>
                    <p>
                        The primary reference for activity energy expenditure is the <em>Compendium of Physical Activities</em> (Ainsworth et al., 2011). In this system:
                    </p>
                    <ul>
                        <li><strong>1.0 MET:</strong> The energy consumed while sitting quietly at rest (defined as 3.5 ml of oxygen per kilogram of body weight per minute, or approximately 1 kcal per kilogram per hour).</li>
                        <li><strong>Moderate-Intensity Activities (3.0 – 6.0 METs):</strong> Brisk walking (3.5–5.0 METs), general weight training (3.5 METs), or recreational cycling (4.0 METs).</li>
                        <li><strong>Vigorous-Intensity Activities (&gt;6.0 METs):</strong> Freestyle swimming (7.0–10.0 METs), 6 mph running (9.8 METs), or jumping rope (11.0 METs).</li>
                    </ul>

                    <h2 className="text-3xl font-bold text-white mt-12 mb-4">The Clinical Caloric Expenditure Formula</h2>
                    <p>
                        To calculate the energy burned during an activity, clinical exercise science utilizes the oxygen-consumption equation:
                    </p>
                    <div className="bg-slate-800/80 p-5 rounded-xl border border-slate-700 my-6 text-center font-mono text-emerald-400 text-lg">
                        Calories Burned / Minute = (MET &times; Weight in kg &times; 3.5) / 200
                    </div>
                    <p>
                        Multiplying this rate by the total duration of the exercise session in minutes provides total caloric expenditure:
                    </p>
                    <div className="bg-slate-800/80 p-5 rounded-xl border border-slate-700 my-6 text-center font-mono text-emerald-400 text-lg">
                        Total Energy Expended (kcal) = (Calories / Minute) &times; Duration (minutes)
                    </div>

                    <h2 className="text-3xl font-bold text-white mt-12 mb-4">Worked Calculation Examples</h2>

                    <div className="bg-slate-800/60 p-6 rounded-xl border border-slate-700 my-6">
                        <h3 className="text-xl font-bold text-white mb-2">Example 1: Running at 6 mph (10-minute mile pace)</h3>
                        <p className="text-slate-300 text-sm mb-3">
                            <strong>Athlete Weight:</strong> 70 kg (approx. 154 lbs)<br />
                            <strong>Activity:</strong> Running, 6 mph (MET = 9.8)<br />
                            <strong>Duration:</strong> 45 minutes
                        </p>
                        <ul className="text-slate-300 text-sm space-y-1">
                            <li><strong>Rate per minute:</strong> (9.8 &times; 70 &times; 3.5) / 200 = 2,401 / 200 = <strong>12.005 kcal/min</strong>.</li>
                            <li><strong>Session total:</strong> 12.005 &times; 45 minutes = <strong>540 kcal</strong>.</li>
                        </ul>
                    </div>

                    <div className="bg-slate-800/60 p-6 rounded-xl border border-slate-700 my-6">
                        <h3 className="text-xl font-bold text-white mb-2">Example 2: Moderate Lap Cycling</h3>
                        <p className="text-slate-300 text-sm mb-3">
                            <strong>Athlete Weight:</strong> 85 kg (approx. 187 lbs)<br />
                            <strong>Activity:</strong> Cycling, 12–14 mph moderate effort (MET = 8.0)<br />
                            <strong>Duration:</strong> 60 minutes
                        </p>
                        <ul className="text-slate-300 text-sm space-y-1">
                            <li><strong>Rate per minute:</strong> (8.0 &times; 85 &times; 3.5) / 200 = 2,380 / 200 = <strong>11.9 kcal/min</strong>.</li>
                            <li><strong>Session total:</strong> 11.9 &times; 60 minutes = <strong>714 kcal</strong>.</li>
                        </ul>
                    </div>

                    <h2 className="text-3xl font-bold text-white mt-12 mb-4">Important Real-World Limitations</h2>
                    <ul>
                        <li>
                            <strong>Biomechanical Efficiency:</strong> Highly trained runners or swimmers move with greater mechanical efficiency and therefore burn slightly fewer calories at a given speed than untrained novices.
                        </li>
                        <li>
                            <strong>Body Composition:</strong> Two individuals weighing 80 kg will have different metabolic rates if one has 12% body fat and the other has 28% body fat, as metabolically active muscle mass consumes more oxygen.
                        </li>
                        <li>
                            <strong>Gross vs. Net Expenditure:</strong> Calorie calculators report <em>gross</em> energy expenditure, which includes the baseline calories your body would have burned resting during that same time period.
                        </li>
                    </ul>

                    <div className="text-center mt-12 p-6 bg-slate-800/50 rounded-lg border border-slate-700">
                        <h3 className="text-2xl font-bold text-white mb-2">Calculate Your Workout Calorie Burn</h3>
                        <p className="mb-4 text-slate-300">
                            Estimate your caloric expenditure across 18 distinct activities using our verified clinical calculation engine.
                        </p>
                        <Link 
                            to="/health/calories-burned-calculator" 
                            className="inline-block bg-primary text-slate-900 font-bold py-3 px-6 rounded-lg hover:bg-primary/90 transition-colors"
                        >
                            Open Calories Burned Calculator
                        </Link>
                    </div>

                    <div className="mt-12">
                        <h3 className="text-2xl font-bold text-white mb-4">Related Health & Fitness Calculators</h3>
                        <ul className="list-none p-0 space-y-2">
                            <li><Link to="/health/tdee-calculator" className="text-primary hover:underline">TDEE Calculator</Link>: Calculate your Total Daily Energy Expenditure and baseline BMR.</li>
                            <li><Link to="/health/macro-calculator" className="text-primary hover:underline">Macro Calculator</Link>: Plan your daily protein, carbohydrate, and fat targets.</li>
                            <li><Link to="/health/water-intake-calculator" className="text-primary hover:underline">Water Intake Calculator</Link>: Determine optimal hydration needs based on activity level.</li>
                        </ul>
                    </div>

                    <RelatedBlogs category="health" />
                </motion.article>
                <Faq items={faqItems} className="mt-12" />
            </div>
        </>
    );
};

export default CaloriesBurnedBlog;
