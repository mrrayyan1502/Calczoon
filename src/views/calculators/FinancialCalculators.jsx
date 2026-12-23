'use client';

import React from 'react';
import Seo from '@/components/Seo';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, ArrowRight, ShieldCheck, BookOpen } from 'lucide-react';
import Faq from '@/components/Faq';

const financialCalculators = [
  {
    name: 'Mortgage Calculator',
    description:
      'Estimate monthly principal-and-interest payments and total mortgage interest in USD ($), GBP (£), or EUR (€).',
    path: '/financial/mortgage-calculator',
  },
  {
    name: 'Loan Payment & APR Calculator',
    description:
      'Calculate fixed monthly payments, APR borrowing costs, total interest charges, and payoff schedules for personal and auto loans.',
    path: '/financial/loan-calculator',
  },
  {
    name: 'Compound Interest Calculator',
    description:
      'Project how initial principal and recurring monthly deposits multiply over 5 to 40 years across daily, monthly, or annual compounding.',
    path: '/financial/compound-interest-calculator',
  },
  {
    name: 'Currency Converter',
    description:
      'Convert major ECB-tracked currencies using daily European Central Bank reference exchange rates and compare bank markup spreads on USD and GBP.',
    path: '/financial/currency-converter',
  },
  {
    name: 'Savings Goal Calculator',
    description:
      'Determine the exact monthly deposit required to reach an emergency fund, US HYSA, UK Cash ISA, or house down payment milestone.',
    path: '/financial/savings-calculator',
  },
  {
    name: 'Retirement Savings Calculator',
    description:
      'Forecast your 401(k), Roth IRA, or UK ISA/SIPP nest egg, real inflation-adjusted purchasing power, and 4% safe withdrawal income.',
    path: '/financial/retirement-calculator',
  },
  {
    name: 'DCA & SIP Investment Calculator',
    description:
      'Calculate index fund and ETF wealth accumulation from monthly Dollar-Cost Averaging (USD) or Pound-Cost Averaging (GBP) plans.',
    path: '/financial/sip-calculator',
  },
];

const financialGuides = [
  { title: 'How Much Extra Mortgage Payment Saves in Interest (US & UK)', path: '/blog/extra-mortgage-payment-interest-savings' },
  { title: '401(k) vs. Roth IRA vs. UK Stocks & Shares ISA Investing', path: '/blog/us-401k-roth-ira-vs-uk-isa-investing' },
  { title: 'Dollar-Cost Averaging vs. Lump-Sum Investing Guide', path: '/blog/dollar-cost-averaging-vs-lump-sum-guide' },
  { title: 'APR vs. Interest Rate on Personal Loans (US & UK)', path: '/blog/apr-vs-interest-rate-personal-loans' },
  { title: 'High-Yield Savings APY vs. UK Cash ISA AER Guide', path: '/blog/hysa-apy-vs-uk-aer-savings-guide' },
  { title: 'Mid-Market Exchange Rate vs. Bank Markup Fee Guide', path: '/blog/mid-market-exchange-rate-vs-bank-markup' },
  { title: 'How Extra Mortgage Payments Cut Loan Years & Interest', path: '/blog/extra-mortgage-payment-interest-savings' },
  { title: 'Understanding Debt-to-Income Ratio (DTI) for Loans', path: '/blog/debt-to-income-guide' },
  { title: 'How Loan Amortization Reduces Total Interest Costs', path: '/blog/loan-calculator-guide' },
  { title: 'How Compound Interest Works: Formula & Growth Examples', path: '/financial/compound-interest-calculator' },
  { title: 'Systematic Monthly Investing & Compounding Guide', path: '/blog/dollar-cost-averaging-vs-lump-sum-guide' },
  { title: 'How to Calculate & Reach Your Personal Savings Goals', path: '/blog/savings-goal-guide' },
  { title: 'Retirement Planning Guide: Estimating Your Nest Egg', path: '/blog/retirement-planning-guide' },
  { title: 'Investment Analysis: ROI, Annualized Return, IRR & NPV', path: '/blog/investment-roi-guide-advanced' },
  { title: 'Salary Negotiation: Conversion, Total Comp & Offers', path: '/blog/us-401k-roth-ira-vs-uk-isa-investing' },
  { title: 'Freelancer Tax Guide: US IRS & UK HMRC Self-Employment', path: '/blog/retirement-planning-guide' },
  { title: 'Understanding Value-Added Tax (VAT): UK & Global Rates', path: '/blog/profit-margin-vs-markup-formula' },
  { title: 'Calculating Crypto Profit, Loss & Capital Gains Tax', path: '/blog/investment-roi-guide-advanced' },
  { title: 'Personal Finance Roadmap: Budgeting & Debt Strategies', path: '/blog/retirement-planning-guide' },
  { title: 'Essential Financial Calculators for Long-Term Planning', path: '/financial-calculators' },
];

