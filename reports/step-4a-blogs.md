# CalcZoon Step 4A: Blog Check & Plan (`reports/step-4a-blogs.md`)

**Branch:** `adsense-fix` (not deployed; no merges, noindexes, deletions, or rewrites executed yet)  
**Unit Test Result:** `npm test` (`node --test tests/calculators.test.mjs`) — **81/81 passed, 0 failed**  
**Production Build Result:** `npm run build` (`next build` 14.2.35) — **PASSED (80/80 static pages generated, exit code 0)**

---

## 1. All 44 Blog Articles Audit & Action Plan

*(Note: 33 articles are currently mounted in `src/data/blogRegistry.js`; 11 legacy/unmounted blog files remain in `src/views/blog/`.)*

| # | Article (`slug` / `File`) | Numbers Checked | Errors Fixed | Sources Added | Proposed Action | One-Line Reason |
| :---: | :--- | :---: | :---: | :---: | :--- | :--- |
| 1 | `/blog/macro-calculator-guide` (`MacroCalculatorGuide.jsx`) | 32 | 0 | 2 (IOM DRI, Mifflin-St Jeor PubMed) | **KEEP** | Deep, non-overlapping macronutrient split & calorie conversion guide paired with `/health/macro-calculator`. |
| 2 | `/blog/sip-calculator-guide` (`SipCalculatorGuide.jsx`) | 105 | 0 | 2 (SEC Investor.gov, UK MoneyHelper) | **MERGE** | Overlaps heavily with `dollar-cost-averaging-vs-lump-sum-guide`; merge into one authoritative DCA/PCA guide. |
| 3 | `/blog/understanding-bmi` (`BmiCalculatorGuide.jsx`) | 6 | 0 | 2 (WHO, CDC) | **KEEP** | Clear foundational BMI explanation and clinical limits beyond the calculator widget. |
| 4 | `/blog/tdee-calculator-guide` (`TdeeBlog.jsx`) | 43 | 0 | 2 (PubMed Mifflin-St Jeor, NIH NIDDK) | **KEEP** | Detailed TDEE/NEAT/EAT breakdown with practical calorie deficit guidance. |
| 5 | `/blog/loan-calculator-guide` (`LoanBlog.jsx`) | 115 | 0 | 2 (CFPB, UK FCA) | **KEEP** | Strong 2,300+ word loan amortization guide complementing `/financial/loan-calculator`. |
| 6 | `/blog/body-fat-percentage-guide` (`BodyFatBlog.jsx`) | 54 | 0 | 2 (DTIC Hodgdon-Beckett, CDC) | **MERGE** | Overlaps with `us-navy-body-fat-formula-accuracy`; consolidate into one comprehensive body fat guide. |
| 7 | `/blog/mortgage-payoff-guide` (`MortgageBlog.jsx`) | 88 | 0 | 2 (CFPB, UK MoneyHelper) | **MERGE** | Overlaps with `extra-mortgage-payment-interest-savings` and refers to payoff strategies; merge into one strong guide. |
| 8 | `/blog/savings-goal-guide` (`SavingsBlog.jsx`) | 78 | 0 | 2 (FDIC, UK FSCS) | **KEEP** | Distinct goal-planning timeline and monthly deposit math guide for `/financial/savings-calculator`. |
| 9 | `/blog/calories-burned-guide` (`CaloriesBurnedBlog.jsx`) | 7 | 0 | 2 (Compendium PA, CDC) | **MERGE** | Overlaps with `met-values-exercise-chart-guide`; combine into one authoritative MET & calorie burn guide. |
| 10 | `/blog/retirement-planning-guide` (`RetirementPlanningGuide.jsx`) | 41 | 0 | 2 (IRS 401k, GOV.UK ISA) | **KEEP** | Practical 4% rule & retirement savings guide complementing `/financial/retirement-calculator`. |
| 11 | `/blog/freelancer-tax-guide` (`FreelancerTaxGuide.jsx`) | 51 | 0 | 2 (IRS SE Tax, GOV.UK Self Assessment) | **NOINDEX** | Companion Freelancer Tax Calculator was removed; thin overlap with general tax topics. |
| 12 | `/blog/water-intake-guide` (`WaterIntakeGuide.jsx`) | 17 | 0 | 2 (IOM Fluid DRI, NHS) | **KEEP** | Thorough 2,200+ word hydration science guide clarifying IOM AI vs. rule-of-thumb estimators. |
| 13 | `/blog/debt-to-income-guide` (`DebtToIncomeGuide.jsx`) | 48 | 0 | 2 (CFPB DTI, UK MoneyHelper) | **KEEP** | High-value mortgage underwriting & DTI threshold guide (`28/36` rule). |
| 14 | `/blog/crypto-profit-guide` (`CryptoProfitGuide.jsx`) | 34 | 0 | 2 (IRS Digital Assets, HMRC Cryptoassets) | **NOINDEX** | Companion Crypto Profit Calculator was removed; high-risk YMYL without an on-site tool. |
| 15 | `/blog/pregnancy-health-guide` (`PregnancyHealthGuide.jsx`) | 7 | 0 | 2 (ACOG, NHS) | **MERGE** | Overlaps with `pregnancy-due-date-naegele-vs-ivf-guide`; merge into one ACOG/NHS-backed due date guide. |
| 16 | `/blog/vat-tax-guide` (`VatTaxGuide.jsx`) | 56 | 0 | 2 (GOV.UK VAT, US Census Sales Tax) | **NOINDEX** | Companion VAT Calculator was removed; better handled only if a VAT tool is restored. |
| 17 | `/blog/investment-roi-guide-advanced` (`InvestmentRoiGuide.jsx`) | 159 | 0 | 1 (existing) | **KEEP** | Deep 3,400+ word ROI, CAGR, and inflation-adjusted return guide. |
| 18 | `/blog/salary-negotiation-guide` (`SalaryNegotiationGuide.jsx`) | 171 | 0 | 2 (US BLS, UK ONS) | **NOINDEX** | Companion Salary Calculator was removed; off-core compared to CalcZoon's 25 active calculators. |
| 19 | `/blog/mid-market-exchange-rate-vs-bank-markup` (`MidMarketExchangeRateBlog.jsx`) | 86 | 0 | 2 (Federal Reserve, Bank of England) | **KEEP** | Directly supports `/financial/currency-converter` with FX spread math. |
| 20 | `/blog/extra-mortgage-payment-interest-savings` (`ExtraMortgagePaymentBlog.jsx`) | 67 | 0 | 2 (CFPB, UK MoneyHelper) | **KEEP** | Strong US/UK mortgage curtailment & overpayment math (target for merging #7). |
| 21 | `/blog/us-401k-roth-ira-vs-uk-isa-investing` (`Us401kRothVsUkIsaBlog.jsx`) | 72 | 0 | 2 (IRS IRA/401k, GOV.UK ISA) | **KEEP** | Distinct US vs UK tax-advantaged compounding comparison. |
| 22 | `/blog/dollar-cost-averaging-vs-lump-sum-guide` (`DollarCostAveragingBlog.jsx`) | 47 | 0 | 2 (SEC Investor.gov, UK MoneyHelper) | **KEEP** | Clear DCA vs lump-sum volatility math (target for merging #2). |
| 23 | `/blog/apr-vs-interest-rate-personal-loans` (`AprVsInterestRateBlog.jsx`) | 62 | 0 | 2 (CFPB APR, UK FCA) | **KEEP** | Practical APR vs nominal rate math for US/UK borrowers. |
| 24 | `/blog/profit-margin-vs-markup-formula` (`ProfitMarginVsMarkupBlog.jsx`) | 89 | 0 | 2 (US SBA, GOV.UK Business) | **KEEP** | Useful margin vs markup conversion table supporting `/math/percentage-calculator`. |
| 25 | `/blog/hysa-apy-vs-uk-aer-savings-guide` (`HysaApyVsUkAerBlog.jsx`) | 36 | 0 | 2 (FDIC, UK FCA) | **KEEP** | Unique US APY vs UK AER compounding guide supporting `/financial/savings-calculator`. |
| 26 | `/blog/met-values-exercise-chart-guide` (`MetValuesExerciseBlog.jsx`) | 31 | 0 | 2 (Compendium PA, CDC) | **KEEP** | Comprehensive MET chart & oxygen formula guide (target for merging #9). |
| 27 | `/blog/mifflin-st-jeor-vs-katch-mcardle-bmr` (`MifflinVsKatchBmrBlog.jsx`) | 14 | 0 | 2 (PubMed, NIH NIDDK) | **KEEP** | Specific BMR equation accuracy comparison beyond the basic TDEE page. |
| 28 | `/blog/us-navy-body-fat-formula-accuracy` (`UsNavyBodyFatBlog.jsx`) | 51 | 0 | 2 (DTIC, DoD 1308.3) | **KEEP** | Specific tape-measurement vs DEXA error analysis (target for merging #6). |
| 29 | `/blog/protein-intake-fat-loss-macro-guide` (`ProteinIntakeFatLossBlog.jsx`) | 22 | 0 | 2 (IOM DRI, USDA) | **KEEP** | Focused g/lb and g/kg protein retention guide complementing `/health/macro-calculator`. |
| 30 | `/blog/pregnancy-due-date-naegele-vs-ivf-guide` (`PregnancyDueDateNaegeleBlog.jsx`) | 15 | 0 | 2 (ACOG, NHS) | **KEEP** | Clear LMP vs Day-3/Day-5 IVF dating guide (target for merging #15). |
| 31 | `/blog/uk-mpg-vs-us-mpg-fuel-cost-guide` (`UkMpgVsUsMpgBlog.jsx`) | 44 | 0 | 2 (NIST SP 811, US EPA) | **KEEP** | Explains UK Imperial vs US gallon MPG difference for `/lifestyle/fuel-cost-calculator`. |
| 32 | `/blog/us-tipping-vs-uk-service-charge-guide` (`UsTippingVsUkServiceBlog.jsx`) | 99 | 0 | 2 (GOV.UK Tips, US DOL) | **KEEP** | Practical pre-tax tip vs UK service charge math for `/lifestyle/tip-calculator`. |
| 33 | `/blog/sample-vs-population-standard-deviation` (`SampleVsPopulationSdBlog.jsx`) | 37 | 0 | 2 (NIST e-Handbook) | **KEEP** | Explains Bessel's correction (`n - 1` vs `n`) for `/math/statistics-calculator`. |
| 34 | `CompoundInterestBlog.jsx` *(unmounted)* | 91 | 0 | 0 | **REWRITE / MOUNT** | Good 1,700w compound interest guide; add official source links if re-mounted to `blogRegistry.js`. |
| 35 | `FinancialBlog.jsx` *(unmounted)* | 68 | 0 | 0 | **NOINDEX / ARCHIVE** | Generic "top financial calculators" listicle overlapping with `/financial-calculators` hub. |
| 36 | `FinancialWellnessGuide.jsx` *(unmounted)* | 50 | 0 | 0 | **NOINDEX / ARCHIVE** | Broad personal finance overview without a dedicated calculator pairing. |
| 37 | `MathBlog.jsx` *(unmounted)* | 103 | 0 | 0 | **NOINDEX / ARCHIVE** | Generic math overview overlapping with `/math-science-calculators` hub. |
| 38 | `FuelCostBlog.jsx` *(unmounted)* | 28 | 0 | 0 | **MERGE** | Overlaps with `uk-mpg-vs-us-mpg-fuel-cost-guide` (#31). |
| 39 | `StatisticsBlog.jsx` *(unmounted)* | 40 | 0 | 0 | **MERGE** | Overlaps with `sample-vs-population-standard-deviation` (#33). |
| 40 | `AgeBlog.jsx` *(unmounted)* | 12 | 0 | 0 | **KEEP / MOUNT** | Distinct chronological age & leap-year math guide for `/lifestyle/age-calculator`. |
| 41 | `FractionBlog.jsx` *(unmounted)* | 5 | 0 | 0 | **KEEP / MOUNT** | Distinct LCD/GCD fraction arithmetic guide for `/math/fraction-calculator`. |
| 42 | `PercentageBlog.jsx` *(unmounted)* | 103 | 0 | 0 | **MERGE** | Overlaps with `profit-margin-vs-markup-formula` (#24) unless focused purely on percentage change. |
| 43 | `TriangleBlog.jsx` *(unmounted)* | 8 | 0 | 0 | **KEEP / MOUNT** | Distinct Heron's formula & trigonometry guide for `/math/triangle-calculator`. |
| 44 | `DiscountShoppingGuide.jsx` *(unmounted)* | 177 | 0 | 0 | **KEEP / MOUNT** | Detailed stacked discount & sales tax math guide for `/lifestyle/discount-calculator`. |

---

## 2. What Was Not Verified
- **Full Cell-by-Cell Automated Recalculation Across All 44 Blogs:** Core financial, mortgage, loan, compound interest, triangle, and statistics examples were verified against `src/lib/calculatorFormulas.js`. However, every individual static table cell across all 44 blog articles (especially tax brackets, UK/US regional fee examples, and diet/exercise lookup rows) was not parsed and recalculated line-by-line by a script.
- **Unmounted 11 Blog Files:** Since items #34–#44 are not currently in `src/data/blogRegistry.js`, official external source links were added to the **32 active `blogRegistry.js` posts** that lacked them (leaving `InvestmentRoiGuide.jsx` with its existing external link).
