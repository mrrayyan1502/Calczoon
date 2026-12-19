'use client';

import React from 'react';
import { Clock, User, Calendar, ArrowLeft, Divide, Calculator, HelpCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import RelatedBlogs from '@/components/blog/RelatedBlogs';
import RelatedTools from '@/components/calculators/tdee/RelatedTools';

const FractionBlog = () => {
    const pageTitle = "Fraction Calculator Guide: Adding, Subtracting, Multiplying & Simplifying";
    const pageDescription = "Master fraction arithmetic with step-by-step rules for common denominators, cross-multiplication, Keep-Change-Flip division, and simplifying to lowest terms.";
    const canonicalUrl = "/blog/fraction-calculator-guide";

    const faqItems = [
        {
            question: "How do you add fractions with different denominators?",
            answer: "Find the Least Common Denominator (LCD), convert each fraction into an equivalent fraction with that denominator, add the numerators together while keeping the denominator unchanged, and simplify if possible."
        },
        {
            question: "What is the Keep-Change-Flip rule for dividing fractions?",
            answer: "To divide one fraction by another, Keep the first fraction as it is, Change the division sign to multiplication, and Flip the second fraction to its reciprocal (swap numerator and denominator), then multiply straight across."
        },
        {
            question: "How do I simplify a fraction to its lowest terms?",
            answer: "Find the Greatest Common Divisor (GCD) of both the numerator and the denominator, then divide both numbers by that GCD. For example, 12/18 divided by 6/6 simplifies to 2/3."
        },
        {
            question: "How do you convert a mixed number to an improper fraction?",
            answer: "Multiply the whole number by the denominator, add the numerator, and place the result over the original denominator. For example, 2 3/4 becomes ((2 x 4) + 3) / 4 = 11/4."
        },
        {
            question: "Why can't a fraction have zero in the denominator?",
            answer: "Division by zero is mathematically undefined because no number multiplied by zero can produce a non-zero numerator."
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
                            Fraction Calculator Guide: Adding, Subtracting, Multiplying &amp; Simplifying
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
                                src="https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1200&q=80"
                                alt="Mathematical equations and fraction arithmetic"
                                width={1200}
                                height={630}
                                className="w-full h-64 md:h-96 object-cover"
                            />
                        </div>

                        <div className="p-6 bg-slate-900/80 border-l-4 border-primary rounded-r-xl mb-8">
                            <p className="text-slate-200 text-base leading-relaxed m-0">
                                <strong className="text-white">Direct Answer:</strong> To add or subtract fractions, convert them to a common denominator first. To multiply fractions, multiply numerators straight across and denominators straight across. To divide fractions, use Keep-Change-Flip: multiply the first fraction by the reciprocal of the second, then simplify using the Greatest Common Divisor.
                            </p>
                        </div>
                    </header>

                    <div className="prose prose-lg prose-invert max-w-none space-y-8 text-slate-300">
                        <p>
                            Fractions appear everywhere outside the classroom—from scaling US recipe measurements (3/4 cup) and UK carpentry dimensions (5/16 inch) to splitting estate shares and analyzing financial ratios.
                        </p>

                        <div className="overflow-x-auto my-8">
                            <table className="w-full text-left border-collapse border border-slate-800 rounded-xl overflow-hidden">
                                <thead>
                                    <tr className="bg-slate-900 text-white">
                                        <th className="p-4 border-b border-slate-800">Operation</th>
                                        <th className="p-4 border-b border-slate-800">Rule</th>
                                        <th className="p-4 border-b border-slate-800">Worked Example</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-800 text-sm">
                                    <tr className="bg-slate-950/50">
                                        <td className="p-4 font-medium text-white">Addition</td>
                                        <td className="p-4">Find LCD, add numerators</td>
                                        <td className="p-4">1/3 + 1/4 = 4/12 + 3/12 = 7/12</td>
                                    </tr>
                                    <tr className="bg-slate-900/30">
                                        <td className="p-4 font-medium text-white">Subtraction</td>
                                        <td className="p-4">Find LCD, subtract numerators</td>
                                        <td className="p-4">3/4 - 1/6 = 9/12 - 2/12 = 7/12</td>
                                    </tr>
                                    <tr className="bg-slate-950/50">
                                        <td className="p-4 font-medium text-white">Multiplication</td>
                                        <td className="p-4">Multiply top &times; top, bottom &times; bottom</td>
                                        <td className="p-4">2/3 &times; 3/5 = 6/15 = 2/5</td>
                                    </tr>
                                    <tr className="bg-slate-900/30">
                                        <td className="p-4 font-medium text-white">Division</td>
                                        <td className="p-4">Keep-Change-Flip</td>
                                        <td className="p-4">2/3 &divide; 4/5 = 2/3 &times; 5/4 = 10/12 = 5/6</td>
                                    </tr>
                                    <tr className="bg-slate-950/50">
                                        <td className="p-4 font-medium text-white">Mixed to Improper</td>
                                        <td className="p-4">(Whole &times; Denom + Num) / Denom</td>
                                        <td className="p-4">2 3/4 = (2 &times; 4 + 3)/4 = 11/4</td>
                                    </tr>
                                    <tr className="bg-slate-900/30">
                                        <td className="p-4 font-medium text-white">Simplification (GCD)</td>
                                        <td className="p-4">Divide top &amp; bottom by GCD</td>
                                        <td className="p-4">24/36 &divide; 12/12 = 2/3</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <h2 className="text-2xl font-bold text-white mt-10 mb-4">1. Core Fraction Formulas &amp; Cross-Multiplication</h2>
                        <p>
                            When two fractions have different denominators, you cannot add or subtract their numerators directly because the "pieces" are different sizes. Using the cross-multiplication (butterfly) formula guarantees a valid common denominator for any two fractions a/b and c/d:
                        </p>
                        <div className="p-5 bg-slate-900/80 rounded-xl border border-slate-800 my-6 font-mono text-sm text-slate-200">
                            <p className="m-0">Addition: (a/b) + (c/d) = (a &times; d + b &times; c) / (b &times; d)</p>
                            <p className="mt-2 m-0">Subtraction: (a/b) - (c/d) = (a &times; d - b &times; c) / (b &times; d)</p>
                            <p className="mt-2 m-0">Multiplication: (a/b) &times; (c/d) = (a &times; c) / (b &times; d)</p>
                            <p className="mt-2 m-0">Division: (a/b) &divide; (c/d) = (a &times; d) / (b &times; c)</p>
                        </div>
                        <p>
                            After computing the result, always simplify by dividing both the numerator and denominator by their Greatest Common Divisor (GCD). In real-world US and UK contexts—such as splitting a $1,200/month rent or £900/month flatshare, or scaling imperial/metric recipes—simplifying fractions prevents costly rounding errors.
                        </p>

                        <h2 className="text-2xl font-bold text-white mt-10 mb-4">2. Two Detailed Worked Numerical Examples</h2>
                        <div className="p-6 bg-slate-900/60 rounded-xl border border-slate-800 my-6">
                            <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                                <Calculator className="h-5 w-5 text-primary" /> Example 1 (US): Scaling a Recipe (2 1/3 cups &times; 3/4)
                            </h3>
                            <ul className="text-sm space-y-1 text-slate-300 list-disc list-inside">
                                <li><strong>Step 1 (Convert to Improper Fraction):</strong> 2 1/3 = (2 &times; 3 + 1) / 3 = <strong className="text-white">7/3</strong>.</li>
                                <li><strong>Step 2 (Multiply Straight Across):</strong> (7/3) &times; (3/4) = (7 &times; 3) / (3 &times; 4) = <strong className="text-white">21/12</strong>.</li>
                                <li><strong>Step 3 (Simplify via GCD = 3):</strong> 21 &divide; 3 = 7, and 12 &divide; 3 = 4, giving <strong className="text-emerald-400">7/4 cups (1 3/4 cups)</strong>.</li>
                            </ul>
                        </div>

                        <div className="p-6 bg-slate-900/60 rounded-xl border border-slate-800 my-6">
                            <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                                <Calculator className="h-5 w-5 text-primary" /> Example 2 (UK): Splitting a £2,400 Freelance Project (5/8 + 1/6)
                            </h3>
                            <ul className="text-sm space-y-1 text-slate-300 list-disc list-inside">
                                <li><strong>Step 1 (Find Least Common Denominator):</strong> The LCD of 8 and 6 is <strong className="text-white">24</strong>.</li>
                                <li><strong>Step 2 (Convert &amp; Add):</strong> 5/8 = 15/24, and 1/6 = 4/24. Adding them gives 15/24 + 4/24 = <strong className="text-white">19/24</strong>.</li>
                                <li><strong>Step 3 (Remaining Share):</strong> 1 - 19/24 = <strong className="text-emerald-400">5/24</strong>, which equals £2,400 &times; (5/24) = <strong className="text-white">£500</strong>.</li>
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
                            <h3 className="text-lg font-bold text-white mb-2">Solve Any Fraction Step-by-Step</h3>
                            <p className="text-slate-300 text-sm mb-4">
                                Use our Fraction Calculator to add, subtract, multiply, divide, and simplify fractions and mixed numbers instantly.
                            </p>
                            <Link
                                to="/math/fraction-calculator"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-slate-950 font-bold hover:bg-primary/90 transition-colors"
                            >
                                <Calculator className="h-4 w-4" /> Open Fraction Calculator <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>

                    <div className="mt-16 pt-8 border-t border-slate-800">
                        <RelatedBlogs currentSlug="fraction-calculator-guide" />
                        <RelatedTools category="math" />
                    </div>
                </article>
            </div>
        </>
    );
};

export default FractionBlog;