const financialFaqs = [
  {
    question: 'What is the mathematical difference between loan amortization and compound investment growth?',
    answer:
      'Both use exponential time-value-of-money mathematics, but in opposite directions. Loan amortization applies a fixed periodic rate (r = APR / 12) to a declining principal balance, meaning early payments are heavily weighted toward interest while later payments accelerate principal reduction. Compound investment growth reinvests earned interest back into the principal base so each subsequent period earns interest on prior interest.',
  },
  {
    question: 'How do I choose between the Compound Interest Calculator and the DCA & SIP Investment Calculator?',
    answer:
      'Use the Compound Interest Calculator when you have an existing lump-sum deposit (or a combination of a starting balance plus optional monthly additions) and want to compare daily, monthly, quarterly, or annual compounding frequencies. Use the DCA & SIP Investment Calculator when modeling recurring monthly index fund or ETF contributions where Dollar-Cost Averaging ($) or Pound-Cost Averaging (£) drives long-term wealth accumulation.',
  },
  {
    question: 'Why does my bank quote a different exchange rate than the Currency Converter?',
    answer:
      'Our Currency Converter displays the daily European Central Bank (ECB) reference rate—a mid-market benchmark published once per working day. Retail banks, card networks, and airport kiosks typically embed a hidden 2% to 6% FX markup spread into the USD/GBP or EUR rate they quote consumers, even when advertising "zero commission."',
  },
  {
    question: 'How does inflation affect long-term 401(k), Roth IRA, and UK ISA/SIPP retirement projections?',
    answer:
      'Nominal portfolio balances overstate future living standards because inflation erodes purchasing power every year. At a 3% annual inflation rate, $1,000,000 (£1,000,000) in 25 years buys roughly what $477,600 (£477,600) buys today. Our Retirement Savings Calculator adjusts nominal compound returns by expected inflation to model real, purchasing-power-equivalent income.',
  },
  {
    question: 'Can making one extra mortgage payment per year significantly reduce total interest?',
    answer:
      'Yes. Making one extra full monthly payment per year—or switching to a true biweekly schedule (26 half-payments, equal to 13 full monthly payments annually)—directly reduces your unpaid principal balance ahead of schedule. On a $400,000 30-year US mortgage at 6.5% APR (or a £300,000 UK mortgage using your 10% annual overpayment allowance), consistent overpayments shave 4.5 to 5.5 years off the loan term and save tens of thousands in lifetime interest.',
  },
];

