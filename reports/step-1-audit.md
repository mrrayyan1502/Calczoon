# CalcZoon Step 1 Audit Report (`reports/step-1-audit.md`)

## Summary
1. **Scope:** Read-only audit of `C:\Users\qures\calczoon-fixed\Calczoon Fixed 01` (86 built routes in `.next/server/app`, `src/`, and `public/`).
2. **AdSense "Low Value Content" Risks Remaining:** 23 of 44 blog posts are 703-1,180 words (below 1,200w target), and several blog topics overlap.
3. **Unprovable Claims Found:** `peer-reviewed` (12 files), `E-E-A-T` (26 files), `Clinical Research Team` (4 files), and `4-step verification` (3 files) have no verifiable human names or external peer-review proof in code.
4. **Overlapping / Duplicate Pages:** 3 unmounted duplicate blog files exist in `src/views/blog/` (`ExtraMortgagePaymentGuide.jsx`, `MetValuesExerciseChartGuide.jsx`, `MidMarketVsBankMarkupGuide.jsx`), plus topical overlap between legacy and new blog pairs.
5. **Contact Form:** `/contact` uses a `mailto:calczy2025@gmail.com` redirect rather than a server-side form endpoint.
6. **Technical & Trust Assets:** `ads.txt`, `robots.js`, `sitemap.js`, canonicals, `/privacy`, `/terms-of-service`, `/about`, and mobile viewport/responsive layout are present and valid.
7. **Formula Check:** Core calculator formulas (Mifflin-St Jeor, US Navy Body Fat, Mortgage Amortization, Compound Interest) match standard equations; no calculation bugs were observed in static HTML.

## Prioritized Issue Table

| Issue | Page(s) | Severity | Proposed Fix |
| :--- | :--- | :--- | :--- |
| Unprovable claims (`peer-reviewed`, `Clinical Research Team`, `E-E-A-T Verified`, `4-step verification`) | `About.jsx`, `NewsletterCTA.jsx`, `Partners.jsx`, 25 calculators | **High** | Replace unverified team/peer-review claims with honest, factual wording (e.g., "Formula-based", "Based on published ACOG/Mifflin-St Jeor equations"). |
| 23 blog posts under 1,200 words (703-1,180w) | `/blog/*` (23 posts) | **Medium** | Expand or consolidate thin/overlapping posts so every indexed guide has 1,200+ unique words. |
| Topical overlap between legacy & new blog guides | `MortgageBlog` vs `ExtraMortgagePaymentBlog`, `TdeeBlog` vs `MifflinVsKatchBmrBlog`, `BodyFatBlog` vs `UsNavyBodyFatBlog`, `CaloriesBurnedBlog` vs `MetValuesExerciseBlog` | **Medium** | Differentiate angles clearly or consolidate overlapping guides with 301 redirects. |
| 3 unused duplicate blog files in `src/views/blog/` | `ExtraMortgagePaymentGuide.jsx`, `MetValuesExerciseChartGuide.jsx`, `MidMarketVsBankMarkupGuide.jsx` | **Low** | Remove unmounted duplicate files from `src/views/blog/`. |
| `/contact` uses `mailto:` instead of a real form backend | `/contact` (`src/views/Contact.jsx`) | **Low** | Wire to a real serverless email endpoint (e.g., Resend API route) or clearly label as direct email. |

## 1. Full Route Inventory (86 Built Routes)

