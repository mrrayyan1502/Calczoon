'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Target, ShieldCheck, Cpu, BookOpen, User, AlertCircle, Mail } from 'lucide-react';
import Seo from '@/components/Seo';

const AboutPage = () => {
    return (
        <>
            <Seo
                title="About CalcZoon - Developer, Testing & Limitations"
                description="Learn about CalcZoon, developed by independent web developer Muhammad Qureshi, how the calculators are tested, their limitations, and how to report errors."
                canonicalUrl="/about"
            />
            <div className="max-w-5xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 1, y: 0 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-4">
                        Transparent &amp; Independent
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
                        About <span className="text-primary">CalcZoon</span>
                    </h1>
                    <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto">
                        Who develops CalcZoon, how the calculators are tested, their limitations, and how to report calculation errors.
                    </p>
                </motion.div>

                {/* Section 1: Why CalcZoon Exists */}
                <div className="bg-slate-800/50 border border-slate-700/60 rounded-2xl p-8 md:p-10 shadow-xl mb-12">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-3 bg-primary/20 rounded-xl">
                            <Target className="h-7 w-7 text-primary" />
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold text-white">Why CalcZoon Exists</h2>
                    </div>
                    <div className="space-y-4 text-slate-300 text-base md:text-lg leading-relaxed">
                        <p>
                            Every day, people search for quick answers to practical questions: <em>&quot;What will my monthly mortgage payment be?&quot;</em>, <em>&quot;How many calories do I burn in a day?&quot;</em>, or <em>&quot;How much could regular monthly investing grow over 10 years?&quot;</em>
                        </p>
                        <p>
                            CalcZoon was built to provide clean, fast, and free online calculation tools paired with transparent formulas, worked examples, and source citations—without pop-ups or hidden math.
                        </p>
                    </div>
                </div>

                {/* Section 2: Developer */}
                <div className="bg-slate-800/50 border border-slate-700/60 rounded-2xl p-8 md:p-10 shadow-xl mb-12">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-3 bg-primary/20 rounded-xl">
                            <User className="h-7 w-7 text-primary" />
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold text-white">Who Develops CalcZoon</h2>
                    </div>
                    <div className="space-y-4 text-slate-300 text-base md:text-lg leading-relaxed">
                        <p>
                            CalcZoon is developed by <strong>Muhammad Qureshi</strong>, an independent web developer.
                        </p>
                        <p className="text-sm md:text-base text-slate-300">
                            As an independent web developer—not a licensed physician, dietitian, CPA, or financial advisor—I build and maintain the site&apos;s calculator engines, user interface, and educational guides by implementing published mathematical, financial, and health equations.
                        </p>
                        <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-xl mt-6">
                            <h3 className="text-lg font-bold text-white mb-2">Developer &amp; Contact Information</h3>
                            <div className="text-slate-300 text-sm space-y-1">
                                <p><strong>Developer:</strong> Muhammad Qureshi (Independent Web Developer)</p>
                                <p><strong>Platform:</strong> CalcZoon (Online Calculators &amp; Educational Guides)</p>
                                <p>
                                    <strong>Contact Email:</strong> <a href="mailto:calczy2025@gmail.com" className="text-primary hover:underline">calczy2025@gmail.com</a>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Section 3: How Calculators Are Tested */}
                <div className="bg-slate-800/50 border border-slate-700/60 rounded-2xl p-8 md:p-10 shadow-xl mb-12">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-3 bg-primary/20 rounded-xl">
                            <Cpu className="h-7 w-7 text-primary" />
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold text-white">How Calculators Are Tested</h2>
                    </div>
                    <div className="space-y-4 text-slate-300 text-base leading-relaxed">
                        <p>
                            All 25 active calculators share pure JavaScript calculation engines under <code>src/lib/calculatorFormulas.js</code> and <code>src/lib/engines/</code>. Currently, those engines are tested with an automated Node.js unit test suite (<code>npm test</code>, 81 tests across 27 suites) checking:
                        </p>
                        <ul className="list-disc list-inside space-y-2 pl-2 text-sm md:text-base text-slate-300">
                            <li>Standard formula outputs (for example, fixed-rate mortgage P&amp;I payments, compound interest, Mifflin-St Jeor BMR, U.S. Navy body fat, and Naegele/Parikh due date math).</li>
                            <li>Boundary and invalid inputs (such as 0% interest rates, division by zero, negative weights, leap years, and invalid dates).</li>
                        </ul>
                    </div>
                </div>

                {/* Section 4: Limitations */}
                <div className="bg-slate-800/50 border border-slate-700/60 rounded-2xl p-8 md:p-10 shadow-xl mb-12">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-3 bg-amber-500/20 rounded-xl">
                            <ShieldCheck className="h-7 w-7 text-amber-400" />
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold text-white">Important Limitations</h2>
                    </div>
                    <ul className="list-disc list-inside space-y-3 pl-2 text-sm md:text-base text-slate-300">
                        <li><strong className="text-white">Not Medical or Financial Advice:</strong> All calculators and articles on CalcZoon are for general educational and informational use only. They do not replace advice from a qualified doctor, dietitian, tax professional, or financial advisor.</li>
                        <li><strong className="text-white">Simplified Models &amp; Rounding:</strong> Real-world loans, taxes, exchange rates, and biological metabolism vary based on fees, local regulations, lender terms, and individual health factors.</li>
                        <li><strong className="text-white">Water Intake Estimator:</strong> The Water Intake Calculator uses a general dietetic rule of thumb (35 mL/kg plus 700 mL per hour of exercise) rather than a formal Institute of Medicine (IOM) weight-multiplied clinical equation.</li>
                    </ul>
                </div>

                {/* Section 5: How to Report Errors */}
                <div className="bg-slate-800/50 border border-slate-700/60 rounded-2xl p-8 md:p-10 shadow-xl mb-12">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-3 bg-primary/20 rounded-xl">
                            <AlertCircle className="h-7 w-7 text-primary" />
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold text-white">How to Report Errors</h2>
                    </div>
                    <div className="space-y-4 text-slate-300 text-base leading-relaxed">
                        <p>
                            If you spot a calculation error, rounding bug, or typo in any example or table, please email <a href="mailto:calczy2025@gmail.com" className="text-primary hover:underline font-semibold">calczy2025@gmail.com</a> with the subject line <code>Correction Request: [Calculator Name]</code>.
                        </p>
                        <div className="bg-slate-900/60 border border-slate-700/70 p-6 rounded-xl space-y-2">
                            <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                <Mail className="h-5 w-5 text-emerald-400" /> What to Include
                            </h3>
                            <ul className="list-disc list-inside text-xs sm:text-sm text-slate-400 space-y-1 pl-2">
                                <li>The calculator URL (for example, <code>/financial/mortgage-calculator</code>).</li>
                                <li>The exact numbers and units you entered.</li>
                                <li>The result shown versus the expected result.</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Section 6: Client-Side Privacy */}
                <div className="bg-slate-800/30 rounded-2xl p-8 border border-slate-700/50 mb-12">
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                        <BookOpen className="h-6 w-6 text-primary" /> Client-Side Privacy
                    </h2>
                    <p className="text-slate-300 text-base leading-relaxed">
                        Calculations on CalcZoon run client-side inside your web browser. The numbers you type into calculator inputs are processed on your device and are not stored on a remote server.
                    </p>
                </div>
            </div>
        </>
    );
};

export default AboutPage;
