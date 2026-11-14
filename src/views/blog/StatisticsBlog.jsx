'use client';

import React from 'react';
import RelatedBlogs from '@/components/blog/RelatedBlogs';
import Seo from '@/components/Seo';
import Faq from '@/components/Faq';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const StatisticsBlog = () => {
    const pageTitle = "Basic Statistics: Mean, Median, Mode & Variance Guide";
    const pageDescription = "Master descriptive statistics. Learn the formulas, practical interpretations, and calculation steps for mean, median, mode, sample variance, and standard deviation.";
    const canonicalUrl = "/blog/statistics-calculator-guide";

    const faqItems = [
        {
            question: "What is the difference between sample and population standard deviation?",
            answer: "A population represents every individual observation in a universe, so variance divides by n. A sample represents an incomplete subset of a larger population. To correct for bias and prevent underestimating true dispersion, sample variance uses Bessel's correction, dividing the sum of squared deviations by (n - 1) instead of n."
        },
        {
            question: "When should I report the median instead of the mean?",
            answer: "Use the median when dealing with skewed distributions or datasets containing severe outliers (such as household income or real estate prices). The arithmetic mean is heavily distorted by extreme values, whereas the median reflects the true 50th-percentile midpoint."
        },
        {
            question: "Can a dataset have more than one mode or no mode at all?",
            answer: "Yes. If every number in a dataset occurs with equal frequency (for example, once each), there is no unique mode. If two or more distinct values share the highest frequency, the dataset is multimodal (e.g., bimodal)."
        },
        {
            question: "What does standard deviation tell me in real life?",
            answer: "Standard deviation measures data dispersion around the central mean. In a normal distribution, approximately 68% of all data points fall within 1 standard deviation of the mean, and 95% fall within 2 standard deviations. A small standard deviation indicates tight clustering, while a large standard deviation indicates wide spread."
        },
        {
            question: "How do I format input numbers in the online statistics calculator?",
            answer: "Enter raw numbers separated by commas, spaces, or newlines (e.g., '12, 15, 18, 22, 25'). The calculation engine automatically parses numerical inputs, strips whitespace, sorts the array, and computes all summary metrics simultaneously."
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
                            Statistics Calculator Guide: Mean, Median, Mode, Variance &amp; Standard Deviation
                        </h1>
                        <p className="text-lg text-slate-300">
                            Unlock descriptive data analysis. Master central tendency, sample dispersion, Bessel's correction, and variance interpretation with clear mathematical proofs.
                        </p>
                    </header>

                    <p>
                        From scientific experiments and medical clinical trials to financial portfolio risk and quality control engineering, descriptive statistics provide the foundation for understanding raw data. Rather than analyzing hundreds of disconnected numbers, statisticians distill datasets into two primary characteristics: <em>central tendency</em> (where the data centers) and <em>dispersion</em> (how widely the data spreads).
                    </p>

                    <h2 className="text-3xl font-bold text-white mt-12 mb-4">Measures of Central Tendency</h2>

                    <h3 className="text-2xl font-bold text-white mt-6 mb-3">1. Arithmetic Mean (&mu; or x&#772;)</h3>
                    <p>
                        The arithmetic mean is the sum of all observed values divided by the total number of observations ($n$):
                    </p>
                    <div className="bg-slate-800/80 p-5 rounded-xl border border-slate-700 my-4 text-center font-mono text-emerald-400 text-lg">
                        x&#772; = (&sum; x<sub>i</sub>) / n
                    </div>

                    <h3 className="text-2xl font-bold text-white mt-6 mb-3">2. Median</h3>
                    <p>
                        The median represents the physical middle value of a sorted dataset:
                    </p>
                    <ul>
                        <li><strong>Odd sample size:</strong> The single value located at position $(n + 1) / 2$.</li>
                        <li><strong>Even sample size:</strong> The average of the two middle values at positions $n / 2$ and $(n / 2) + 1$.</li>
                    </ul>

                    <h3 className="text-2xl font-bold text-white mt-6 mb-3">3. Mode</h3>
                    <p>
                        The value that appears with the highest frequency in the dataset. A dataset may be unimodal (one mode), bimodal (two modes), multimodal, or have no mode if all values appear with equal frequency.
                    </p>

                    <h2 className="text-3xl font-bold text-white mt-12 mb-4">Measures of Dispersion and Spread</h2>

                    <h3 className="text-2xl font-bold text-white mt-6 mb-3">1. Range</h3>
                    <p>
                        The difference between the maximum and minimum values in the dataset:
                        <br />
                        <code>Range = Maximum Value - Minimum Value</code>
                    </p>

                    <h3 className="text-2xl font-bold text-white mt-6 mb-3">2. Sample Variance (s<sup>2</sup>) and Bessel's Correction</h3>
                    <p>
                        When working with a sample taken from a larger population, calculating variance by dividing by $n$ underestimates true population variance. British mathematician Friedrich Bessel proved that dividing by $(n - 1)$ corrects this bias:
                    </p>
                    <div className="bg-slate-800/80 p-5 rounded-xl border border-slate-700 my-4 text-center font-mono text-emerald-400 text-lg">
                        s<sup>2</sup> = &sum; (x<sub>i</sub> - x&#772;)<sup>2</sup> / (n - 1)
                    </div>

                    <h3 className="text-2xl font-bold text-white mt-6 mb-3">3. Sample Standard Deviation (s)</h3>
                    <p>
                        Because variance is measured in squared units (e.g., dollars squared, grams squared), standard deviation takes the square root of variance to return dispersion to the original measurement units:
                    </p>
                    <div className="bg-slate-800/80 p-5 rounded-xl border border-slate-700 my-4 text-center font-mono text-emerald-400 text-lg">
                        s = &radic;[ s<sup>2</sup> ]
                    </div>

                    <h2 className="text-3xl font-bold text-white mt-12 mb-4">Comprehensive Worked Numerical Example</h2>

                    <div className="bg-slate-800/60 p-6 rounded-xl border border-slate-700 my-6">
                        <h3 className="text-xl font-bold text-white mb-2">Sample Dataset: {3, 4, 5, 6, 7, 8}</h3>
                        <p className="text-slate-300 text-sm mb-3">
                            Sample count ($n$): 6 observations
                        </p>
                        <ul className="text-slate-300 text-sm space-y-2">
                            <li><strong>Sum:</strong> 3 + 4 + 5 + 6 + 7 + 8 = <strong>33</strong></li>
                            <li><strong>Mean:</strong> 33 / 6 = <strong>5.5000</strong></li>
                            <li><strong>Median:</strong> Even $n = 6$, middle observations are 5 and 6 &rarr; (5 + 6) / 2 = <strong>5.5000</strong></li>
                            <li><strong>Mode:</strong> None (all elements appear once)</li>
                            <li><strong>Range:</strong> 8 - 3 = <strong>5</strong></li>
                            <li>
                                <strong>Sum of Squared Deviations:</strong>
                                <br />
                                (3 - 5.5)<sup>2</sup> = 6.25
                                <br />
                                (4 - 5.5)<sup>2</sup> = 2.25
                                <br />
                                (5 - 5.5)<sup>2</sup> = 0.25
                                <br />
                                (6 - 5.5)<sup>2</sup> = 0.25
                                <br />
                                (7 - 5.5)<sup>2</sup> = 2.25
                                <br />
                                (8 - 5.5)<sup>2</sup> = 6.25
                                <br />
                                <strong>Total Sum of Squares = 17.50</strong>
                            </li>
                            <li><strong>Sample Variance (s<sup>2</sup>):</strong> 17.50 / (6 - 1) = <strong>3.5000</strong></li>
                            <li><strong>Sample Standard Deviation (s):</strong> &radic;3.5 = <strong>1.8708</strong></li>
                            <li><strong>Population Variance (&sigma;<sup>2</sup>):</strong> 17.50 / 6 = <strong>2.9167</strong></li>
                            <li><strong>Population Standard Deviation (&sigma;):</strong> &radic;2.9167 = <strong>1.7078</strong></li>
                        </ul>
                    </div>

                    <h2 className="text-3xl font-bold text-white mt-12 mb-4">Outlier Sensitivity: Mean vs. Median</h2>
                    <p>
                        Consider what happens if an error or extreme event introduces the number <code>100</code> into the dataset above:
                    </p>
                    <ul>
                        <li>The <strong>Mean</strong> surges from 5.5 to 19.0 (distorted by the single large value).</li>
                        <li>The <strong>Median</strong> shifts moderately from 5.5 to 6.0 (robust against outliers).</li>
                    </ul>
                    <p>
                        This critical property is why economists report median home prices and median household income rather than mean values, which are skewed by ultra-wealthy outliers.
                    </p>

                    <div className="text-center mt-12 p-6 bg-slate-800/50 rounded-lg border border-slate-700">
                        <h3 className="text-2xl font-bold text-white mb-2">Analyze Your Data Instantly</h3>
                        <p className="mb-4 text-slate-300">
                            Paste any series of numbers into our free statistics calculator to compute mean, median, mode, range, variance, and standard deviation with step-by-step clarity.
                        </p>
                        <Link 
                            to="/math/statistics-calculator" 
                            className="inline-block bg-primary text-slate-900 font-bold py-3 px-6 rounded-lg hover:bg-primary/90 transition-colors"
                        >
                            Open Statistics Calculator
                        </Link>
                    </div>

                    <div className="mt-12">
                        <h3 className="text-2xl font-bold text-white mb-4">Related Math &amp; Science Calculators</h3>
                        <ul className="list-none p-0 space-y-2">
                            <li><Link to="/math/percentage-calculator" className="text-primary hover:underline">Percentage Calculator</Link>: Calculate percentage changes, margins, and ratios.</li>
                            <li><Link to="/math/fraction-calculator" className="text-primary hover:underline">Fraction Calculator</Link>: Add, subtract, multiply, and reduce rational numbers.</li>
                            <li><Link to="/math/scientific-calculator" className="text-primary hover:underline">Scientific Calculator</Link>: Perform trigonometric, logarithmic, and exponential operations.</li>
                        </ul>
                    </div>

                    <RelatedBlogs category="math" />
                </motion.article>
                <Faq items={faqItems} className="mt-12" />
            </div>
        </>
    );
};

export default StatisticsBlog;
