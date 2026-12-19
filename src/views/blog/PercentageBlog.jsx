'use client';

import React from 'react';
import { Clock, User, Calendar, ArrowLeft, Percent, Calculator, HelpCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import RelatedBlogs from '@/components/blog/RelatedBlogs';
import RelatedTools from '@/components/calculators/tdee/RelatedTools';

const PercentageBlog = () => {
    const pageTitle = "Percentage Calculator Guide: Percentage Change, Discounts & Reverse Math";
    const pageDescription = "Master percentage formulas in USD ($) and GBP (£): how to calculate X% of Y, percentage increase/decrease, and reverse percentages for retail discounts and VAT.";
    const canonicalUrl = "/blog/percentage-calculator-guide";

    const faqItems = [
        {
            question: "How do I calculate percentage change between two numbers?",
            answer: "Subtract the old value from the new value, divide by the old value, and multiply by 100. For example, if a £40 item rises to £50, the percentage increase is ((50 - 40) / 40) x 100 = 25%."
        },
        {
            question: "Why doesn't a 20% increase followed by a 20% decrease return to the original price?",
            answer: "Because the 20% decrease is applied to a larger base. Increasing $100 by 20% gives $120; decreasing $120 by 20% subtracts $24, leaving $96."
        },
        {
            question: "How do I reverse-calculate an original price before a percentage discount?",
            answer: "Divide the sale price by (1 - Discount Rate). If a jacket costs $80 after a 20% discount, divide $80 by 0.80 to find the original $100 price."
        },
        {
            question: "What is the difference between percentage points and percent?",
            answer: "If an interest rate rises from 4% to 6%, that is an increase of 2 percentage points, but a 50% relative increase (2 / 4 = 50%)."
        },
        {
            question: "How do I quickly calculate 15% or 20% tips in my head?",
            answer: "Find 10% by moving the decimal point one place left. For 20%, double that 10% figure. For 15%, add half of the 10% figure to the 10% figure."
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
            "name": "CalcZoon Editorial Team"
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
                            Percentage Calculator Guide: Percentage Change, Discounts &amp; Reverse Math
                        </h1>

                        <div className="flex flex-wrap items-center gap-6 text-slate-400 text-sm mb-8">
                            <div className="flex items-center">
                                <User className="h-4 w-4 mr-2 text-primary" />
                                <span>CalcZoon Editorial Team</span>
                            </div>
                            <div className="flex items-center">
                                <Calendar className="h-4 w-4 mr-2 text-primary" />
                                <span>Updated Late 2026</span>
                            </div>
                            <div className="flex items-center">
                                <Clock className="h-4 w-4 mr-2 text-primary" />
                                <span>7 min read</span>
                            </div>
                        </div>

                        <div className="relative rounded-2xl overflow-hidden mb-10 shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=1200&q=80"
                                alt="Financial percentages, retail discounts, and growth rate calculations"
                                width={1200}
                                height={630}
                                className="w-full h-64 md:h-96 object-cover"
                            />
                        </div>

                        <div className="p-6 bg-slate-900/80 border-l-4 border-primary rounded-r-xl mb-8">
                            <p className="text-slate-200 text-base leading-relaxed m-0">
                                <strong className="text-white">Direct Answer:</strong> A percentage expresses a ratio out of 100. To find X% of Y, multiply Y by (X &divide; 100). To find percentage change, compute ((New - Old) &divide; Old) &times; 100. For reverse percentages—such as finding a pre-tax or pre-discount price—divide the final amount by (1 &plusmn; Rate).
                            </p>
                        </div>
                    </header>

                    <div className="prose prose-lg prose-invert max-w-none space-y-8 text-slate-300">
                        <p>
                            Percentages are the universal language of personal finance, retail shopping, and business analytics—whether you are checking a 25% Black Friday discount in New York, calculating 20% UK VAT in London, or tracking a 7% annual portfolio return.
                        </p>

                        <div className="overflow-x-auto my-8">
                            <table className="w-full text-left border-collapse border border-slate-800 rounded-xl overflow-hidden">
                                <thead>
                                    <tr className="bg-slate-900 text-white">
                                        <th className="p-4 border-b border-slate-800">Calculation Type</th>
                                        <th className="p-4 border-b border-slate-800">Formula</th>
                                        <th className="p-4 border-b border-slate-800">Example ($ / &pound;)</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-800 text-sm">
                                    <tr className="bg-slate-950/50">
                                        <td className="p-4 font-medium text-white">X% of Y</td>
                                        <td className="p-4">(X &divide; 100) &times; Y</td>
                                        <td className="p-4">15% of $200 = $30</td>
                                    </tr>
                                    <tr className="bg-slate-900/30">
                                        <td className="p-4 font-medium text-white">Percentage Change</td>
                                        <td className="p-4">((New - Old) &divide; Old) &times; 100</td>
                                        <td className="p-4">&pound;80 to &pound;100 = +25%</td>
                                    </tr>
                                    <tr className="bg-slate-950/50">
                                        <td className="p-4 font-medium text-white">Reverse Percentage (Tax/VAT)</td>
                                        <td className="p-4">Gross &divide; (1 + Rate)</td>
                                        <td className="p-4">&pound;120 gross &divide; 1.20 = &pound;100 net</td>
                                    </tr>
                                    <tr className="bg-slate-900/30">
                                        <td className="p-4 font-medium text-white">Reverse Discount</td>
                                        <td className="p-4">Sale Price &divide; (1 - Discount)</td>
                                        <td className="p-4">$75 sale &divide; 0.75 = $100 original</td>
                                    </tr>
                                    <tr className="bg-slate-950/50">
                                        <td className="p-4 font-medium text-white">Successive Discounts</td>
                                        <td className="p-4">Price &times; (1 - d1) &times; (1 - d2)</td>
                                        <td className="p-4">$100 &times; 0.80 &times; 0.90 = $72 (28% off)</td>
                                    </tr>
                                    <tr className="bg-slate-900/30">
                                        <td className="p-4 font-medium text-white">Percentage Difference</td>
                                        <td className="p-4">|A - B| &divide; ((A + B) &divide; 2) &times; 100</td>
                                        <td className="p-4">$40 vs $60 = 40% difference</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <h2 className="text-2xl font-bold text-white mt-12 mb-4">Understanding Percentage Change vs. Percentage Difference</h2>
                        <p>
                            Many people use "percentage change" and "percentage difference" interchangeably, but they answer different questions. <strong>Percentage change</strong> is directional: it measures how much a value grew or shrank from an older baseline to a newer figure, using the old value as the denominator. For instance, if your monthly rent in Manchester rises from £1,200 to £1,320, the percentage increase is (£120 &divide; £1,200) &times; 100 = 10%.
                        </p>
                        <p>
                            <strong>Percentage difference</strong>, by contrast, is non-directional and compares two independent values on equal footing by dividing their absolute difference by their average. If one US supplier quotes $450 for a component and another quotes $550, the average is $500, so the percentage difference is ($100 &divide; $500) &times; 100 = 20%.
                        </p>

                        <h2 className="text-2xl font-bold text-white mt-12 mb-4">Two Detailed Worked Numerical Examples</h2>
                        <h3 className="text-xl font-bold text-white mt-8 mb-3">Worked Example 1: US Retail Stacking Discounts &amp; Sales Tax ($)</h3>
                        <p>
                            Suppose a winter coat in Boston has a sticker price of $240.00. The store advertises "30% off," and you have a loyalty coupon for an "extra 15% off the sale price." Local sales tax is 6.25%.
                        </p>
                        <ul>
                            <li><strong>Step 1 (First 30% Discount):</strong> $240.00 &times; (1 - 0.30) = $240.00 &times; 0.70 = <strong>$168.00</strong>.</li>
                            <li><strong>Step 2 (Extra 15% Coupon):</strong> $168.00 &times; (1 - 0.15) = $168.00 &times; 0.85 = <strong>$142.80</strong>. Notice that the combined discount is 40.5% ($97.20 off), not 45%.</li>
                            <li><strong>Step 3 (Add 6.25% Sales Tax):</strong> $142.80 &times; 1.0625 = <strong>$151.73</strong> total at checkout.</li>
                        </ul>

                        <h3 className="text-xl font-bold text-white mt-8 mb-3">Worked Example 2: UK Reverse VAT Extraction (&pound;)</h3>
                        <p>
                            A freelance designer in Birmingham issues an invoice for £1,800.00 inclusive of 20% UK VAT. To record the net revenue in their accounting software, they must strip out the VAT—never by subtracting 20% of £1,800 (which would wrongly give £1,440).
                        </p>
                        <ul>
                            <li><strong>Step 1 (Divide by 1.20):</strong> £1,800.00 &divide; 1.20 = <strong>£1,500.00</strong> net revenue.</li>
                            <li><strong>Step 2 (Verify VAT Amount):</strong> £1,800.00 - £1,500.00 = <strong>£300.00</strong> VAT (which is exactly 20% of £1,500).</li>
                        </ul>

                        <h2 className="text-2xl font-bold text-white mt-12 mb-4">Mental Math Shortcuts for Everyday Percentages</h2>
                        <p>
                            You do not always need a calculator to check a restaurant tip or a sale tag. Start by finding <strong>10%</strong> (move the decimal point one place left) and <strong>1%</strong> (move it two places left). From there, 5% is half of 10%, 15% is 10% plus 5%, and 20% is double 10%. For example, on a $84.00 dinner bill, 10% is $8.40, so a 20% tip is $16.80 and a 15% tip is $8.40 + $4.20 = $12.60.
                        </p>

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
                            <h3 className="text-lg font-bold text-white mb-2">Compute Any Percentage Instantly</h3>
                            <p className="text-slate-300 text-sm mb-4">
                                Use our Percentage Calculator for quick percent-of, percentage change, and reverse percentage problems.
                            </p>
                            <Link
                                to="/math/percentage-calculator"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-slate-950 font-bold hover:bg-primary/90 transition-colors"
                            >
                                <Calculator className="h-4 w-4" /> Open Percentage Calculator <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>

                    <div className="mt-16 pt-8 border-t border-slate-800">
                        <RelatedBlogs currentSlug="percentage-calculator-guide" />
                        <RelatedTools category="math" />
                    </div>
                </article>
            </div>
        </>
    );
};

export default PercentageBlog;
