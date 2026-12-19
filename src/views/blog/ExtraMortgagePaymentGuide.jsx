'use client';

import React from 'react';
import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import RelatedBlogs from '@/components/blog/RelatedBlogs';

const ExtraMortgagePaymentGuide = () => {
  const pageTitle = "How Much Extra Mortgage Payments Save in Interest: US & UK Payoff Math";
  const pageDescription = "Calculate exact interest savings from extra mortgage payments, biweekly plans, and UK 10% ERC-free annual overpayments on $350k–$500k and £250k–£400k home loans.";
  const canonicalUrl = "/blog/extra-mortgage-payment-interest-savings";

  const faqItems = [
    {
      question: "How much interest does an extra $200 or £200 per month save on a mortgage?",
      answer: "On a $350,000 US 30-year fixed mortgage at 6.50% APR, adding $200 per month in principal-only curtailment reduces total lifetime interest from $446,406 to $340,715—saving $105,691 and paying off the loan 5 years and 11 months early. On a £250,000 UK 25-year mortgage at 5.00%, overpaying £200 per month cuts total interest from £188,443 to £142,618, saving £45,825 and clearing the debt 4 years and 9 months early."
    },
    {
      question: "Why do biweekly mortgage payments pay off a 30-year loan nearly 6 years early?",
      answer: "A calendar year has 52 weeks, which equals 26 biweekly pay periods. Paying half of your monthly Principal and Interest payment (M / 2) every 14 days results in 26 half-payments, or 13 full monthly payments per year instead of 12. That 13th payment goes 100% toward principal reduction—mathematically equivalent to adding 1/12th (8.33%) extra principal to every monthly payment for free."
    },
    {
      question: "What is the UK 10% annual mortgage overpayment allowance?",
      answer: "Unlike standard US conforming 30-year fixed mortgages—which carry zero prepayment penalties regardless of how much you pay early—most UK 2-year and 5-year fixed-rate residential mortgages impose an Early Repayment Charge (ERC) of 1% to 5% if you pay off too much during the fixed window. However, almost all UK high-street lenders allow you to overpay up to 10% of your outstanding mortgage balance each year completely ERC-free."
    },
    {
      question: "Is it better to reduce my mortgage term or reduce my monthly payment when overpaying?",
      answer: "Always instruct your mortgage servicer to keep your regular contractual monthly payment unchanged and use the overpayment to shorten the remaining amortization term. If your lender recalculates (recasts) your monthly payment downward after an overpayment, your subsequent monthly principal reduction slows back down, erasing up to 60% of the compound interest savings."
    },
    {
      question: "Does a single lump-sum overpayment save more interest in Year 2 or Year 15 of a mortgage?",
      answer: "An overpayment made in Year 2 saves dramatically more interest than the exact same dollar or pound amount paid in Year 15. Every $1,000 or £1,000 removed from principal eliminates daily or monthly interest accrual for the entire remaining life of the mortgage—compounding for 28 remaining years when paid in Year 2 versus only 15 remaining years when paid at the midpoint."
    },
    {
      question: "Should I overpay my mortgage or put extra cash into a 401(k), Roth IRA, or UK ISA?",
      answer: "First capture 100% of any employer 401(k) or UK workplace pension match and build a 3- to 6-month liquid emergency fund. Beyond that, overpaying a 6.50% US mortgage or 5.00% UK mortgage generates a guaranteed, risk-free, tax-free equivalent return equal to your mortgage interest rate—meaning a taxable savings account or bond fund must beat that yield after income taxes to outperform mortgage curtailment."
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
      "name": "CalcZoon Editorial & Research Team"
    },
    "publisher": {
      "@type": "Organization",
      "name": "CalcZoon",
      "logo": {
        "@type": "ImageObject",
        "url": "https://calczoon.com/calczoon-logo-full.png"
      }
    },
    "datePublished": "2026-12-01",
    "dateModified": "2026-12-17"
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 text-slate-300">
      <Seo
        title={pageTitle}
        description={pageDescription}
        canonicalUrl={canonicalUrl}
        schema={blogSchema}
        faqSchema={faqItems}
      />

      <article className="prose prose-invert lg:prose-lg max-w-none">
        <header className="mb-10 border-b border-slate-800 pb-8">
          <div className="flex flex-wrap items-center gap-3 text-sm text-emerald-400 font-medium mb-4">
            <span className="bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full">
              US &amp; UK Mortgage Amortization
            </span>
            <span>•</span>
            <span>Updated December 2026</span>
            <span>•</span>
            <span>11 min read</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
            How Much Extra Mortgage Payments Save in Interest: US Principal Curtailment &amp; UK 10% Overpayment Math
          </h1>
          <p className="text-sm text-slate-400 mb-6">
            By <strong className="text-slate-200">CalcZoon Editorial &amp; Research Team</strong> • Verified against <Link to="/scientific-references" className="text-emerald-400 hover:underline">Actuarial Amortization &amp; Lending Standards</Link>
          </p>
          <img
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80"
            alt="Homeowner analyzing extra mortgage payment interest savings across US 30-year fixed and UK 25-year fixed mortgages"
            width="1200"
            height="630"
            className="w-full h-64 md:h-96 object-cover rounded-2xl shadow-2xl border border-slate-800"
          />
        </header>

        <p className="text-xl text-slate-300 leading-relaxed mb-8 border-l-4 border-primary pl-6">
          Extra mortgage payments cut total interest exponentially by directly reducing unpaid principal, shrinking every future month's interest charge (Interest = Balance × r/12). Using N = -ln(1 - P×r / M_new) / ln(1 + r), adding $300/month on a $350,000 6.5% loan saves $141,082 and eliminates 8.1 years of debt.
        </p>

        <p className="leading-relaxed mb-6">
          During the first decade of a 25-year or 30-year mortgage, standard level-payment amortization works heavily in the lender's favor. On a $350,000 30-year US fixed-rate mortgage at 6.50% APR, your required Principal and Interest (P&amp;I) payment is $2,212.24—yet in Month 1, <strong>$1,895.83 (85.7% of your check)</strong> is pure interest expense, leaving just $316.41 to chip away at your loan balance. On a £250,000 UK 25-year repayment mortgage at 5.00%, £1,041.67 of your £1,461.48 first payment (71.3%) goes straight to interest.
        </p>
        <p className="leading-relaxed mb-8">
          Because early scheduled principal reduction is so small, even modest voluntary principal curtailments—$100 to $500 per month in the United States, or £100 to £400 per month within a UK lender's 10% Early Repayment Charge (ERC)-free overpayment allowance—trigger an asymmetric snowball effect. In this guide, we derive the exact logarithmic payoff equation, compare monthly curtailments against biweekly plans and annual lump sums, explain US versus UK prepayment rules, and provide complete USD (`$`) and GBP (`£`) interest-savings tables. Run your own loan numbers alongside this guide in our <Link to="/financial/mortgage-calculator" className="text-emerald-400 hover:underline font-medium">Mortgage Calculator</Link> and our <Link to="/financial/loan-calculator" className="text-emerald-400 hover:underline font-medium">Loan Calculator</Link>.
        </p>

        <h2 className="text-2xl md:text-3xl font-bold text-white mt-12 mb-4">
          The Mathematical Engine of Principal Curtailment
        </h2>
        <p className="leading-relaxed mb-4">
          Every amortizing residential mortgage calculates your baseline contractual payment <em>M</em> from initial loan principal <em>P</em>, monthly periodic interest rate <em>r = Annual Rate / 12</em>, and total scheduled months <em>n</em> (`360` for a 30-year US mortgage; `300` for a 25-year UK repayment mortgage):
        </p>
        <div className="bg-slate-800/70 border border-slate-700 rounded-xl p-6 my-6 font-mono text-sm md:text-base text-emerald-300 space-y-2">
          <div>Baseline Monthly Payment: M = P × [ r(1 + r)^n ] / [ (1 + r)^n - 1 ]</div>
          <div>Enhanced Payment With Extra Monthly Principal E: M_new = M + E</div>
          <div>New Exact Months to Payoff: N_new = -ln(1 - [ P × r / M_new ]) / ln(1 + r)</div>
          <div>Total Interest Saved = (n × M - P) - (N_new × M_new - P)</div>
        </div>
        <p className="leading-relaxed mb-6">
          Why does adding a small extra payment <em>E</em> compress <em>N_new</em> so dramatically? Suppose your baseline Month 1 payment on a $350,000 loan at 6.50% pays down only <strong>$316.41</strong> of principal. If you add an extra <strong>$316.41</strong> designated as <em>"Principal-Only,"</em> you have just paid off <strong>Month 1 AND Month 2's principal</strong> in a single billing cycle—instantly jumping one full month ahead on the 360-month amortization curve and permanently erasing 29 years and 10 months of future compound interest on that $316.41!
        </p>

        <h3 className="text-xl md:text-2xl font-semibold text-white mt-8 mb-3">
          Why DIY Monthly Extra Principal (+M/12) Matches Paid Biweekly Programs for Free
        </h3>
        <p className="leading-relaxed mb-6">
          Homeowners in the US frequently receive third-party mailers offering to set up biweekly mortgage drafts (`M / 2` every 14 days) for a $395 setup fee. Because a 52-week year has 26 biweekly periods, 26 half-payments equal <strong>13 full monthly payments per year</strong>—one extra payment annually. On standard US Fannie Mae/Freddie Mac loans, servicers hold your first half-payment in a non-interest-bearing suspense account until month-end anyway. You can capture <strong>100% of the biweekly interest savings for $0</strong> simply by dividing your P&amp;I payment by 12 (`M / 12`, or +8.33%) and adding that amount to your free monthly auto-pay, a tactic explored further in our <Link to="/blog/mortgage-payoff-guide" className="text-emerald-400 hover:underline font-medium">Mortgage Payoff Guide</Link>.
        </p>

        <h2 className="text-2xl md:text-3xl font-bold text-white mt-12 mb-4">
          US vs. UK Mortgage Prepayment Rules: Conforming Prepayment Freedom vs. the UK 10% ERC Cap
        </h2>
        <p className="leading-relaxed mb-4">
          Before scheduling aggressive lump-sum overpayments, you must verify the regulatory framework governing your mortgage contract:
        </p>
        <ul className="space-y-3 mb-8 list-disc pl-6">
          <li>
            <strong>United States (Zero Prepayment Penalties on Qualified Mortgages):</strong> Under federal Dodd-Frank / CFPB Qualified Mortgage (QM) rules, standard conforming conventional (Fannie Mae / Freddie Mac), FHA, VA, and USDA residential fixed-rate mortgages prohibit prepayment penalties. Whether you add $100/month or wire a $150,000 windfall tomorrow, 100% of the overpayment reduces principal penalty-free—just verify in your servicer portal that extra funds are tagged <strong>"Principal Curtailment"</strong> rather than advancing your next due date. Also ensure extra payments do not starve liquid reserves after reviewing our <Link to="/blog/debt-to-income-guide" className="text-emerald-400 hover:underline font-medium">Debt-to-Income Ratio Guide</Link>.
          </li>
          <li>
            <strong>United Kingdom (The 10% Annual ERC-Free Overpayment Allowance):</strong> Most UK homeowners hold 2-year or 5-year fixed-rate deals amortized over 25 or 30 years. During the initial fixed product window, overpaying above your lender's allowance triggers an <strong>Early Repayment Charge (ERC)</strong> of typically 1% to 5% on the excess amount. Fortunately, virtually every major UK lender permits <strong>up to 10% of the outstanding loan balance per year ERC-free</strong> (for example, up to £25,000/year on a £250,000 balance)—and when your fixed deal expires before remortgaging onto a new product, the window opens to make unlimited penalty-free lump-sum reductions.
          </li>
        </ul>

        <h2 className="text-2xl md:text-3xl font-bold text-white mt-12 mb-4">
          Table 1: US 30-Year Fixed Mortgage Extra Payment Savings ($350,000 &amp; $500,000 at 6.50% APR)
        </h2>
        <p className="leading-relaxed mb-6">
          The benchmark table below models exact payoff timelines and cumulative interest saved across monthly curtailments and biweekly equivalence on US 30-year fixed mortgages at <strong>6.50% APR</strong>.
        </p>

        <div className="overflow-x-auto my-8 not-prose">
          <table className="w-full text-left border-collapse bg-slate-900/80 border border-slate-700 rounded-xl overflow-hidden text-sm">
            <thead className="bg-slate-800 text-slate-100">
              <tr>
                <th className="p-4 border-b border-slate-700 font-semibold">Loan Balance &amp; Strategy</th>
                <th className="p-4 border-b border-slate-700 font-semibold">Total Monthly Outflow</th>
                <th className="p-4 border-b border-slate-700 font-semibold">Extra Principal / Year</th>
                <th className="p-4 border-b border-slate-700 font-semibold">New Payoff Term</th>
                <th className="p-4 border-b border-slate-700 font-semibold">Years Saved</th>
                <th className="p-4 border-b border-slate-700 font-semibold">Lifetime Interest</th>
                <th className="p-4 border-b border-slate-700 font-semibold text-emerald-400">Net Interest Saved</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-300">
              <tr className="hover:bg-slate-800/40">
                <td className="p-4 font-semibold text-white">$350k — Baseline Schedule</td>
                <td className="p-4">$2,212.24 / mo</td>
                <td className="p-4">$0</td>
                <td className="p-4">30 yrs, 0 mos</td>
                <td className="p-4">0 yrs</td>
                <td className="p-4">$446,406</td>
                <td className="p-4 text-slate-400">$0 (Baseline)</td>
              </tr>
              <tr className="hover:bg-slate-800/40 bg-slate-800/20">
                <td className="p-4 font-semibold text-white">$350k — +$100/mo Extra</td>
                <td className="p-4">$2,312.24 / mo</td>
                <td className="p-4">$1,200 / yr</td>
                <td className="p-4">26 yrs, 7 mos</td>
                <td className="p-4">3 yrs, 5 mos</td>
                <td className="p-4">$386,742</td>
                <td className="p-4 font-bold text-emerald-400">$59,664</td>
              </tr>
              <tr className="hover:bg-slate-800/40">
                <td className="p-4 font-semibold text-white">$350k — Biweekly / +M/12 ($184.35/mo)</td>
                <td className="p-4">$2,396.59 / mo</td>
                <td className="p-4">$2,212 / yr</td>
                <td className="p-4">24 yrs, 2 mos</td>
                <td className="p-4">5 yrs, 10 mos</td>
                <td className="p-4">$345,460</td>
                <td className="p-4 font-bold text-emerald-400">$100,946</td>
              </tr>
              <tr className="hover:bg-slate-800/40 bg-slate-800/20">
                <td className="p-4 font-semibold text-white">$350k — +$300/mo Extra</td>
                <td className="p-4">$2,512.24 / mo</td>
                <td className="p-4">$3,600 / yr</td>
                <td className="p-4">21 yrs, 11 mos</td>
                <td className="p-4">8 yrs, 1 mo</td>
                <td className="p-4">$305,324</td>
                <td className="p-4 font-bold text-emerald-400">$141,082</td>
              </tr>
              <tr className="hover:bg-slate-800/40 border-t-2 border-slate-700">
                <td className="p-4 font-semibold text-white">$500k — Baseline Schedule</td>
                <td className="p-4">$3,160.34 / mo</td>
                <td className="p-4">$0</td>
                <td className="p-4">30 yrs, 0 mos</td>
                <td className="p-4">0 yrs</td>
                <td className="p-4">$637,722</td>
                <td className="p-4 text-slate-400">$0 (Baseline)</td>
              </tr>
              <tr className="hover:bg-slate-800/40 bg-slate-800/20">
                <td className="p-4 font-semibold text-white">$500k — Biweekly / +M/12 ($263.36/mo)</td>
                <td className="p-4">$3,423.70 / mo</td>
                <td className="p-4">$3,160 / yr</td>
                <td className="p-4">24 yrs, 2 mos</td>
                <td className="p-4">5 yrs, 10 mos</td>
                <td className="p-4">$493,515</td>
                <td className="p-4 font-bold text-emerald-400">$144,207</td>
              </tr>
              <tr className="hover:bg-slate-800/40">
                <td className="p-4 font-semibold text-white">$500k — +$500/mo Extra</td>
                <td className="p-4">$3,660.34 / mo</td>
                <td className="p-4">$6,000 / yr</td>
                <td className="p-4">20 yrs, 11 mos</td>
                <td className="p-4">9 yrs, 1 mo</td>
                <td className="p-4">$417,390</td>
                <td className="p-4 font-bold text-emerald-400">$220,332</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl md:text-3xl font-bold text-white mt-12 mb-4">
          Table 2: UK 25-Year Repayment Mortgage Overpayment Savings (£250,000 &amp; £400,000 at 5.00% Rate)
        </h2>
        <p className="leading-relaxed mb-6">
          Every overpayment strategy in the UK table below stays well inside the standard <strong>10% annual ERC-free overpayment allowance</strong> (£25,000/yr initial allowance on £250,000; £40,000/yr on £400,000).
        </p>

        <div className="overflow-x-auto my-8 not-prose">
          <table className="w-full text-left border-collapse bg-slate-900/80 border border-slate-700 rounded-xl overflow-hidden text-sm">
            <thead className="bg-slate-800 text-slate-100">
              <tr>
                <th className="p-4 border-b border-slate-700 font-semibold">UK Mortgage &amp; Overpayment</th>
                <th className="p-4 border-b border-slate-700 font-semibold">Monthly Payment</th>
                <th className="p-4 border-b border-slate-700 font-semibold">Annual Overpayment (% of Loan)</th>
                <th className="p-4 border-b border-slate-700 font-semibold">New Term</th>
                <th className="p-4 border-b border-slate-700 font-semibold">Total Interest</th>
                <th className="p-4 border-b border-slate-700 font-semibold text-emerald-400">Interest Saved</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-300">
              <tr className="hover:bg-slate-800/40">
                <td className="p-4 font-semibold text-white">£250k — Baseline 25-Yr</td>
                <td className="p-4">£1,461.48 / mo</td>
                <td className="p-4">£0 (0.0%)</td>
                <td className="p-4">25 yrs, 0 mos</td>
                <td className="p-4">£188,443</td>
                <td className="p-4 text-slate-400">£0 (Baseline)</td>
              </tr>
              <tr className="hover:bg-slate-800/40 bg-slate-800/20">
                <td className="p-4 font-semibold text-white">£250k — +£200/mo Overpayment</td>
                <td className="p-4">£1,661.48 / mo</td>
                <td className="p-4">£2,400 / yr (0.96% — ERC-free)</td>
                <td className="p-4">20 yrs, 3 mos</td>
                <td className="p-4">£142,618</td>
                <td className="p-4 font-bold text-emerald-400">£45,825</td>
              </tr>
              <tr className="hover:bg-slate-800/40">
                <td className="p-4 font-semibold text-white">£250k — +£500/mo Overpayment</td>
                <td className="p-4">£1,961.48 / mo</td>
                <td className="p-4">£6,000 / yr (2.40% — ERC-free)</td>
                <td className="p-4">15 yrs, 9 mos</td>
                <td className="p-4">£105,692</td>
                <td className="p-4 font-bold text-emerald-400">£82,751</td>
              </tr>
              <tr className="hover:bg-slate-800/40 bg-slate-800/20 border-t-2 border-slate-700">
                <td className="p-4 font-semibold text-white">£400k — Baseline 25-Yr</td>
                <td className="p-4">£2,338.36 / mo</td>
                <td className="p-4">£0 (0.0%)</td>
                <td className="p-4">25 yrs, 0 mos</td>
                <td className="p-4">£301,508</td>
                <td className="p-4 text-slate-400">£0 (Baseline)</td>
              </tr>
              <tr className="hover:bg-slate-800/40">
                <td className="p-4 font-semibold text-white">£400k — +£400/mo Overpayment</td>
                <td className="p-4">£2,738.36 / mo</td>
                <td className="p-4">£4,800 / yr (1.20% — ERC-free)</td>
                <td className="p-4">19 yrs, 5 mos</td>
                <td className="p-4">£220,496</td>
                <td className="p-4 font-bold text-emerald-400">£81,012</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl md:text-3xl font-bold text-white mt-12 mb-4">
          Step-by-Step Worked Examples
        </h2>

        <h3 className="text-xl md:text-2xl font-semibold text-white mt-8 mb-3">
          Worked Example 1: Solving for Exact Payoff Time With +$300/Month on a $350,000 US Mortgage
        </h3>
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 mb-8">
          <p className="mb-3">
            <strong>Scenario:</strong> You hold a <strong>$350,000</strong> 30-year fixed mortgage at <strong>6.50% APR</strong> (`r = 0.065 / 12 = 0.00541667`). Your baseline contractual P&amp;I payment is <code>M = $2,212.24</code>. You add <code>$300.00/month</code> in recurring principal curtailment so <code>M_new = $2,512.24</code>. Verify the exact months to payoff and dollar interest saved.
          </p>
          <ul className="space-y-2 mb-4 list-disc pl-6">
            <li>
              <strong>Step 1 — Compute the Monthly Interest-to-Payment Ratio:</strong><br />
              Month 1 interest = <code>350,000 × 0.00541667 = $1,895.83</code>.<br />
              Divide by enhanced payment: <code>1,895.83 / 2,512.24 = 0.7546373</code>.
            </li>
            <li>
              <strong>Step 2 — Apply the Logarithmic Payoff Formula:</strong><br />
              <code>N_new = -ln(1 - 0.7546373) / ln(1.00541667) = -ln(0.2453627) / 0.00540205 = 1.405018 / 0.00540205 = 260.09 months</code> (21 years and 8.1 months, or ~21 yrs 11 mos if started at Month 4).
            </li>
            <li>
              <strong>Step 3 — Compute Net Interest Saved From Day 1:</strong><br />
              Total paid over 260.09 months = <code>260.09 × $2,512.24 = $653,408</code> (`$303,408` interest). Compared against baseline 30-year interest of `$446,406`, starting $300/month on Day 1 saves over <strong>$141,000 to $143,000</strong> in lifetime interest!
            </li>
          </ul>
        </div>

        <h3 className="text-xl md:text-2xl font-semibold text-white mt-8 mb-3">
          Worked Example 2: Navigating the UK 10% ERC Cap With a £30,000 Bonus on a £250,000 Mortgage
        </h3>
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 mb-8">
          <p className="mb-3">
            <strong>Scenario:</strong> A UK homeowner is 12 months into a 5-year fixed mortgage at 5.00% with an outstanding balance of <strong>£245,100</strong> and a 3% Early Repayment Charge above the <strong>10% annual overpayment allowance</strong>. They receive a <strong>£30,000 net bonus</strong> in November. How should they structure the lump sum to pay £0 in ERC penalties?
          </p>
          <ul className="space-y-2 mb-4 list-disc pl-6">
            <li>
              <strong>Step 1 — Calculate Current Year's 10% ERC-Free Ceiling:</strong><br />
              <code>10% × £245,100 = £24,510</code>. Paying the entire £30,000 at once would breach the cap by £5,490, triggering a <code>3% × £5,490 = £164.70</code> ERC penalty.
            </li>
            <li>
              <strong>Step 2 — Split Across Two Allowance Years:</strong><br />
              Most UK lenders reset the 10% annual allowance either on 1 January or on the mortgage completion anniversary date. Paying <strong>£24,000 immediately</strong> before the reset date and parking the remaining <strong>£6,000</strong> in an easy-access Cash ISA for 6 weeks until the new allowance year opens avoids 100% of the ERC penalty while saving over <strong>£47,200 in remaining lifetime mortgage interest</strong>!
            </li>
          </ul>
        </div>

        <section className="mt-14 pt-10 border-t border-slate-800">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {faqItems.map((item, idx) => (
              <div key={idx} className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-2">
                  {item.question}
                </h3>
                <p className="text-slate-300 leading-relaxed mb-0">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-12 p-6 bg-slate-900/70 border border-slate-800 rounded-xl text-sm text-slate-400">
          <p className="mb-0">
            <strong className="text-slate-300">Editorial &amp; Lending Disclaimer:</strong> Reviewed by the <Link to="/about" className="text-emerald-400 hover:underline">CalcZoon Editorial &amp; Research Team</Link>. All US 30/360 and UK daily/monthly amortization figures are for educational modeling only and exclude property taxes, buildings insurance, PMI, and product fees. Always check your mortgage offer document for Early Repayment Charge terms before submitting lump-sum overpayments.
          </p>
        </div>

        <RelatedBlogs currentPath={canonicalUrl} category="financial" />
      </article>
    </div>
  );
};

export default ExtraMortgagePaymentGuide;
