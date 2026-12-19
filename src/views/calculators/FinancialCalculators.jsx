'use client';

import React from 'react';
import Seo from '@/components/Seo';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, ArrowRight, ShieldCheck } from 'lucide-react';

const financialCalculators = [
  { name: 'Mortgage Calculator', description: 'Estimate your monthly home payments, principal, interest, taxes, and amortization.', path: '/financial/mortgage-calculator' },
  { name: 'Loan EMI Calculator', description: 'Estimate monthly payments, interest charges, and payoff schedules for loans.', path: '/financial/loan-calculator' },
  { name: 'Compound Interest Calculator', description: 'Calculate how your savings and mutual funds multiply over 5 to 30 years.', path: '/financial/compound-interest-calculator' },
  { name: 'Currency Converter', description: 'Convert major world currencies using daily European Central Bank reference rates.', path: '/financial/currency-converter' },
  { name: 'Savings Goal Calculator', description: 'Plan monthly contributions to achieve your target financial milestones.', path: '/financial/savings-calculator' },
  { name: 'Retirement Savings Calculator', description: 'Project your retirement nest egg, inflation impact, and sustainable withdrawal.', path: '/financial/retirement-calculator' },
  { name: 'SIP Investment Calculator', description: 'Estimate returns on monthly Systematic Investment Plans with compounding interest.', path: '/financial/sip-calculator' },
];

const FinancialCalculators = () => {
    return (
        <>
            <Seo
                title="Free Online Financial Calculators - CalcZoon"
                description="Access our curated suite of free financial calculators for mortgages, loans, compound interest, savings goals, and retirement planning."
                canonicalUrl="/financial-calculators"
            />
            <div className="container mx-auto px-4 py-16 max-w-7xl">
                <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-center mb-16">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl mb-6 shadow-lg">
                      <DollarSign className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Free Online Financial Calculators</h1>
                    <p className="text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
                      Take control of your financial future with our reliable financial calculation tools. From planning home mortgages and personal loans to growing investments through compound interest, these tools deliver fast and accurate financial estimates.
                    </p>
                </motion.div>

                <h2 className="text-2xl font-bold text-white mb-6">Available Financial Calculators</h2>
                <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.2 }}>
                    {financialCalculators.map((calc, index) => (
                        <motion.div key={calc.path} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index * 0.05 }}>
                            <Link to={calc.path} className="block h-full">
                                <Card className="bg-slate-800/40 border-slate-700/50 h-full hover:bg-slate-800 hover:border-emerald-500/50 transition-all duration-300 group flex flex-col justify-between p-6 rounded-2xl shadow-xl">
                                    <div>
                                        <CardHeader className="p-0 mb-4">
                                            <CardTitle className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors flex items-center justify-between">
                                                <span>{calc.name}</span>
                                                <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent className="p-0">
                                            <p className="text-sm text-slate-300 leading-relaxed">{calc.description}</p>
                                        </CardContent>
                                    </div>
                                    <div className="mt-6 pt-4 border-t border-slate-700/40 text-xs font-semibold text-emerald-400 flex items-center justify-between">
                                        <span>Use Calculator</span>
                                        <span>&rarr;</span>
                                    </div>
                                </Card>
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>
            
                {/* Educational Methodology & Planning Section */}
                <div className="mt-16 border-t border-slate-700/60 pt-12 text-slate-300 space-y-10">
                    <div>
                        <h2 className="text-3xl font-extrabold text-white mb-4">Navigating Debt, Compounding & Long-Term Financial Planning</h2>
                        <p className="text-base text-slate-300 leading-relaxed mb-4">
                            Sound personal financial management relies on distinguishing between debt amortization structures and compounding asset accumulation. When borrowing capital for personal loans or home mortgages, interest accrues against your outstanding principal balance according to fixed or adjustable repayment schedules. Conversely, wealth building strategies—such as Systematic Investment Plans (SIP) and compound growth portfolios—benefit from exponential growth where investment returns earn additional returns over extended time horizons.
                        </p>
                        <p className="text-base text-slate-300 leading-relaxed">
                            CalcZoon provides specialized mathematical engines to eliminate guesswork across borrowing, saving, and investing decisions. Whether projecting long-term nest eggs or structuring rapid debt payoff schedules, each tool is grounded in established financial formulas.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-slate-900/60 border border-slate-700/70 p-6 rounded-2xl">
                            <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                                <DollarSign className="w-5 h-5 text-emerald-400" /> Key Calculation Methodologies & Assumptions
                            </h3>
                            <ul className="space-y-3 text-sm text-slate-300 leading-relaxed list-disc list-inside">
                                <li>
                                    <strong>Amortization Models:</strong> Our <Link to="/financial/mortgage-calculator" className="text-emerald-400 hover:underline font-semibold">Mortgage Calculator</Link> and <Link to="/financial/loan-calculator" className="text-emerald-400 hover:underline font-semibold">Loan EMI Calculator</Link> use standard reducing-balance amortization algorithms (monthly compounding) to isolate principal reduction from interest costs. For in-depth strategies, explore our <Link to="/blog/loan-calculator-guide" className="text-emerald-400 hover:underline font-semibold">Loan Amortization Guide</Link>.
                                </li>
                                <li>
                                    <strong>Compound Frequency:</strong> In our <Link to="/financial/compound-interest-calculator" className="text-emerald-400 hover:underline font-semibold">Compound Interest Calculator</Link>, returns can compound annually, semi-annually, quarterly, or monthly with regular contributions. Learn the mechanics in our <Link to="/financial/compound-interest-calculator" className="text-emerald-400 hover:underline font-semibold">Compound Interest Guide</Link>.
                                </li>
                                <li>
                                    <strong>Systematic Dollar-Cost Averaging:</strong> The <Link to="/financial/sip-calculator" className="text-emerald-400 hover:underline font-semibold">SIP Calculator</Link> calculates future wealth from recurring monthly deposits into mutual funds. Read our <Link to="/blog/sip-calculator-guide" className="text-emerald-400 hover:underline font-semibold">Complete Guide to SIPs</Link>.
                                </li>
                            </ul>
                        </div>

                        <div className="bg-slate-900/60 border border-slate-700/70 p-6 rounded-2xl">
                            <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                                <ShieldCheck className="w-5 h-5 text-emerald-400" /> Planning Limitations & Real-World Variables
                            </h3>
                            <p className="text-sm text-slate-300 leading-relaxed mb-3">
                                Online mathematical models provide deterministic projections based on fixed inputs. Real-world financial outcomes are influenced by several dynamic economic factors:
                            </p>
                            <ul className="space-y-2 text-sm text-slate-300 leading-relaxed list-disc list-inside">
                                <li><strong>Inflation & Purchasing Power:</strong> Even modest inflation erodes future purchasing power. Our <Link to="/financial/retirement-calculator" className="text-emerald-400 hover:underline font-semibold">Retirement Calculator</Link> incorporates inflation adjustments to estimate sustainable real withdrawals.</li>
                                <li><strong>Tax Liabilities:</strong> Tax treatment on capital gains, dividend yields, and retirement distributions varies by jurisdiction and tax bracket.</li>
                                <li><strong>Market Volatility:</strong> Actual mutual fund returns fluctuate annually and do not follow constant straight-line compounding.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default FinancialCalculators;
