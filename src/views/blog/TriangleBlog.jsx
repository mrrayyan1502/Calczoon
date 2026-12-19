'use client';

import React from 'react';
import { Clock, User, Calendar, ArrowLeft, Triangle, Calculator, HelpCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import RelatedBlogs from '@/components/blog/RelatedBlogs';
import RelatedTools from '@/components/calculators/tdee/RelatedTools';

const TriangleBlog = () => {
    const pageTitle = "Triangle Area Guide: Base-Height, Heron's Formula & Trigonometry";
    const pageDescription = "Learn how to calculate triangle area using base and height, Heron's formula for three known sides (SSS), and trigonometry (SAS), with worked geometry examples.";
    const canonicalUrl = "/blog/triangle-area-guide";

    const faqItems = [
        {
            question: "What is the standard formula for the area of a triangle?",
            answer: "Area = 1/2 x base x height. The height must be the perpendicular distance from the base to the opposite vertex."
        },
        {
            question: "How do I find the area of a triangle when I only know the three sides?",
            answer: "Use Heron's formula: first calculate the semi-perimeter s = (a + b + c) / 2, then compute Area = sqrt(s(s - a)(s - b)(s - c))."
        },
        {
            question: "What is the Triangle Inequality Theorem?",
            answer: "The sum of the lengths of any two sides of a triangle must be strictly greater than the length of the third side. If not, the three lengths cannot form a closed triangle."
        },
        {
            question: "How do I calculate the area of an equilateral triangle?",
            answer: "For an equilateral triangle with side length a, Area = (sqrt(3) / 4) x a^2, or approximately 0.43301 x a^2."
        },
        {
            question: "How do I find triangle area using two sides and an included angle?",
            answer: "Use the trigonometric SAS formula: Area = 1/2 x a x b x sin(C), where C is the angle between sides a and b."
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
                            Triangle Area Guide: Base-Height, Heron&apos;s Formula &amp; Trigonometry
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
                                src="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1200&q=80"
                                alt="Geometric triangle diagrams and mathematical formulas"
                                width={1200}
                                height={630}
                                className="w-full h-64 md:h-96 object-cover"
                            />
                        </div>

                        <div className="p-6 bg-slate-900/80 border-l-4 border-primary rounded-r-xl mb-8">
                            <p className="text-slate-200 text-base leading-relaxed m-0">
                                <strong className="text-white">Direct Answer:</strong> When base and perpendicular height are known, triangle area equals 1/2 &times; base &times; height. When all three sides (a, b, c) are known, use Heron&apos;s formula with semi-perimeter s = (a + b + c) &divide; 2: Area = &radic;(s(s - a)(s - b)(s - c)).
                            </p>
                        </div>
                    </header>

                    <div className="prose prose-lg prose-invert max-w-none space-y-8 text-slate-300">
                        <p>
                            From architectural roof trusses and land surveying in the UK and US to computer graphics and GCSE/SAT geometry, calculating the area of a triangle is one of the most practical skills in mathematics.
                        </p>

                        <div className="overflow-x-auto my-8">
                            <table className="w-full text-left border-collapse border border-slate-800 rounded-xl overflow-hidden">
                                <thead>
                                    <tr className="bg-slate-900 text-white">
                                        <th className="p-4 border-b border-slate-800">Known Measurements</th>
                                        <th className="p-4 border-b border-slate-800">Formula</th>
                                        <th className="p-4 border-b border-slate-800">Best Use Case</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-800 text-sm">
                                    <tr className="bg-slate-950/50">
                                        <td className="p-4 font-medium text-white">Base &amp; Height</td>
                                        <td className="p-4">0.5 &times; b &times; h</td>
                                        <td className="p-4">Right triangles, standard geometry</td>
                                    </tr>
                                    <tr className="bg-slate-900/30">
                                        <td className="p-4 font-medium text-white">Three Sides (SSS)</td>
                                        <td className="p-4">Heron&apos;s Formula</td>
                                        <td className="p-4">Land plots, carpentry</td>
                                    </tr>
                                    <tr className="bg-slate-950/50">
                                        <td className="p-4 font-medium text-white">Two Sides + Angle (SAS)</td>
                                        <td className="p-4">0.5 &times; a &times; b &times; sin(C)</td>
                                        <td className="p-4">Surveying, trigonometry</td>
                                    </tr>
                                </tbody>
                            </table>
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

                        <h2>Real-World Construction &amp; Land Surveying (UK &amp; USA)</h2>
                        <p>
                            Triangle geometry is the backbone of roof framing, garden landscaping, and irregular land-plot surveying in both the United States and the United Kingdom. Whether a contractor in Texas is ordering asphalt shingles in square feet or a builder in Birmingham is estimating turf rolls in square metres, accurate area calculation prevents costly material over-orders and mid-project shortages.
                        </p>
                        <p>
                            When you know the base b and perpendicular height h, use A = (1/2) × b × h. When you only know all three side lengths (a, b, c) of an irregular plot, Heron&apos;s Formula is indispensable: first compute the semi-perimeter s = (a + b + c) / 2, then calculate Area = √[ s × (s - a) × (s - b) × (s - c) ]. For two sides and an included angle C, use A = (1/2) × a × b × sin(C).
                        </p>

                        <div className="overflow-x-auto my-8">
                            <table className="w-full text-left border-collapse border border-slate-800 rounded-xl overflow-hidden text-sm">
                                <thead className="bg-slate-900 text-white">
                                    <tr>
                                        <th className="p-3 border-b border-slate-800">Triangle Method</th>
                                        <th className="p-3 border-b border-slate-800">Known Inputs</th>
                                        <th className="p-3 border-b border-slate-800">Core Formula</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-800 text-slate-300">
                                    <tr>
                                        <td className="p-3 font-medium text-white">Standard Base-Height</td>
                                        <td className="p-3">Base (b) &amp; Height (h)</td>
                                        <td className="p-3">A = 0.5 × b × h</td>
                                    </tr>
                                    <tr>
                                        <td className="p-3 font-medium text-white">Heron&apos;s Formula</td>
                                        <td className="p-3">All 3 Sides (a, b, c)</td>
                                        <td className="p-3">A = √[s(s - a)(s - b)(s - c)]</td>
                                    </tr>
                                    <tr>
                                        <td className="p-3 font-medium text-white">SAS Trigonometric</td>
                                        <td className="p-3">2 Sides &amp; Included Angle (C)</td>
                                        <td className="p-3">A = 0.5 × a × b × sin(C)</td>
                                    </tr>
                                    <tr>
                                        <td className="p-3 font-medium text-white">Equilateral Triangle</td>
                                        <td className="p-3">Single Side Length (a)</td>
                                        <td className="p-3">A = (√3 / 4) × a²</td>
                                    </tr>
                                    <tr>
                                        <td className="p-3 font-medium text-white">Right Triangle Hypotenuse</td>
                                        <td className="p-3">Legs (a, b)</td>
                                        <td className="p-3">c = √(a² + b²)</td>
                                    </tr>
                                    <tr>
                                        <td className="p-3 font-medium text-white">Perimeter</td>
                                        <td className="p-3">All 3 Sides (a, b, c)</td>
                                        <td className="p-3">P = a + b + c</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <h2>Worked Numerical Examples</h2>
                        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6 my-6 space-y-4">
                            <div>
                                <h3 className="text-lg font-bold text-white mb-1">Example 1: US Gable Roof Framing &amp; Shingle Cost ($4.25/sq ft)</h3>
                                <p className="text-slate-300 text-sm leading-relaxed">
                                    A carpenter in Ohio is sheathing a triangular gable end with a base of 28 ft and a vertical peak height of 10.5 ft. Using A = 0.5 × b × h, the area is 0.5 × 28 × 10.5 = 147 sq ft. At $4.25 per sq ft for siding and trim, the material cost for both gable ends (294 sq ft total) is 294 × $4.25 = $1,249.50.
                                </p>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white mb-1">Example 2: UK Irregular Corner Garden Turfing (£8.50/m²)</h3>
                                <p className="text-slate-300 text-sm leading-relaxed">
                                    A homeowner in Surrey measures a triangular corner lawn with sides a = 7 m, b = 9 m, and c = 12 m. First find the semi-perimeter: s = (7 + 9 + 12) / 2 = 14 m. Applying Heron&apos;s Formula: A = √[14 × (14 - 7) × (14 - 9) × (14 - 12)] = √(14 × 7 × 5 × 2) = √980 ≈ 31.30 m². Ordering 32 m² of turf at £8.50 per m² costs 32 × £8.50 = £272.00.
                                </p>
                            </div>
                        </div>

                        <div className="p-6 bg-slate-900/80 rounded-xl border border-primary/30 my-8">
                            <h3 className="text-lg font-bold text-white mb-2">Solve Any Triangle Instantly</h3>
                            <p className="text-slate-300 text-sm mb-4">
                                Use our Triangle Calculator to compute area, perimeter, angles, and missing sides.
                            </p>
                            <Link
                                to="/math/triangle-calculator"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-slate-950 font-bold hover:bg-primary/90 transition-colors"
                            >
                                <Calculator className="h-4 w-4" /> Open Triangle Calculator <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>

                    <div className="mt-16 pt-8 border-t border-slate-800">
                        <RelatedBlogs currentSlug="triangle-area-guide" />
                        <RelatedTools category="math" />
                    </div>
                </article>
            </div>
        </>
    );
};

export default TriangleBlog;
