'use client';

import React from 'react';
import { Clock, User, Calendar, ArrowLeft, Receipt, Calculator, HelpCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import RelatedBlogs from '@/components/blog/RelatedBlogs';
import RelatedTools from '@/components/calculators/tdee/RelatedTools';

const FreelancerTaxGuide = () => {
    const pageTitle = "Freelancer Tax Guide: US Self-Employment Tax vs. UK Self Assessment";
    const pageDescription = "Learn how to calculate freelance take-home pay, US 15.3% self-employment tax, UK Class 4 National Insurance, deductible business expenses, and quarterly tax reserves in USD ($) and GBP (£).";
    const canonicalUrl = "/blog/freelancer-tax-guide";

    const faqItems = [
        {
            question: "How much should a freelancer set aside for taxes?",
            answer: "Most US freelancers should set aside 25% to 30% of net profit to cover the 15.3% self-employment tax plus federal and state income taxes. UK sole traders typically set aside 20% to 30% of net profit above the £12,570 Personal Allowance to cover Income Tax and Class 4 National Insurance."
        },
        {
            question: "What is the US Self-Employment (SE) tax rate?",
            answer: "The US self-employment tax rate is 15.3% (12.4% for Social Security up to the annual wage cap, plus 2.9% for Medicare) applied to 92.35% of your net self-employment earnings."
        },
        {
            question: "When are US quarterly estimated taxes due?",
            answer: "IRS Form 1040-ES quarterly estimated payments are due on April 15, June 15, September 15, and January 15 of the following year."
        },
        {
            question: "When is the UK Self Assessment tax deadline?",
            answer: "UK sole traders must file their online Self Assessment return and pay any balancing tax owed by January 31 following the end of the tax year (April 5), with a second Payment on Account due on July 31."
        },
        {
            question: "What business expenses can freelancers deduct?",
            answer: "Ordinary and necessary business expenses—including software subscriptions, laptops, professional indemnity insurance, accounting fees, marketing, and a proportionate share of home office utilities—reduce your taxable net profit."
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
                            Freelancer Tax Guide: US Self-Employment Tax vs. UK Self Assessment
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
                                src="https://images.unsplash.com/photo-1554224155-1696413565d3?auto=format&fit=crop&w=1200&q=80"
                                alt="Freelancer reviewing invoices, tax deductions, and quarterly tax estimates"
                                width={1200}
                                height={630}
                                className="w-full h-64 md:h-96 object-cover"
                            />
                        </div>

                        <div className="p-6 bg-slate-900/80 border-l-4 border-primary rounded-r-xl mb-8">
                            <p className="text-slate-200 text-base leading-relaxed m-0">
                                <strong className="text-white">Direct Answer:</strong> Freelancers pay tax on net profit (Gross Revenue minus Deductible Expenses), not total invoices. In the US, budget 25% to 30% of net profit for the 15.3% self-employment tax plus income tax. In the UK, budget 20% to 30% above the &pound;12,570 Personal Allowance for Income Tax and Class 4 National Insurance.
                            </p>
                        </div>
                    </header>

                    <div className="prose prose-lg prose-invert max-w-none space-y-8 text-slate-300">
                        <p>
                            When you transition from a salaried W-2 or PAYE role to independent contracting, your gross day rate or project fee can look deceptively generous. Without an employer withholding taxes or paying the employer half of Social Security or National Insurance, you are responsible for calculating and remitting your own tax obligations.
                        </p>

                        <div className="overflow-x-auto my-8">
                            <table className="w-full text-left border-collapse border border-slate-800 rounded-xl overflow-hidden">
                                <thead>
                                    <tr className="bg-slate-900 text-white">
                                        <th className="p-4 border-b border-slate-800">Feature</th>
                                        <th className="p-4 border-b border-slate-800">United States (1099 / Sole Prop)</th>
                                        <th className="p-4 border-b border-slate-800">United Kingdom (Sole Trader)</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-800 text-sm">
                                    <tr className="bg-slate-950/50">
                                        <td className="p-4 font-medium text-white">Tax Base</td>
                                        <td className="p-4">Net Profit (Schedule C)</td>
                                        <td className="p-4">Net Profit (Self Assessment)</td>
                                    </tr>
                                    <tr className="bg-slate-900/30">
                                        <td className="p-4 font-medium text-white">Social / NI Tax</td>
                                        <td className="p-4">15.3% SE Tax (on 92.35% of net)</td>
                                        <td className="p-4">Class 4 NI (6% between &pound;12,570–&pound;50,270; 2% above)</td>
                                    </tr>
                                    <tr className="bg-slate-950/50">
                                        <td className="p-4 font-medium text-white">Payment Schedule</td>
                                        <td className="p-4">Quarterly (Apr, Jun, Sep, Jan)</td>
                                        <td className="p-4">Biannual (Jan 31 &amp; Jul 31)</td>
                                    </tr>
                                    <tr className="bg-slate-900/30">
                                        <td className="p-4 font-medium text-white">Tax-Free Allowance</td>
                                        <td className="p-4">$14,600+ Standard Deduction</td>
                                        <td className="p-4">&pound;12,570 Personal Allowance</td>
                                    </tr>
                                    <tr className="bg-slate-950/50">
                                        <td className="p-4 font-medium text-white">Special Deduction</td>
                                        <td className="p-4">20% QBI Deduction + 50% SE Tax</td>
                                        <td className="p-4">&pound;1,000 Trading Allowance</td>
                                    </tr>
                                    <tr className="bg-slate-900/30">
                                        <td className="p-4 font-medium text-white">VAT / Sales Tax</td>
                                        <td className="p-4">State-level (most services exempt)</td>
                                        <td className="p-4">20% VAT mandatory above &pound;90,000</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <h2 className="text-2xl font-bold text-white mt-10 mb-4">1. The Freelancer Net Profit &amp; Tax Formula</h2>
                        <p>
                            Whether you file Schedule C in the US or Self Assessment in the UK, your tax bill is never calculated on your gross invoices. Instead, you start with Net Profit:
                        </p>
                        <div className="p-5 bg-slate-900/80 rounded-xl border border-slate-800 my-6 font-mono text-sm text-slate-200">
                            <p className="m-0">Net Profit = Gross Invoices - Allowable Business Expenses</p>
                            <p className="mt-2 m-0">US SE Tax = (Net Profit &times; 0.9235) &times; 0.153</p>
                            <p className="mt-2 m-0">UK Tax = Income Tax (20%/40%/45% above &pound;12,570) + Class 4 NI (6% / 2%)</p>
                        </div>
                        <p>
                            Allowable expenses include software subscriptions, laptop hardware, professional indemnity insurance, coworking passes, and a proportional share of home-office utilities. Every $1,000 or £1,000 in legitimate business expenses reduces your taxable profit dollar-for-dollar or pound-for-pound.
                        </p>

                        <h2 className="text-2xl font-bold text-white mt-10 mb-4">2. Two Detailed Worked Numerical Examples</h2>
                        <div className="p-6 bg-slate-900/60 rounded-xl border border-slate-800 my-6">
                            <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                                <Calculator className="h-5 w-5 text-primary" /> Example 1 (US): $95,000 Gross Revenue, $15,000 Expenses
                            </h3>
                            <ul className="text-sm space-y-1 text-slate-300 list-disc list-inside">
                                <li><strong>Net Profit:</strong> $95,000 - $15,000 = <strong className="text-white">$80,000</strong>.</li>
                                <li><strong>Self-Employment Tax:</strong> ($80,000 &times; 0.9235) &times; 0.153 = <strong className="text-white">$11,304</strong> (you deduct half, $5,652, from AGI).</li>
                                <li><strong>Federal Income Tax (after $14,600 Standard Deduction &amp; 20% QBI):</strong> Roughly <strong className="text-white">$5,200</strong>.</li>
                                <li><strong>Total Federal Tax &amp; Quarterly Set-Aside:</strong> ~$16,504/year (<strong className="text-emerald-400">~20.6% of net profit</strong>), or <strong className="text-white">$4,126 per quarter</strong>.</li>
                            </ul>
                        </div>

                        <div className="p-6 bg-slate-900/60 rounded-xl border border-slate-800 my-6">
                            <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                                <Calculator className="h-5 w-5 text-primary" /> Example 2 (UK): &pound;65,000 Gross Revenue, &pound;5,000 Expenses
                            </h3>
                            <ul className="text-sm space-y-1 text-slate-300 list-disc list-inside">
                                <li><strong>Net Profit:</strong> &pound;65,000 - &pound;5,000 = <strong className="text-white">&pound;60,000</strong>.</li>
                                <li><strong>Income Tax:</strong> 0% on first &pound;12,570 + 20% on &pound;37,700 (&pound;7,540) + 40% on &pound;9,730 (&pound;3,892) = <strong className="text-white">&pound;11,432</strong>.</li>
                                <li><strong>Class 4 National Insurance:</strong> 6% on &pound;37,700 (&pound;2,262) + 2% on &pound;9,730 (&pound;194.60) = <strong className="text-white">&pound;2,456.60</strong>.</li>
                                <li><strong>Total UK Tax Bill:</strong> &pound;13,888.60 (<strong className="text-emerald-400">23.1% effective rate</strong>), leaving <strong className="text-white">&pound;46,111.40 take-home</strong>.</li>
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
                            <h3 className="text-lg font-bold text-white mb-2">Estimate Your Freelance Take-Home Pay</h3>
                            <p className="text-slate-300 text-sm mb-4">
                                Use our Freelancer Tax &amp; Rate Calculator to model your net profit, tax set-aside, and effective hourly rate.
                            </p>
                            <Link
                                to="/finance/salary-calculator"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-slate-950 font-bold hover:bg-primary/90 transition-colors"
                            >
                                <Calculator className="h-4 w-4" /> Open Salary &amp; Tax Calculator <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>

                    <div className="mt-16 pt-8 border-t border-slate-800">
                        
          <section aria-label="Official Reference Sources" className="mt-8 pt-6 border-t border-slate-800 text-xs text-slate-400">
            <p><strong className="text-slate-200">Official Reference Sources:</strong> <a href="https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">IRS: Self-Employment Tax</a> &bull; <a href="https://www.gov.uk/self-assessment-tax-returns" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">GOV.UK: Self Assessment Tax Returns</a></p>
          </section>

          <RelatedBlogs currentSlug="freelancer-tax-guide" />
                        <RelatedTools category="finance" />
                    </div>
                </article>
            </div>
        </>
    );
};

export default FreelancerTaxGuide;