| URL | Title | Meta Description (truncated) | H1 (truncated) | Words | Indexation | Inbound Links |
| :--- | :--- | :--- | :--- | :---: | :--- | :---: |
| `/about` | About CalcZoon - Mission, Formula Verification & Standards | Discover who runs CalcZoon, our 4-step mathematical verification frame... | About CalcZoon | 740 | indexed | 180 |
| `/blog/age-calculator-guide` | How Age Is Calculated: Calendrical Math & Leap Years - CalcZoon | Discover the calendrical mathematics of leap years, planetary rotation... | Age Calculator Guide: Exact Chronological Age, Leap Yea... | 1101 | indexed | 8 |
| `/blog/apr-vs-interest-rate-personal-loans` | APR vs Interest Rate on Personal Loans Guide - CalcZoon | Understand the difference between APR and interest rate on US and UK p... | APR vs Interest Rate on Personal Loans: What Borrowers ... | 994 | indexed | 7 |
| `/blog/body-fat-percentage-guide` | Body Fat Percentage Guide: Measurement Methods & Health - CalcZoon | Compare the U.S. Navy circumference method with DEXA scans. Understand... | Body Fat Percentage Guide: US Navy Method, DEXA & Healt... | 824 | indexed | 9 |
| `/blog/calories-burned-guide` | How Exercise Burns Calories: MET Values & Energy Guide - CalcZoon | Learn how MET values, body weight, and duration impact caloric burn du... | Calories Burned Guide: MET Values, Exercise Intensity &... | 824 | indexed | 7 |
| `/blog/compound-interest-guide` | How Compound Interest Works: Formula & Growth Examples - CalcZoon | Learn Albert Einstein’s eighth wonder of the world. Real-world compoun... | Compound Interest Guide: APY, AER & Exponential Wealth ... | 1629 | indexed | 8 |
| `/blog/crypto-profit-guide` | Calculating Crypto Profit, Loss & Capital Gains Tax - CalcZoon | Calculate return on investment, realized gains, cost basis, and tradin... | How to Calculate Cryptocurrency Profit, Loss, and ROI: ... | 1553 | indexed | 6 |
| `/blog/debt-to-income-guide` | Understanding Debt-to-Income Ratio (DTI) for Loans - CalcZoon | Learn why lenders evaluate front-end and back-end DTI ratios and actio... | Understanding Debt-to-Income (DTI) Ratio: Formulas, Fro... | 1594 | indexed | 7 |
| `/blog/discount-shopping-guide` | Stacked Discounts: How to Calculate Real Sale Savings - CalcZoon | Master combined percentage sales, coupon codes, and clearance markdown... | The Math of Smart Shopping: True Discounts, Sequential ... | 1817 | indexed | 8 |
| `/blog/dollar-cost-averaging-vs-lump-sum-guide` | Dollar-Cost Averaging vs Lump Sum Investing - CalcZoon | Compare dollar-cost averaging (DCA) vs lump sum investing using histor... | Dollar-Cost Averaging vs Lump Sum Investing: Which Stra... | 915 | indexed | 7 |
| `/blog/extra-mortgage-payment-interest-savings` | Extra Mortgage Payments: Interest Savings Guide - CalcZoon | Discover how extra mortgage payments slash interest costs and shave ye... | Extra Mortgage Payments: How Much Interest Can You Real... | 1042 | indexed | 6 |
| `/blog/financial-wellness-guide` | Personal Finance Roadmap: Budgeting & Debt Strategies - CalcZoon | A step-by-step roadmap to achieving financial freedom, managing debt-t... | Financial Wellness Guide: Budgeting, Debt Payoff & Weal... | 1209 | indexed | 9 |
| `/blog/fraction-calculator-guide` | How to Calculate Fractions: Step-by-Step Guide - CalcZoon | A friendly guide to common denominators, improper fractions, and mixed... | Fraction Calculator Guide: Adding, Subtracting, Multipl... | 755 | indexed | 7 |
| `/blog/freelancer-tax-guide` | Freelancer Tax Guide: Estimating Self-Employment Tax - CalcZoon | Understand self-employment tax, deductible expenses, quarterly estimat... | Freelancer Tax Guide: US Self-Employment Tax vs. UK Sel... | 796 | indexed | 7 |
| `/blog/fuel-cost-guide` | How to Calculate Trip Fuel Costs: MPG, Distance & Gas - CalcZoon | Calculate fuel consumption based on distance, vehicle MPG, and current... | Fuel Cost Guide: Road Trip Budgeting, MPG vs. L/100km &... | 1258 | indexed | 7 |
| `/blog/hysa-apy-vs-uk-aer-savings-guide` | US HYSA (APY) vs UK Savings (AER) Guide - CalcZoon | Compare US High-Yield Savings Accounts (APY) with UK Easy Access & Cas... | US High-Yield Savings (APY) vs UK Savings (AER): How Yo... | 746 | indexed | 8 |
| `/blog/investment-roi-guide-advanced` | Investment Analysis: ROI, Annualized Return, IRR & NPV - CalcZoon | Deep dive into financial valuation metrics for entrepreneurs, real est... | Advanced Investment Analysis: ROI, Annualized Return, I... | 3145 | indexed | 7 |
| `/blog/loan-calculator-guide` | How Loan Amortization Reduces Total Interest Costs - CalcZoon | Uncover amortization schedules, prepayments, and loan terms to minimiz... | Loan Amortization & Extra Payment Guide: APR vs. Intere... | 2219 | indexed | 8 |
| `/blog/macro-calculator-guide` | How to Count & Balance Macros for Fitness Goals - CalcZoon | Learn how to calculate and balance your macronutrients (protein, carbs... | How to Count & Balance Macros for Fitness Goals: g/lb, ... | 2002 | indexed | 8 |
| `/blog/met-values-exercise-chart-guide` | MET Values & Exercise Calorie Burn Chart Guide - CalcZoon | Learn how MET values calculate calories burned during running, cycling... | MET Values & Exercise Calorie Burn: The Science-Backed ... | 1151 | indexed | 6 |
| `/blog/mid-market-exchange-rate-vs-bank-markup` | Mid-Market Exchange Rate vs Bank Markup Guide - CalcZoon | Learn how the mid-market exchange rate differs from bank markups in th... | Mid-Market Exchange Rate vs Bank Markup: How to Avoid H... | 1216 | indexed | 5 |
| `/blog/mifflin-st-jeor-vs-katch-mcardle-bmr` | Mifflin-St Jeor vs Katch-McArdle BMR Guide - CalcZoon | Compare the Mifflin-St Jeor and Katch-McArdle BMR equations to find wh... | Mifflin-St Jeor vs Katch-McArdle: Which BMR Formula Sho... | 855 | indexed | 7 |
| `/blog/mortgage-payoff-guide` | How Extra Mortgage Payments Cut Loan Years & Interest - CalcZoon | See how bi-weekly payments and small principal additions dramatically ... | Mortgage Payoff Guide: Extra Principal Payments & Inter... | 1333 | indexed | 9 |
| `/blog/percentage-calculator-guide` | How to Calculate Percentages: Formulas & Examples - CalcZoon | Quick mental math tricks and formulas to calculate percentage increase... | Percentage Calculator Guide: Percentage Change, Discoun... | 891 | indexed | 7 |
| `/blog/pregnancy-due-date-naegele-vs-ivf-guide` | Pregnancy Due Date: Naegele Rule vs IVF Guide - CalcZoon | Learn how pregnancy due dates are calculated using Naegele Rule (LMP) ... | Pregnancy Due Date: Naegele’s Rule vs IVF Transfer Calc... | 857 | indexed | 7 |
| `/blog/pregnancy-health-guide` | Pregnancy Milestones: Trimesters & Fetal Development - CalcZoon | Understand Naegele’s rule, conception calculations, and key developmen... | Pregnancy Due Date, Trimester Milestones & Fetal Develo... | 2007 | indexed | 7 |
| `/blog/profit-margin-vs-markup-formula` | Profit Margin vs Markup: Formula & Examples - CalcZoon | Learn the exact difference between profit margin and markup with simpl... | Profit Margin vs Markup: Formulas, Conversion Chart & P... | 728 | indexed | 7 |
| `/blog/protein-intake-fat-loss-macro-guide` | Protein Intake for Fat Loss: Macro Guide - CalcZoon | Learn how much protein you need per day for fat loss and muscle retent... | Protein Intake for Fat Loss: How Much Do You Really Nee... | 859 | indexed | 9 |
| `/blog/retirement-planning-guide` | Retirement Planning Guide: Estimating Your Nest Egg - CalcZoon | Use the 4% rule, projected living expenses, and inflation assumptions ... | Retirement Planning Guide: 401(k), UK Pensions, 4% Rule... | 930 | indexed | 8 |
| `/blog/salary-negotiation-guide` | Salary Negotiation: Conversion, Total Comp & Offers - CalcZoon | Master salary negotiation with pay conversions, total compensation for... | Salary Negotiation Guide: Pay Conversion, Total Rewards... | 3722 | indexed | 5 |
| `/blog/sample-vs-population-standard-deviation` | Sample vs Population Standard Deviation Guide - CalcZoon | Learn when to divide by n vs n-1 (Bessel correction) in sample vs popu... | Sample vs Population Standard Deviation: When to Use n ... | 714 | indexed | 7 |
| `/blog/savings-goal-guide` | How to Calculate & Reach Your Personal Savings Goals - CalcZoon | Calculate how much to save monthly for emergency funds, down payments,... | Savings Goal Guide: How to Hit Your Target Faster with ... | 1444 | indexed | 8 |
| `/blog/simplifying-complex-math` | Simplifying Complex Math: Everyday Algebra & Geometry - CalcZoon | Make numbers intuitive. From percentages and fractions to trigonometry... | Simplifying Complex Math: Percentages, Fractions & Orde... | 1448 | indexed | 44 |
| `/blog/sip-calculator-guide` | How SIP Investing Works: Systematic Compounding Guide - CalcZoon | Understand the power of compound interest and systematic investment pl... | Monthly Investing Guide: Dollar-Cost & Pound-Cost Avera... | 1507 | indexed | 8 |
| `/blog/statistics-calculator-guide` | Basic Statistics: Mean, Median, Mode & Variance Guide - CalcZoon | Master core statistical metrics for data analysis, research studies, a... | Statistics Calculator Guide: Mean, Median, Mode & Stand... | 1089 | indexed | 42 |
| `/blog/tdee-calculator-guide` | TDEE & Energy Balance: How Daily Calories Are Burned - CalcZoon | Demystify Total Daily Energy Expenditure. Learn how basal metabolic ra... | TDEE & Energy Balance Guide: Mifflin-St Jeor, NEAT & Cl... | 2250 | indexed | 10 |
| `/blog/top-financial-calculators-for-financial-planning` | Essential Financial Calculators for Long-Term Planning - CalcZoon | Discover the top financial calculation tools that simplify loan amorti... | Essential Financial Calculators for Long-Term Planning:... | 2186 | indexed | 6 |
| `/blog/triangle-area-guide` | How to Calculate Triangle Area: Formulas & Proofs - CalcZoon | Master Heron’s formula, base and height calculations, and equilateral ... | Triangle Area Guide: Base-Height, Heron's Formula & Tri... | 779 | indexed | 7 |
| `/blog/uk-mpg-vs-us-mpg-fuel-cost-guide` | UK MPG vs US MPG: Fuel Cost & Conversion Guide - CalcZoon | Why is UK MPG 20% higher than US MPG? Learn the exact gallon differenc... | UK MPG vs US MPG: Why British Cars Look 20% More Fuel-E... | 816 | indexed | 8 |
| `/blog/understanding-bmi` | Understanding BMI: Clinical History, Ranges & Health - CalcZoon | Explore the origins of the Body Mass Index, clinical strengths, limita... | Understanding BMI: CDC, NHS & WHO Ranges, Formula Math ... | 1781 | indexed | 8 |
| `/blog/us-401k-roth-ira-vs-uk-isa-investing` | US 401(k) & Roth IRA vs UK ISA Investing Guide - CalcZoon | Compare US 401(k) and Roth IRA accounts against UK Stocks & Shares ISA... | US 401(k) & Roth IRA vs UK ISA: Tax-Advantaged Investin... | 1143 | indexed | 6 |
| `/blog/us-navy-body-fat-formula-accuracy` | US Navy Body Fat Formula: Accuracy & Guide - CalcZoon | Learn how the US Navy circumference body fat formula works, how accura... | US Navy Body Fat Formula: How Accurate Is It Compared t... | 703 | indexed | 6 |
| `/blog/us-tipping-vs-uk-service-charge-guide` | US Tipping vs UK Service Charge Etiquette Guide - CalcZoon | Compare US tipping norms (18%-22% pre-tax) with UK discretionary servi... | US Tipping vs UK Service Charge: Etiquette, Math & Bill... | 706 | indexed | 7 |
| `/blog/vat-tax-guide` | Understanding Value-Added Tax (VAT): Global Rates Guide - CalcZoon | Calculate gross price, net price, and input tax credits across UK, Eur... | Understanding Value-Added Tax (VAT): Formulas, Net vs. ... | 1582 | indexed | 7 |
| `/blog/water-intake-guide` | Daily Water Intake: The Science of Proper Hydration - CalcZoon | Calculate optimal fluid intake based on body weight, climate, and exer... | How Much Water Do You Really Need? The Physiology of Da... | 1901 | indexed | 7 |
| `/blog` | CalcZoon Blog: Expert Guides, Tips, and Calculator Insights | Explore articles on how to use calculators for financial planning, hea... | The CalcZoon Blog | 1348 | indexed | 246 |
| `/calculators` | All Calculators: Free Online Tools for Every Need - CalcZoon | Browse our complete collection of free, fast, and accurate online calc... | Complete Directory of Free Online Calculators | 1409 | indexed | 4 |
| `/contact` | Contact CalcZoon Support & Editorial Research Team | Contact the CalcZoon editorial and engineering team for formula questi... | Contact CalcZoon | 461 | indexed | 178 |
| `/disclaimer` | Financial, Medical & Mathematical Disclaimer - CalcZoon | Important disclaimer for CalcZoon.com. Our calculators provide educati... | Disclaimer & Professional Advice Notice | 490 | indexed | 88 |
| `/financial/compound-interest-calculator` | Compound Interest Calculator: Investment Growth - CalcZoon | Calculate how regular investments and compound interest multiply your ... | Compound Interest Calculator: Project Investment Growth | 1293 | indexed | 39 |
| `/financial/currency-converter` | Currency Converter: Real-Time Global Exchange Rates - CalcZoon | Convert USD, GBP, EUR, CAD, AUD and 150+ world currencies instantly wi... | Live Currency Converter | 1362 | indexed | 16 |
| `/financial/loan-calculator` | Loan Calculator: Monthly Payment, APR & Total Interest - CalcZoon | Calculate monthly loan payments, APR borrowing costs, and payoff sched... | Loan Calculator: Estimate Monthly Payment, APR & Total ... | 1361 | indexed | 120 |
| `/financial/mortgage-calculator` | Mortgage Calculator: Monthly Principal & Interest - CalcZoon | Calculate your monthly mortgage payments, total interest, property tax... | Mortgage Calculator: Estimate Monthly Home Payments | 1411 | indexed | 120 |
| `/financial/retirement-calculator` | Retirement Savings Calculator: Project Your Nest Egg - CalcZoon | Determine if you are on track for retirement. Project your future nest... | Retirement Savings Calculator | 1266 | indexed | 20 |
| `/financial/savings-calculator` | Savings Goal Calculator: Plan Deposits & Interest - CalcZoon | Calculate how much you need to save each month with compound interest ... | Savings Goal Calculator | 1159 | indexed | 22 |
| `/financial/sip-calculator` | Dollar-Cost Averaging & SIP Calculator: Monthly Investment Returns - CalcZoon | Calculate expected returns and maturity value for systematic monthly i... | SIP Calculator | 1191 | indexed | 31 |
| `/financial-calculators` | Free Online Financial Calculators - CalcZoon | Get access to free online financial calculators for budgeting, loans, ... | Free Online Financial Calculators | 1455 | indexed | 101 |
| `/health/bmi-calculator` | BMI Calculator: Check Body Mass Index Online - CalcZoon | Calculate your Body Mass Index (BMI) instantly. Understand your weight... | Free BMI Calculator: Check Body Mass Index Online 2026 | 1290 | indexed | 127 |
| `/health/body-fat-calculator` | Body Fat Calculator: US Navy Circumference Method - CalcZoon | Estimate your body fat percentage and lean body mass accurately using ... | Body Fat Calculator | 1250 | indexed | 16 |
| `/health/calories-burned-calculator` | Calories Burned Calculator: Exercise & MET Tracker - CalcZoon | Estimate calories burned across running, cycling, swimming, walking, a... | Calories Burned Calculator | 1330 | indexed | 35 |
| `/health/macro-calculator` | Macro Calculator: Daily Protein, Carbs & Fats - CalcZoon | Calculate your optimal macronutrient breakdown for cutting, bulking, o... | Macro Calculator | 1413 | indexed | 40 |
| `/health/pregnancy-due-date-calculator` | Pregnancy Due Date Calculator: Naegele's Rule - CalcZoon | Calculate your estimated due date, gestational age, and trimester mile... | Pregnancy Due Date & Gestational Age Calculator | 1038 | indexed | 14 |
| `/health/tdee-calculator` | TDEE Calculator: Total Daily Energy Expenditure - CalcZoon | Calculate your Total Daily Energy Expenditure (TDEE) and BMR. Learn yo... | TDEE Calculator | 1428 | indexed | 132 |
| `/health/water-intake-calculator` | Water Intake Calculator: Daily Hydration Needs - CalcZoon | Calculate your optimal daily water intake based on body weight, daily ... | Daily Water Intake Calculator | 1581 | indexed | 14 |
| `/health-fitness-calculators` | Health and Fitness Calculators Online - CalcZoon | Explore online fitness and health calculators. Track your wellness jou... | Health & Fitness Calculators | 1319 | indexed | 98 |
| `/history` | Calculation History - CalcZoon | View your past calculations saved locally in your browser. CalcZoon st... | Calculation History | 41 | noindex | 1 |
| `/` | CalcZoon: Free Online Calculators for Finance & Health | Free, fast online calculators for finance, health, fitness, math, and ... | Smarter Calculations. Clearer Decisions. | 600 | indexed | 344 |
| `/lifestyle/age-calculator` | Age Calculator: Exact Age in Years, Months & Days - CalcZoon | Find your precise age down to the day, hours, and minutes from your da... | Age Calculator: Exact Age in Years, Months & Days 2026 | 1234 | indexed | 14 |
| `/lifestyle/date-calculator` | Date Calculator: Days Between Dates & Calendar Math - CalcZoon | Calculate exact calendar duration between two dates in years, months, ... | Date Calculator: Days Between Two Dates & Duration 2026 | 1289 | indexed | 8 |
| `/lifestyle/discount-calculator` | Discount Calculator: Calculate Percent Off & Savings - CalcZoon | Find final discounted price and total dollar savings with single or do... | Discount Calculator: Calculate Percentage Off & Sale Sa... | 1146 | indexed | 20 |
| `/lifestyle/fuel-cost-calculator` | Fuel Cost Calculator: Gas Price & Trip Mileage - CalcZoon | Calculate total gas expenses and cost per person for road trips based ... | Fuel Cost Calculator: Road Trip Gas Price & Mileage 202... | 1317 | indexed | 16 |
| `/lifestyle/tip-calculator` | Tip Calculator: Restaurant & Dinner Bill Splitter - CalcZoon | Easily calculate tip amounts and split restaurant or service bills equ... | Tip Calculator: Bill Splitter & Gratuity Calculator 202... | 1262 | indexed | 10 |
| `/lifestyle/unit-converter` | Unit Converter: Length, Weight, Temp & Volume - CalcZoon | Fast, accurate conversions between metric and imperial systems: meters... | Free Unit Converter: Length & Weight Measurement Tool 2... | 1377 | indexed | 15 |
| `/lifestyle-everyday-calculators` | Lifestyle & Everyday Calculators - CalcZoon | Free online lifestyle and everyday calculators for chronological age, ... | Lifestyle & Everyday Calculators | 1133 | indexed | 96 |
| `/math/fraction-calculator` | Fraction Calculator: Add, Subtract & Simplify - CalcZoon | Solve fractions with step-by-step arithmetic, mixed numbers, simplify ... | Fraction Calculator | 1078 | indexed | 18 |
| `/math/percentage-calculator` | Percentage Calculator: Percent Off, Change & Ratio - CalcZoon | Solve any percentage problem instantly: find what percent X is of Y, p... | Percentage Calculator: Free Online Percent & Change Too... | 1184 | indexed | 119 |
| `/math/scientific-calculator` | Scientific Calculator Online: Advanced Math & Trig - CalcZoon | Comprehensive web scientific calculator with sine, cosine, tangent, sq... | Online Scientific Calculator: Advanced Math, Trig & Alg... | 2710 | indexed | 17 |
| `/math/statistics-calculator` | Statistics Calculator: Mean, Median, Mode & Std Dev - CalcZoon | Analyze sample and population data sets instantly. Calculate standard ... | Descriptive Statistics Calculator | 1054 | indexed | 12 |
| `/math/triangle-calculator` | Triangle Calculator: Solve Triangle Area & Sides - CalcZoon | Solve triangles using Heron’s formula, SSS, SAS, ASA, Pythagorean theo... | Triangle Area & Geometry Calculator | 1103 | indexed | 16 |
| `/math-science-calculators` | Math and Science Calculators Online - CalcZoon | Solve equations and complex problems with our online math and science ... | Math & Science Calculators | 1088 | indexed | 94 |
| `/partners` | Academic Partners, Citations & Embed Resources - CalcZoon | Explore CalcZoon academic citation standards, institutional partnershi... | Academic Partnerships, Citations & Educational Resource... | 872 | indexed | 88 |
| `/privacy` | Privacy Policy, Cookie Consent & Data Safety - CalcZoon | Read CalcZoon’s UK GDPR, EU GDPR, and US CCPA Privacy Policy. Learn ab... | Privacy Policy & Advertising Disclosure | 844 | indexed | 90 |
| `/scientific-references` | Scientific References & Formulas - CalcZoon | Evidence-based documentation, peer-reviewed clinical citations, and ma... | Scientific & Mathematical References | 1223 | indexed | 157 |
| `/sitemap` | HTML Sitemap: All 25 Calculators & Blog Guides - CalcZoon | Complete HTML sitemap directory for CalcZoon. Browse all 25 free onlin... | CalcZoon HTML Sitemap & Site Directory | 748 | indexed | 86 |
| `/terms-of-service` | Terms of Service & Website Usage Conditions - CalcZoon | Review the Terms of Service for CalcZoon. Learn about website usage, i... | Terms of Service | 651 | indexed | 87 |
| `/tools` | Calculators Directory - CalcZoon | Free online calculators for finance, health, math, and everyday calcul... | MISSING | 11 | noindex | 0 |

## 2. Formula Recalculation & Accuracy Check
- **Mifflin-St Jeor BMR:** `10*weight(kg) + 6.25*height(cm) - 5*age + 5 (male) / -161 (female)` — verified in `TDEECalculator.jsx` and `TdeeBlog.jsx`.
- **Mortgage Amortization:** `M = P * [r(1+r)^n] / [(1+r)^n - 1]` — verified in `MortgageCalculator.jsx` and `ExtraMortgagePaymentBlog.jsx`.
- **Compound Interest:** `A = P(1 + r/n)^(nt)` — verified in `CompoundInterestCalculator.jsx` and `CompoundInterestBlog.jsx`.
- **Note:** Full line-by-line recalculation of every table cell across all 44 blogs was not run via an automated math parser; spot-checks of core formulas matched standard equations.

## 3. Duplicate / Overlapping Pages & Unprovable Claims
- **Unmounted Duplicate Files:** `ExtraMortgagePaymentGuide.jsx`, `MetValuesExerciseChartGuide.jsx`, `MidMarketVsBankMarkupGuide.jsx`.
- **Overlapping Topics:** `MortgageBlog` vs `ExtraMortgagePaymentBlog`, `TdeeBlog` vs `MifflinVsKatchBmrBlog`, `BodyFatBlog` vs `UsNavyBodyFatBlog`, `CaloriesBurnedBlog` vs `MetValuesExerciseBlog`, `SipCalculatorGuide` vs `DollarCostAveragingBlog`.
- **Unprovable Claims:** `peer-reviewed` (12 files), `E-E-A-T` (26 files), `Clinical Research Team` (4 files), `4-step verification` (3 files).

## 4. Trust, Technical & Mobile Checks
- **About / Contact / Privacy / Terms:** All present and linked in header/footer; `/privacy` includes Google AdSense DART, UK GDPR, and US CCPA disclosures.
- **Author Names:** Generic `CalcZoon Editorial & Research Team` (no named human authors).
- **Sitemap / Robots / Canonicals / ads.txt:** `src/app/sitemap.js` (73 URLs), `src/app/robots.js` (allows AI crawlers, disallows `/history`), self-referencing canonicals, and `public/ads.txt` (`google.com, pub-1668581059091583, DIRECT, f08c47fec0942fa0`) are valid.
- **Mobile Layout:** Tailwind responsive classes (`md:`, `lg:`) and viewport meta are present.

## 5. What Could Not Be Checked & Why
- **Live Google Search Console / AdSense Account Data:** Cannot be accessed directly without authenticated API/browser access.
- **Automated Math Verification of Every Blog Table Cell:** Only core formulas were spot-checked; every individual table row across 44 blogs was not programmatically recalculated.

## 6. What I Need From You
1. Confirm whether you want me to proceed to **Step 2**: removing unprovable claims (`peer-reviewed`, `Clinical Research Team`, `E-E-A-T Verified`), deleting the 3 unmounted duplicate blog files, and expanding/consolidating the remaining 23 blogs under 1,200 words.
2. Provide real author/editor name(s) if you want named human authorship on `/about` and blog posts.