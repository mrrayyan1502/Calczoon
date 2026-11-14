'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Clock, User, Calendar, ArrowLeft, Percent, Calculator, AlertTriangle, FileText, CheckCircle2, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import RelatedTools from '@/components/calculators/tdee/RelatedTools';

const DebtToIncomeGuide = () => {
    const blogSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://calczoon.com/blog/debt-to-income-guide"
    },
    "headline": "Understanding Debt-to-Income (DTI) Ratio: Formulas, Limits & Strategies | CalcZoon",
    "description": "Learn what the Debt-to-Income (DTI) ratio is, how front-end and back-end DTIs are calculated, what counts as debt, and actionable strategies to lower your ratio.",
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
            <Seo
                title="Understanding Debt-to-Income (DTI) Ratio: Formulas, Limits & Strategies | CalcZoon"
                description="Learn what the Debt-to-Income (DTI) ratio is, how front-end and back-end DTIs are calculated, what counts as debt, and actionable strategies to lower your ratio."
                canonicalUrl="/blog/debt-to-income-guide"
              schema={blogSchema}
            />
            <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <Link to="/blog" className="inline-flex items-center text-primary hover:text-primary/80 mb-8 transition-colors">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to all articles
                </Link>

                <article>
                    <header className="mb-10">
                        <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
                            Understanding Debt-to-Income (DTI) Ratio: Formulas, Front-End vs. Back-End, and Lender Benchmarks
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
                                <span>6 min read</span>
                            </div>
                        </div>

                        <div className="relative rounded-2xl overflow-hidden mb-12 shadow-2xl">
                            <img 
                                src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80" 
                                alt="Debt-to-Income Ratio calculation, financial balance, and loan qualification" 
                                className="w-full h-64 md:h-96 object-cover"
                            />
                        </div>
                    </header>

                    <div className="prose prose-invert prose-lg max-w-none prose-headings:text-white prose-a:text-primary hover:prose-a:text-primary/80">
                        <p className="text-xl text-slate-300 leading-relaxed mb-8 border-l-4 border-primary pl-6">
                            Your Debt-to-Income (DTI) ratio is one of the foundational numerical metrics underwriters evaluate when assessing your borrowing capacity. Expressed as a percentage, DTI compares your committed monthly debt payments against your gross monthly income, measuring how much financial margin you have before taking on additional obligations.
                        </p>

                        <h2 className="text-2xl font-bold text-white mt-12 mb-6">1. What is Debt-to-Income (DTI) Ratio?</h2>
                        <p className="text-slate-300 leading-relaxed mb-4">
                            The Debt-to-Income ratio quantifies the proportion of your pre-tax income that is already earmarked for servicing recurring debt obligations each month. While your credit score reflects how reliably you have repaid past debts, DTI reflects your present capacity to take on new debt.
                        </p>
                        
                        <div className="bg-slate-900/60 p-6 rounded-xl border border-slate-800 my-6">
                            <h3 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Standard DTI Formula</h3>
                            <div className="p-4 bg-slate-950/80 rounded-lg border border-slate-800 text-center font-mono text-base md:text-lg text-emerald-400">
                                DTI Ratio (%) = (Total Monthly Debt Payments &divide; Gross Monthly Income) &times; 100
                            </div>
                            <p className="text-xs text-slate-400 mt-3">
                                <strong>Note:</strong> Lenders use <em>gross monthly income</em> (income before income taxes, payroll taxes, and elective payroll deductions are subtracted), rather than take-home pay, because statutory deductions vary significantly across individual tax brackets.
                            </p>
                        </div>

                        <h2 className="text-2xl font-bold text-white mt-12 mb-6">2. Front-End vs. Back-End DTI Ratios</h2>
                        <p className="text-slate-300 leading-relaxed mb-4">
                            Mortgage underwriters typically evaluate two distinct DTI metrics, often referred to in shorthand as a ratio pair (for example, &ldquo;28/36&rdquo;):
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
                            <div className="p-5 bg-slate-900/60 border border-slate-800 rounded-xl">
                                <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2">
                                    <Percent className="h-5 w-5 text-primary" /> Front-End DTI (Housing Ratio)
                                </h3>
                                <p className="text-xs text-slate-300 leading-relaxed mb-3">
                                    Calculates the percentage of gross monthly income dedicated solely to housing expenses. For a home purchase, this includes <strong>PITI</strong>:
                                </p>
                                <ul className="list-disc list-inside text-xs text-slate-400 space-y-1 mb-3">
                                    <li>Principal &amp; Interest loan repayment</li>
                                    <li>Real estate property taxes</li>
                                    <li>Homeowner&rsquo;s hazard &amp; flood insurance</li>
                                    <li>HOA / condominium assessment fees</li>
                                    <li>Private Mortgage Insurance (PMI) if applicable</li>
                                </ul>
                                <div className="text-xs text-amber-300 font-semibold bg-amber-950/40 p-2 rounded border border-amber-800/50">
                                    Conventional benchmark: Typically &le; 28%
                                </div>
                            </div>

                            <div className="p-5 bg-slate-900/60 border border-slate-800 rounded-xl">
                                <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2">
                                    <Percent className="h-5 w-5 text-emerald-400" /> Back-End DTI (Total Debt Ratio)
                                </h3>
                                <p className="text-xs text-slate-300 leading-relaxed mb-3">
                                    Encompasses your proposed housing payment <em>plus all other recurring monthly debt payments</em>:
                                </p>
                                <ul className="list-disc list-inside text-xs text-slate-400 space-y-1 mb-3">
                                    <li>Proposed monthly housing expenses (PITI + HOA)</li>
                                    <li>Automobile loan or lease payments</li>
                                    <li>Student loan monthly payments</li>
                                    <li>Minimum required credit card payments</li>
                                    <li>Personal loans, child support, or alimony</li>
                                </ul>
                                <div className="text-xs text-emerald-300 font-semibold bg-emerald-950/40 p-2 rounded border border-emerald-800/50">
                                    Conventional benchmark: Typically &le; 36% &ndash; 43%
                                </div>
                            </div>
                        </div>

                        <h2 className="text-2xl font-bold text-white mt-12 mb-6">3. What Counts as Debt vs. Excluded Living Expenses?</h2>
                        <p className="text-slate-300 leading-relaxed mb-4">
                            A frequent source of confusion is determining which ongoing monthly bills are classified as debt obligations during loan underwriting:
                        </p>

                        <div className="bg-slate-900/60 rounded-xl border border-slate-800 p-6 my-6 overflow-x-auto">
                            <table className="w-full text-left text-sm text-slate-300">
                                <thead className="border-b border-slate-700 text-white font-semibold">
                                    <tr>
                                        <th className="pb-3">Obligation Category</th>
                                        <th className="pb-3">Counted in DTI?</th>
                                        <th className="pb-3">Underwriting Treatment &amp; Rationale</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-800/80">
                                    <tr>
                                        <td className="py-2.5 font-medium text-white">Minimum Credit Card Payments</td>
                                        <td className="py-2.5 text-rose-400 font-semibold">Yes</td>
                                        <td className="py-2.5 text-xs text-slate-400">Underwriters use the minimum contractual payment reported on your credit bureau file, not the total balance.</td>
                                    </tr>
                                    <tr>
                                        <td className="py-2.5 font-medium text-white">Auto Loans &amp; Leases</td>
                                        <td className="py-2.5 text-rose-400 font-semibold">Yes</td>
                                        <td className="py-2.5 text-xs text-slate-400">Included unless fewer than 10 payments remain (depending on loan program rules).</td>
                                    </tr>
                                    <tr>
                                        <td className="py-2.5 font-medium text-white">Student Loans</td>
                                        <td className="py-2.5 text-rose-400 font-semibold">Yes</td>
                                        <td className="py-2.5 text-xs text-slate-400">Included even if deferred or on $0 income-driven repayment (lenders often apply an imputed 0.5%–1% of the total balance).</td>
                                    </tr>
                                    <tr>
                                        <td className="py-2.5 font-medium text-white">Child Support &amp; Alimony</td>
                                        <td className="py-2.5 text-rose-400 font-semibold">Yes</td>
                                        <td className="py-2.5 text-xs text-slate-400">Legally binding, court-ordered maintenance payments are considered fixed obligations.</td>
                                    </tr>
                                    <tr>
                                        <td className="py-2.5 font-medium text-white">Utilities (Gas, Electric, Water)</td>
                                        <td className="py-2.5 text-emerald-400 font-semibold">No</td>
                                        <td className="py-2.5 text-xs text-slate-400">Variable living expense; excluded unless in default, charged-off, or subject to a formal collection judgment.</td>
                                    </tr>
                                    <tr>
                                        <td className="py-2.5 font-medium text-white">Groceries &amp; Dining</td>
                                        <td className="py-2.5 text-emerald-400 font-semibold">No</td>
                                        <td className="py-2.5 text-xs text-slate-400">Discretionary living expense; excluded from DTI.</td>
                                    </tr>
                                    <tr>
                                        <td className="py-2.5 font-medium text-white">Cell Phone &amp; Streaming Services</td>
                                        <td className="py-2.5 text-emerald-400 font-semibold">No</td>
                                        <td className="py-2.5 text-xs text-slate-400">Standard utility/subscription; excluded from DTI.</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <h2 className="text-2xl font-bold text-white mt-12 mb-6">4. Worked Numerical Example</h2>
                        <p className="text-slate-300 leading-relaxed mb-4">
                            Let us walk through a concrete scenario. Suppose an applicant earns <strong>$6,500 in gross monthly income</strong> and is applying for a mortgage with a proposed housing cost of $1,500 per month:
                        </p>

                        <div className="bg-slate-900/60 rounded-xl border border-slate-800 p-6 my-6 overflow-x-auto">
                            <table className="w-full text-left text-sm text-slate-300">
                                <thead className="border-b border-slate-700 text-white font-semibold">
                                    <tr>
                                        <th className="pb-3">Obligation / Metric</th>
                                        <th className="pb-3">Calculation Step</th>
                                        <th className="pb-3 text-right">Amount</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-800/80">
                                    <tr>
                                        <td className="py-2.5 font-medium text-white">Gross Monthly Income</td>
                                        <td className="py-2.5 text-slate-400">Baseline pre-tax income denominator</td>
                                        <td className="py-2.5 text-right font-mono text-white">$6,500.00</td>
                                    </tr>
                                    <tr>
                                        <td className="py-2.5 font-medium text-white">Proposed Housing Payment (PITI + HOA)</td>
                                        <td className="py-2.5 text-slate-400">Anticipated mortgage, property tax, hazard ins., HOA</td>
                                        <td className="py-2.5 text-right font-mono text-white">$1,500.00</td>
                                    </tr>
                                    <tr>
                                        <td className="py-2.5 font-medium text-white">Auto Loan Payment</td>
                                        <td className="py-2.5 text-slate-400">Fixed monthly vehicle financing obligation</td>
                                        <td className="py-2.5 text-right font-mono text-white">$350.00</td>
                                    </tr>
                                    <tr>
                                        <td className="py-2.5 font-medium text-white">Student Loan Payment</td>
                                        <td className="py-2.5 text-slate-400">Scheduled monthly installment obligation</td>
                                        <td className="py-2.5 text-right font-mono text-white">$250.00</td>
                                    </tr>
                                    <tr>
                                        <td className="py-2.5 font-medium text-white">Credit Card Minimum Payments</td>
                                        <td className="py-2.5 text-slate-400">Sum of minimums across all open revolving accounts</td>
                                        <td className="py-2.5 text-right font-mono text-white">$150.00</td>
                                    </tr>
                                    <tr className="bg-slate-800/30">
                                        <td className="py-3 font-semibold text-primary">Total Recurring Monthly Debt</td>
                                        <td className="py-3 text-slate-300">$1,500 + $350 + $250 + $150</td>
                                        <td className="py-3 text-right font-mono text-primary font-bold">$2,250.00</td>
                                    </tr>
                                    <tr className="bg-slate-800/50">
                                        <td className="py-3 font-bold text-white">Front-End DTI Ratio</td>
                                        <td className="py-3 text-slate-300">($1,500 &divide; $6,500) &times; 100</td>
                                        <td className="py-3 text-right font-mono text-amber-300 font-bold">23.1%</td>
                                    </tr>
                                    <tr className="bg-slate-800/70">
                                        <td className="py-3 font-bold text-white">Back-End DTI Ratio</td>
                                        <td className="py-3 text-slate-300">($2,250 &divide; $6,500) &times; 100</td>
                                        <td className="py-3 text-right font-mono text-emerald-400 font-bold">34.6%</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <p className="text-sm text-slate-300 leading-relaxed mb-6">
                            In this example, both the front-end ratio (23.1%) and the back-end ratio (34.6%) fall well within traditional conventional guidelines (28% front-end and 36% back-end), indicating strong financial capacity from a debt-load perspective.
                        </p>

                        <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 my-8">
                            <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                                <Calculator className="h-5 w-5 text-primary" /> Test Your Debt Scenarios
                            </h3>
                            <p className="text-slate-300 text-sm leading-relaxed mb-3">
                                Evaluate your principal, interest, and amortized repayment schedules using our <Link to="/financial/mortgage-calculator" className="text-primary hover:underline font-semibold">Mortgage Calculator</Link> and <Link to="/financial/loan-calculator" className="text-primary hover:underline font-semibold">Loan Calculator</Link>.
                            </p>
                            <p className="text-slate-300 text-sm leading-relaxed">
                                You can explore our complete suite of financial assessment utilities in the <Link to="/financial-calculators" className="text-primary hover:underline">Financial Calculators Hub</Link>.
                            </p>
                        </div>

                        <h2 className="text-2xl font-bold text-white mt-12 mb-6">5. Why Lenders Use DTI &amp; Common Program Limits</h2>
                        <p className="text-slate-300 leading-relaxed mb-4">
                            Lenders evaluate DTI alongside your credit score, down payment (Loan-to-Value or LTV), cash reserves, and employment history. While DTI is critical, <strong>there is no single universal cutoff</strong> that guarantees loan approval or triggers automatic rejection:
                        </p>
                        
                        <div className="space-y-4 my-6">
                            <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl">
                                <h3 className="font-semibold text-white text-sm mb-1">Conventional Conforming Mortgages (Fannie Mae &amp; Freddie Mac)</h3>
                                <p className="text-xs text-slate-400">
                                    Standard underwriting targets 36% back-end DTI. However, automated underwriting systems (such as Fannie Mae Desktop Underwriter) can approve DTIs up to 45% or even 50% for applicants who demonstrate strong compensating factors (such as a 740+ credit score, substantial cash reserves, or a large down payment).
                                </p>
                            </div>
                            <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl">
                                <h3 className="font-semibold text-white text-sm mb-1">FHA Loans (Federal Housing Administration)</h3>
                                <p className="text-xs text-slate-400">
                                    FHA guidelines typically utilize a 31/43 baseline benchmark. With automated underwriting approval and compensating strengths, approved back-end DTIs can extend higher in appropriate borrower contexts.
                                </p>
                            </div>
                            <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl">
                                <h3 className="font-semibold text-white text-sm mb-1">VA Loans (U.S. Department of Veterans Affairs)</h3>
                                <p className="text-xs text-slate-400">
                                    The VA establishes a 41% benchmark for back-end DTI. However, VA loans place significant emphasis on <em>residual income</em>—the net cash left over each month after all taxes, debt, and basic shelter expenses are met.
                                </p>
                            </div>
                        </div>

                        <h2 className="text-2xl font-bold text-white mt-12 mb-6">6. Actionable Strategies to Lower Your DTI</h2>
                        <p className="text-slate-300 leading-relaxed mb-4">
                            Because DTI is a fraction, you can only improve it mathematically by reducing the numerator (monthly debt payments) or increasing the denominator (gross monthly income):
                        </p>
                        <div className="space-y-3 my-6">
                            <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl flex items-start gap-3">
                                <CheckCircle2 className="h-5 w-5 text-emerald-400 mt-0.5 shrink-0" />
                                <div>
                                    <h3 className="font-semibold text-white text-sm">Target Revolving Debts with High Minimum Payments</h3>
                                    <p className="text-xs text-slate-400 mt-1">
                                        Paying off a credit card with a $2,000 balance and an $80/month minimum payment lowers your DTI numerator by $80 immediately, whereas paying $2,000 against a low-rate mortgage may only reduce your payment marginally.
                                    </p>
                                </div>
                            </div>
                            <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl flex items-start gap-3">
                                <CheckCircle2 className="h-5 w-5 text-emerald-400 mt-0.5 shrink-0" />
                                <div>
                                    <h3 className="font-semibold text-white text-sm">Avoid Taking on New Credit Obligations Before Closing</h3>
                                    <p className="text-xs text-slate-400 mt-1">
                                        Financing a new vehicle, purchasing furniture on an installment plan, or co-signing a loan for a family member introduces new recurring debt that will increase your DTI and may jeopardize mortgage approval right before settlement.
                                    </p>
                                </div>
                            </div>
                            <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl flex items-start gap-3">
                                <CheckCircle2 className="h-5 w-5 text-emerald-400 mt-0.5 shrink-0" />
                                <div>
                                    <h3 className="font-semibold text-white text-sm">Document Verifiable Supplementary Income</h3>
                                    <p className="text-xs text-slate-400 mt-1">
                                        If you earn consistent freelance income, bonuses, overtime, or rental income, ensure it is properly documented through two years of filed tax returns so underwriters can include it in your gross income denominator.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <h2 className="text-2xl font-bold text-white mt-12 mb-6">7. Common Mistakes in DTI Calculations</h2>
                        <div className="space-y-4 my-6">
                            <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl">
                                <h3 className="font-semibold text-rose-300 text-sm mb-1 flex items-center gap-2">
                                    <AlertTriangle className="h-4 w-4 text-rose-400" /> Confusing DTI with Credit Card Utilization
                                </h3>
                                <p className="text-xs text-slate-400">
                                    Credit card utilization measures your outstanding balance relative to your total credit limit (e.g., $1,000 balance on a $5,000 card = 20% utilization). DTI has nothing to do with credit limits; it measures your required monthly payment against your gross income.
                                </p>
                            </div>
                            <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl">
                                <h3 className="font-semibold text-rose-300 text-sm mb-1 flex items-center gap-2">
                                    <AlertTriangle className="h-4 w-4 text-rose-400" /> Overlooking Co-Signed Debts
                                </h3>
                                <p className="text-xs text-slate-400">
                                    If you co-signed a car loan or student loan for someone else, underwriters will include the entire monthly payment in your DTI unless you can document that the primary borrower made all payments directly from their own bank account for at least 12 consecutive months.
                                </p>
                            </div>
                            <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl">
                                <h3 className="font-semibold text-rose-300 text-sm mb-1 flex items-center gap-2">
                                    <AlertTriangle className="h-4 w-4 text-rose-400" /> Calculating DTI Using Net Take-Home Pay
                                </h3>
                                <p className="text-xs text-slate-400">
                                    Calculating your DTI using net income after taxes, healthcare deductions, and 401(k) contributions will artificially inflate your perceived DTI ratio. Institutional lenders calculate DTI against gross pre-tax earnings.
                                </p>
                            </div>
                        </div>

                        <h2 className="text-2xl font-bold text-white mt-12 mb-6">8. Frequently Asked Questions</h2>
                        <div className="space-y-4 my-6">
                            <div className="p-5 bg-slate-800/40 border border-slate-700/60 rounded-xl">
                                <h3 className="font-bold text-white text-base mb-2 flex items-center gap-2">
                                    <HelpCircle className="h-4 w-4 text-primary" /> Does my current rent count toward my DTI when applying for a mortgage?
                                </h3>
                                <p className="text-sm text-slate-300 leading-relaxed">
                                    No. Your current rent is replaced by your proposed new mortgage payment (PITI) during underwriting. However, if you plan to retain your current residence as a rental property rather than selling it, both the existing housing debt and documented lease income will be factored into your evaluation.
                                </p>
                            </div>
                            <div className="p-5 bg-slate-800/40 border border-slate-700/60 rounded-xl">
                                <h3 className="font-bold text-white text-base mb-2 flex items-center gap-2">
                                    <HelpCircle className="h-4 w-4 text-primary" /> Can I get approved for a mortgage if my DTI exceeds 43%?
                                </h3>
                                <p className="text-sm text-slate-300 leading-relaxed">
                                    Yes, in many circumstances. While the historical CFPB Qualified Mortgage safe-harbor guideline centered around 43%, conventional and government-insured loans frequently approve higher DTIs (up to 45%–50%) through automated underwriting when accompanied by compensating factors such as high credit scores, large equity positions, or substantial cash reserves.
                                </p>
                            </div>
                            <div className="p-5 bg-slate-800/40 border border-slate-700/60 rounded-xl">
                                <h3 className="font-bold text-white text-base mb-2 flex items-center gap-2">
                                    <HelpCircle className="h-4 w-4 text-primary" /> Does paying off a credit card balance immediately improve my DTI?
                                </h3>
                                <p className="text-sm text-slate-300 leading-relaxed">
                                    Yes, but only once the zero balance is officially reported to the credit bureaus or verified by your lender via a rapid rescore or supplemental credit statement. It is best to complete debt payoffs well before submitting your final loan application.
                                </p>
                            </div>
                        </div>

                        <div className="bg-slate-900/60 p-6 rounded-xl border border-slate-800 mt-10 space-y-3">
                            <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                <FileText className="h-5 w-5 text-primary" /> Institutional Guidelines &amp; Educational Disclaimer
                            </h3>
                            <p className="text-xs text-slate-400 leading-relaxed">
                                <strong>Institutional References:</strong> Consumer Financial Protection Bureau (CFPB) Qualified Mortgage Rule (12 CFR Part 1026); Fannie Mae Single Family Selling Guide (Section B3-6, <em>Liability Assessment &amp; Debt-to-Income Ratios</em>); Freddie Mac Single-Family Seller/Servicer Guide (Chapter 5401).
                            </p>
                            <p className="text-xs text-slate-400 leading-relaxed border-t border-slate-800 pt-3">
                                <strong>Important Disclaimer:</strong> Lending guidelines, underwriting algorithms, and qualifying DTI thresholds differ across financial institutions, loan programs, and jurisdictions. This article is provided solely for educational and computational illustration purposes and does not constitute formal mortgage, lending, legal, or financial advice. Borrowers should consult a licensed mortgage loan originator or financial professional for individualized qualification guidance.
                            </p>
                        </div>
                    </div>

                    <div className="mt-16 pt-8 border-t border-slate-800">
                        <RelatedTools category="financial" />
                    </div>
                </article>
            </div>
        </>
    );
};

export default DebtToIncomeGuide;