const FinancialCalculators = () => {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: financialFaqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <Seo
        title="Free Online Financial Calculators: Loans, Mortgages & Investing | CalcZoon"
        description="Access CalcZoon's 7 verified financial calculators for US/UK mortgages, APR loan payments, compound interest, monthly index investing, retirement planning, savings goals, and currency exchange."
        canonicalUrl="/financial-calculators"
        schema={faqSchema}
      />
      <div className="container mx-auto px-4 py-12 max-w-7xl space-y-16">
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl mb-6 shadow-lg">
            <DollarSign className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Free Online Financial Calculators
          </h1>

          {/* 40-60 Word Direct Answer Block */}
          <div className="bg-slate-900/70 border-l-4 border-emerald-400 p-5 rounded-r-2xl text-left shadow-lg">
            <p className="text-sm md:text-base text-slate-200 leading-relaxed">
              <strong>Direct Summary:</strong> CalcZoon&apos;s <strong>Financial Calculators Hub</strong> features 7 precision tools for US and UK debt amortization, wealth compounding, 401(k)/ISA retirement forecasting, and foreign exchange conversion. Each calculator implements standard actuarial banking equations—such as reducing-balance amortization <code className="text-emerald-300">M = P[r(1+r)^n]/[(1+r)^n&minus;1]</code> and periodic compound growth—executing 100% locally in your browser.
            </p>
          </div>
        </motion.div>

        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
            Available Financial Calculators (7 Active Tools)
          </h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {financialCalculators.map((calc, index) => (
              <motion.div
                key={calc.path}
                initial={{ opacity: 1, y: 0 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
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
          
      <section aria-label="Financial Calculators Overview" className="mt-12 p-8 bg-slate-900/60 border border-slate-700/80 rounded-2xl space-y-5 text-slate-300 leading-relaxed max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-white">Smarter Personal Finance &amp; Investing Math in USD ($) and GBP (£)</h2>
        <p>
          Making sound financial decisions requires more than rough mental math. A single 0.50% difference in mortgage APR, an overlooked bank foreign-exchange spread, or a five-year delay in starting monthly retirement contributions can translate into tens of thousands of dollars or pounds over a lifetime. CalcZoon's Financial Calculator suite gives US and UK households institutional-grade modeling tools—completely free, with zero sign-ups and 100% client-side privacy.
        </p>
        <h3 className="text-xl font-semibold text-white">Borrowing, Mortgages &amp; Debt Payoff</h3>
        <p>
          Our <a href="/financial/mortgage-calculator" className="text-sky-400 hover:underline">Mortgage Calculator</a> and <a href="/financial/loan-calculator" className="text-sky-400 hover:underline">Loan Calculator</a> use standard fixed-rate amortization formulas to break down every monthly payment into principal and interest. US homebuyers can model 15-year vs. 30-year fixed mortgages, property taxes, and biweekly extra principal payments, while UK homeowners can test how utilizing a 10% annual overpayment allowance shortens their mortgage term and slashes total interest. For personal, auto, and student loans, our calculators highlight Annual Percentage Rate (APR) so you can compare lender offers fairly—including origination fees—rather than being misled by headline nominal interest rates.
        </p>
        <h3 className="text-xl font-semibold text-white">Compounding, Savings &amp; Retirement Planning</h3>
        <p>
          Building long-term wealth depends on time in the market, compounding frequency, and minimizing tax drag. Use our <a href="/financial/compound-interest-calculator" className="text-sky-400 hover:underline">Compound Interest Calculator</a> and <a href="/financial/savings-calculator" className="text-sky-400 hover:underline">Savings Calculator</a> to compare US High-Yield Savings Accounts (HYSA APY) against UK Cash ISAs (AER). When planning for retirement, our <a href="/financial/retirement-calculator" className="text-sky-400 hover:underline">Retirement Calculator</a> helps you project nest-egg growth across 401(k)s, Roth IRAs, UK Stocks &amp; Shares ISAs, and SIPPs using inflation-adjusted returns and sustainable withdrawal rates. Meanwhile, our <a href="/financial/sip-calculator" className="text-sky-400 hover:underline">Dollar-Cost Averaging &amp; SIP Calculator</a> demonstrates how consistent monthly investing smooths out market volatility in both USD ($) and GBP (£).
        </p>
        <h3 className="text-xl font-semibold text-white">Global Currency Conversion Without Hidden Markups</h3>
        <p>
          If you travel, freelance internationally, or transfer funds between the US, UK, and Europe, our <a href="/financial/currency-converter" className="text-sky-400 hover:underline">Currency Converter</a> provides instant mid-market exchange rates. Understanding the gap between the true interbank mid-market rate and retail bank markups (often 3% to 5%) helps you avoid costly Dynamic Currency Conversion traps. For deeper walkthroughs, explore our <a href="/blog" className="text-sky-400 hover:underline">Financial Guides</a> and <a href="/scientific-references" className="text-sky-400 hover:underline">Mathematical References</a>.
        </p>
      </section>
</motion.div>
        </section>

        {/* Static Financial Tool Comparison Table */}
        <section className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 md:p-10 space-y-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
              Financial Calculator Selection &amp; Formula Comparison Table
            </h2>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              Use the reference table below to select the right financial calculator based on your specific cash-flow objective in USD ($) or GBP (£), core mathematical formula, and key decision variables.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-700 bg-slate-800/70 text-white">
                  <th className="p-3.5 font-bold">Calculator</th>
                  <th className="p-3.5 font-bold">Core Actuarial Formula</th>
                  <th className="p-3.5 font-bold">Key Inputs</th>
                  <th className="p-3.5 font-bold">Primary Output &amp; Decision Use</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                <tr className="hover:bg-slate-800/30">
                  <td className="p-3.5 font-semibold text-emerald-400">
                    <Link to="/financial/mortgage-calculator" className="hover:underline">Mortgage Calculator</Link>
                  </td>
                  <td className="p-3.5 font-mono text-xs">M = P[r(1+r)^n]/[(1+r)^n&minus;1] + Tax/Ins</td>
                  <td className="p-3.5">Home price, down payment, APR, term (15/25/30 yr), PITI</td>
                  <td className="p-3.5">Monthly P&amp;I payment &amp; total interest summary</td>
                </tr>
                <tr className="hover:bg-slate-800/30">
                  <td className="p-3.5 font-semibold text-emerald-400">
                    <Link to="/financial/loan-calculator" className="hover:underline">Loan Payment Calculator</Link>
                  </td>
                  <td className="p-3.5 font-mono text-xs">PMT = [P &times; r &times; (1+r)^n] / [(1+r)^n &minus; 1]</td>
                  <td className="p-3.5">Loan principal, annual APR, term in months/years</td>
                  <td className="p-3.5">Fixed monthly payment &amp; total borrowing cost</td>
                </tr>
                <tr className="hover:bg-slate-800/30">
                  <td className="p-3.5 font-semibold text-emerald-400">
                    <Link to="/financial/compound-interest-calculator" className="hover:underline">Compound Interest</Link>
                  </td>
                  <td className="p-3.5 font-mono text-xs">A = P(1 + r/n)^(nt) + PMT[((1+r/n)^(nt)&minus;1)/(r/n)]</td>
                  <td className="p-3.5">Initial deposit, monthly contribution, APY/AER, frequency</td>
                  <td className="p-3.5">Future portfolio value &amp; total compound interest earned</td>
                </tr>
                <tr className="hover:bg-slate-800/30">
                  <td className="p-3.5 font-semibold text-emerald-400">
                    <Link to="/financial/sip-calculator" className="hover:underline">DCA &amp; SIP Calculator</Link>
                  </td>
                  <td className="p-3.5 font-mono text-xs">FV = P &times; [((1+i)^n &minus; 1) / i] &times; (1 + i)</td>
                  <td className="p-3.5">Monthly contribution, expected annual return, years</td>
                  <td className="p-3.5">Terminal index portfolio value &amp; total compound gain</td>
                </tr>
                <tr className="hover:bg-slate-800/30">
                  <td className="p-3.5 font-semibold text-emerald-400">
                    <Link to="/financial/savings-calculator" className="hover:underline">Savings Goal Calculator</Link>
                  </td>
                  <td className="p-3.5 font-mono text-xs">PMT = (FV &minus; P(1+r)^n) &times; [r / ((1+r)^n &minus; 1)]</td>
                  <td className="p-3.5">Target savings goal, current balance, APY/AER, deadline</td>
                  <td className="p-3.5">Exact monthly deposit required to hit target on time</td>
                </tr>
                <tr className="hover:bg-slate-800/30">
                  <td className="p-3.5 font-semibold text-emerald-400">
                    <Link to="/financial/retirement-calculator" className="hover:underline">Retirement Calculator</Link>
                  </td>
                  <td className="p-3.5 font-mono text-xs">Real Rate = [(1 + Nominal) / (1 + Inflation)] &minus; 1</td>
                  <td className="p-3.5">Current age, retirement age, 401(k)/ISA savings, inflation</td>
                  <td className="p-3.5">Inflation-adjusted nest egg &amp; 4% safe withdrawal income</td>
                </tr>
                <tr className="hover:bg-slate-800/30">
                  <td className="p-3.5 font-semibold text-emerald-400">
                    <Link to="/financial/currency-converter" className="hover:underline">Currency Converter</Link>
                  </td>
                  <td className="p-3.5 font-mono text-xs">Target = Base Amount &times; (QuoteFX / BaseFX)</td>
                  <td className="p-3.5">Source currency (USD/GBP/EUR), target currency, amount</td>
                  <td className="p-3.5">Daily ECB reference conversion for major currencies</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Educational Methodology & Planning Section */}
        <section className="text-slate-300 space-y-10">
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 md:p-10 space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white">
              Navigating Debt Amortization, Compound Growth &amp; Purchasing Power
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              Sound household and commercial financial management rests on mastering the time value of money. Every dollar or pound borrowed or invested today carries an opportunity cost governed by periodic interest rates and compounding intervals. When you take out a 30-year fixed US mortgage or a 25-year UK repayment mortgage, the lender charges interest on the remaining unpaid principal balance every month. In the early years of a 30-year mortgage at 6.5% APR, over 75% of your monthly payment goes purely toward interest charges rather than building home equity. Running scenarios in our{' '}
              <Link to="/financial/mortgage-calculator" className="text-emerald-400 hover:underline font-semibold">
                Mortgage Calculator
              </Link>{' '}
              or{' '}
              <Link to="/financial/loan-calculator" className="text-emerald-400 hover:underline font-semibold">
                Loan Payment &amp; APR Calculator
              </Link>{' '}
              reveals how shortening your loan tenure or adding modest monthly principal prepayments collapses total interest costs.
            </p>
            <p className="text-base text-slate-300 leading-relaxed">
              On the asset side of your balance sheet, compounding works in your favor when investment earnings are continuously reinvested. Whether you deposit a lump sum into a US High-Yield Savings Account (HYSA) or UK Cash ISA modeled in our{' '}
              <Link to="/financial/compound-interest-calculator" className="text-emerald-400 hover:underline font-semibold">
                Compound Interest Calculator
              </Link>{' '}
              or automate monthly S&amp;P 500 or FTSE Global All-Cap index purchases using our{' '}
              <Link to="/financial/sip-calculator" className="text-emerald-400 hover:underline font-semibold">
                DCA &amp; SIP Investment Calculator
              </Link>
              , the growth curve steepens dramatically after years 10 through 20 as accumulated gains begin generating more annual return than your raw out-of-pocket contributions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-900/60 border border-slate-700/70 p-6 md:p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-emerald-400" /> Key Calculation Methodologies &amp; Assumptions
              </h3>
              <ul className="space-y-3 text-sm md:text-base text-slate-300 leading-relaxed list-disc list-inside">
                <li>
                  <strong>Reducing-Balance Formulas:</strong> Our mortgage and loan engines compute exact monthly principal-and-interest payments and total interest assuming standard monthly compounding, matching US Truth in Lending (Reg Z) and UK FCA Representative APR math.
                </li>
                <li>
                  <strong>Multi-Frequency Compounding:</strong> Compare daily (365/yr), monthly (12/yr), quarterly (4/yr), and annual (1/yr) compounding intervals to measure the exact divergence between nominal rate and effective US APY or UK AER.
                </li>
                <li>
                  <strong>Purchasing-Power Deflation:</strong> Long-term projections in our{' '}
                  <Link to="/financial/retirement-calculator" className="text-emerald-400 hover:underline font-semibold">
                    Retirement Calculator
                  </Link>{' '}
                  apply the Fisher equation to discount future nominal balances into real today&apos;s-dollar or today&apos;s-pound purchasing power.
                </li>
              </ul>
            </div>

            <div className="bg-slate-900/60 border border-slate-700/70 p-6 md:p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" /> Planning Limitations &amp; Real-World Variables
              </h3>
              <p className="text-sm md:text-base text-slate-300 leading-relaxed mb-3">
                Mathematical models provide deterministic projections based on fixed rate inputs. When making binding financial decisions, account for these real-world variables:
              </p>
              <ul className="space-y-2.5 text-sm md:text-base text-slate-300 leading-relaxed list-disc list-inside">
                <li>
                  <strong>Sequence-of-Returns Risk:</strong> Equity portfolios experience annual volatility rather than constant straight-line returns, which matters most during the first five years of retirement drawdowns.
                </li>
                <li>
                  <strong>Tax Drag &amp; Account Wrappers:</strong> Returns held inside tax-advantaged accounts (US 401(k), Roth IRA, or UK Stocks &amp; Shares ISA / SIPP) compound sheltered from annual dividend and capital gains taxes, whereas taxable brokerage accounts face annual tax drag.
                </li>
                <li>
                  <strong>Closing Costs &amp; Escrow Adjustments:</strong> Property taxes, homeowners insurance, and Private Mortgage Insurance (PMI) can add 20% to 35% on top of base mortgage principal and interest.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Companion In-Depth Financial Blog Guides */}
        <section className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 md:p-10">
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="w-6 h-6 text-emerald-400" />
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              In-Depth Financial Planning &amp; Amortization Guides
            </h2>
          </div>
          <p className="text-slate-300 text-sm md:text-base mb-6">
            Explore our complete library of published US and UK financial tutorials, worked amortization proofs, tax breakdowns, and wealth-building case studies:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {financialGuides.map((guide) => (
              <Link
                key={guide.path}
                to={guide.path}
                className="flex items-center justify-between p-3.5 rounded-xl bg-slate-800/50 border border-slate-700/60 hover:border-emerald-500/50 hover:bg-slate-800 transition-all group"
              >
                <span className="text-sm font-medium text-slate-200 group-hover:text-emerald-400 transition-colors pr-2">
                  {guide.title}
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all shrink-0" />
              </Link>
            ))}
          </div>
        </section>

        <Faq items={financialFaqs} />
      </div>
    </>
  );
};

export default FinancialCalculators;
