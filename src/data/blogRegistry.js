import dynamic from 'next/dynamic';

const AgeBlog = dynamic(() => import('@/pages/blog/AgeBlog'));
const BmiBlog = dynamic(() => import('@/pages/blog/BmiBlog'));
const BmiCalculatorGuide = dynamic(() => import('@/pages/blog/BmiCalculatorGuide'));
const BodyFatBlog = dynamic(() => import('@/pages/blog/BodyFatBlog'));
const CaloriesBurnedBlog = dynamic(() => import('@/pages/blog/CaloriesBurnedBlog'));
const CompoundInterestBlog = dynamic(() => import('@/pages/blog/CompoundInterestBlog'));
const ConcreteBlog = dynamic(() => import('@/pages/blog/ConcreteBlog'));
const CryptoProfitGuide = dynamic(() => import('@/pages/blog/CryptoProfitGuide'));
const DebtToIncomeGuide = dynamic(() => import('@/pages/blog/DebtToIncomeGuide'));
const DiscountShoppingGuide = dynamic(() => import('@/pages/blog/DiscountShoppingGuide'));
const FinancialBlog = dynamic(() => import('@/pages/blog/FinancialBlog'));
const FinancialWellnessGuide = dynamic(() => import('@/pages/blog/FinancialWellnessGuide'));
const FractionBlog = dynamic(() => import('@/pages/blog/FractionBlog'));
const FreelancerTaxGuide = dynamic(() => import('@/pages/blog/FreelancerTaxGuide'));
const FuelCostBlog = dynamic(() => import('@/pages/blog/FuelCostBlog'));
const GpaBlog = dynamic(() => import('@/pages/blog/GpaBlog'));
const InvestmentRoiGuide = dynamic(() => import('@/pages/blog/InvestmentRoiGuide'));
const LoanBlog = dynamic(() => import('@/pages/blog/LoanBlog'));
const MacroCalculatorBlog = dynamic(() => import('@/pages/blog/MacroCalculatorBlog'));
const MacroCalculatorGuide = dynamic(() => import('@/pages/blog/MacroCalculatorGuide'));
const MathBlog = dynamic(() => import('@/pages/blog/MathBlog'));
const MortgageBlog = dynamic(() => import('@/pages/blog/MortgageBlog'));
const PercentageBlog = dynamic(() => import('@/pages/blog/PercentageBlog'));
const PregnancyHealthGuide = dynamic(() => import('@/pages/blog/PregnancyHealthGuide'));
const RetirementPlanningGuide = dynamic(() => import('@/pages/blog/RetirementPlanningGuide'));
const RoiBlog = dynamic(() => import('@/pages/blog/RoiBlog'));
const SalaryNegotiationGuide = dynamic(() => import('@/pages/blog/SalaryNegotiationGuide'));
const SavingsBlog = dynamic(() => import('@/pages/blog/SavingsBlog'));
const SipCalculatorGuide = dynamic(() => import('@/pages/blog/SipCalculatorGuide'));
const SleepBlog = dynamic(() => import('@/pages/blog/SleepBlog'));
const StatisticsBlog = dynamic(() => import('@/pages/blog/StatisticsBlog'));
const TdeeBlog = dynamic(() => import('@/pages/blog/TdeeBlog'));
const TriangleBlog = dynamic(() => import('@/pages/blog/TriangleBlog'));
const VatTaxGuide = dynamic(() => import('@/pages/blog/VatTaxGuide'));
const WaterIntakeGuide = dynamic(() => import('@/pages/blog/WaterIntakeGuide'));
const MidMarketExchangeRateBlog = dynamic(() => import('@/pages/blog/MidMarketExchangeRateBlog'));
const ExtraMortgagePaymentBlog = dynamic(() => import('@/pages/blog/ExtraMortgagePaymentBlog'));
const Us401kRothVsUkIsaBlog = dynamic(() => import('@/pages/blog/Us401kRothVsUkIsaBlog'));
const DollarCostAveragingBlog = dynamic(() => import('@/pages/blog/DollarCostAveragingBlog'));
const AprVsInterestRateBlog = dynamic(() => import('@/pages/blog/AprVsInterestRateBlog'));
const ProfitMarginVsMarkupBlog = dynamic(() => import('@/pages/blog/ProfitMarginVsMarkupBlog'));
const HysaApyVsUkAerBlog = dynamic(() => import('@/pages/blog/HysaApyVsUkAerBlog'));
const MetValuesExerciseBlog = dynamic(() => import('@/pages/blog/MetValuesExerciseBlog'));
const MifflinVsKatchBmrBlog = dynamic(() => import('@/pages/blog/MifflinVsKatchBmrBlog'));
const UsNavyBodyFatBlog = dynamic(() => import('@/pages/blog/UsNavyBodyFatBlog'));
const ProteinIntakeFatLossBlog = dynamic(() => import('@/pages/blog/ProteinIntakeFatLossBlog'));
const PregnancyDueDateNaegeleBlog = dynamic(() => import('@/pages/blog/PregnancyDueDateNaegeleBlog'));
const UkMpgVsUsMpgBlog = dynamic(() => import('@/pages/blog/UkMpgVsUsMpgBlog'));
const UsTippingVsUkServiceBlog = dynamic(() => import('@/pages/blog/UsTippingVsUkServiceBlog'));
const SampleVsPopulationSdBlog = dynamic(() => import('@/pages/blog/SampleVsPopulationSdBlog'));

export const blogPosts = {
  'macro-calculator-guide': {
    title: 'How to Count & Balance Macros for Fitness Goals',
    description: 'Learn how to calculate and balance your macronutrients (protein, carbs, fats) to optimize muscle gain, fat loss, and athletic performance.',
    component: MacroCalculatorGuide,
  },
  'sip-calculator-guide': {
    title: 'How SIP Investing Works: Systematic Compounding Guide',
    description: 'Understand the power of compound interest and systematic investment plans (SIP). Discover how small monthly contributions grow exponentially.',
    component: SipCalculatorGuide,
  },
  'understanding-bmi': {
    title: 'Understanding BMI: Clinical History, Ranges & Health',
    description: 'Explore the origins of the Body Mass Index, clinical strengths, limitations, and how to accurately interpret your personal score.',
    component: BmiCalculatorGuide,
  },
  'tdee-calculator-guide': {
    title: 'TDEE & Energy Balance: How Daily Calories Are Burned',
    description: 'Demystify Total Daily Energy Expenditure. Learn how basal metabolic rate and activity levels determine your daily calorie requirements.',
    component: TdeeBlog,
  },
  // Consolidated in Phase 8A: Merged into 'understanding-bmi' and 301 redirected to /blog/understanding-bmi
  /*
  'bmi-calculator-guide': {
    title: 'What Is BMI? A Complete Guide to Using a BMI Calculator',
    description: 'Learn what Body Mass Index means for your health, WHO classification boundaries, and how to track body composition accurately.',
    component: BmiBlog,
  },
  */
  'loan-calculator-guide': {
    title: 'How Loan Amortization Reduces Total Interest Costs',
    description: 'Uncover amortization schedules, prepayments, and loan terms to minimize total borrowing costs on personal and car loans.',
    component: LoanBlog,
  },
  'body-fat-percentage-guide': {
    title: 'Body Fat Percentage Guide: Measurement Methods & Health',
    description: 'Compare the U.S. Navy circumference method with DEXA scans. Understand healthy body fat ranges for men and women.',
    component: BodyFatBlog,
  },
  'mortgage-payoff-guide': {
    title: 'How Extra Mortgage Payments Cut Loan Years & Interest',
    description: 'See how bi-weekly payments and small principal additions dramatically reduce lifetime interest payments on your home loan.',
    component: MortgageBlog,
  },
  'savings-goal-guide': {
    title: 'How to Calculate & Reach Your Personal Savings Goals',
    description: 'Calculate how much to save monthly for emergency funds, down payments, or dream vacations using compound growth.',
    component: SavingsBlog,
  },
  // Temporarily unregistered in Phase 3A: Corresponding calculator removed in Phase 1
  /*
  'investment-roi-guide': {
    title: 'Calculating Investment ROI: Formula, Annualized Return, and Case Studies',
    description: 'Determine the real profitability of your stocks, real estate, and business ventures with net return on investment calculations.',
    component: RoiBlog,
  },
  */
  'calories-burned-guide': {
    title: 'How Exercise Burns Calories: MET Values & Energy Guide',
    description: 'Learn how MET values, body weight, and duration impact caloric burn during running, cycling, swimming, and weight lifting.',
    component: CaloriesBurnedBlog,
  },
  // Temporarily unregistered in Phase 3A: Corresponding calculator removed in Phase 1
  /*
  'sleep-cycle-guide': {
    title: 'Mastering the 90-Minute Sleep Cycle for Peak Energy',
    description: 'Understand REM and non-REM sleep stages to calculate the perfect bedtime and wake-up times to avoid sleep inertia.',
    component: SleepBlog,
  },
  */
  // Temporarily unregistered in Phase 3A: Corresponding calculator removed in Phase 1
  /*
  'gpa-calculator-guide': {
    title: 'How to Calculate Your Weighted and Unweighted High School/College GPA',
    description: 'Understand credit hours, honor course scales, and strategies to raise your cumulative grade point average for admissions.',
    component: GpaBlog,
  },
  */
  // Temporarily unregistered in Phase 3A: Corresponding calculator removed in Phase 1
  /*
  'concrete-calculator-guide': {
    title: 'How Much Concrete Do You Need? Slabs, Footings, and Columns Formula',
    description: 'Calculate cubic yards and bags of pre-mix concrete needed for DIY patios, driveways, and post holes with waste margins.',
    component: ConcreteBlog,
  },
  */
  'retirement-planning-guide': {
    title: 'Retirement Planning Guide: Estimating Your Nest Egg',
    description: 'Use the 4% rule, projected living expenses, and inflation assumptions to build a foolproof retirement nest egg.',
    component: RetirementPlanningGuide,
  },
  'freelancer-tax-guide': {
    noindex: true, // No matching calculator / named reviewer yet (AdSense audit 2026-12-19)
    title: 'Freelancer Tax Guide: Estimating Self-Employment Tax',
    description: 'Understand self-employment tax, deductible expenses, quarterly estimated payments, and net profit calculations.',
    component: FreelancerTaxGuide,
  },
  'water-intake-guide': {
    title: 'Daily Water Intake: The Science of Proper Hydration',
    description: 'Calculate optimal fluid intake based on body weight, climate, and exercise level for physical and cognitive health.',
    component: WaterIntakeGuide,
  },
  'debt-to-income-guide': {
    noindex: true, // No matching calculator / named reviewer yet (AdSense audit 2026-12-19)
    title: 'Understanding Debt-to-Income Ratio (DTI) for Loans',
    description: 'Learn why lenders evaluate front-end and back-end DTI ratios and actionable steps to lower your score before applying.',
    component: DebtToIncomeGuide,
  },
  'crypto-profit-guide': {
    noindex: true, // No matching calculator / named reviewer yet (AdSense audit 2026-12-19)
    title: 'Calculating Crypto Profit, Loss & Capital Gains Tax',
    description: 'Calculate return on investment, realized gains, cost basis, and trading fees for Bitcoin, Ethereum, and altcoins.',
    component: CryptoProfitGuide,
  },
  'pregnancy-health-guide': {
    title: 'Pregnancy Milestones: Trimesters & Fetal Development',
    description: 'Understand Naegele’s rule, conception calculations, and key developmental markers throughout the three trimesters.',
    component: PregnancyHealthGuide,
  },
  'vat-tax-guide': {
    noindex: true, // No matching calculator / named reviewer yet (AdSense audit 2026-12-19)
    title: 'Understanding Value-Added Tax (VAT): Global Rates Guide',
    description: 'Calculate gross price, net price, and input tax credits across UK, European, and international tax frameworks.',
    component: VatTaxGuide,
  },
  'investment-roi-guide-advanced': {
    noindex: true, // No matching calculator / named reviewer yet (AdSense audit 2026-12-19)
    title: 'Investment Analysis: ROI, Annualized Return, IRR & NPV',
    description: 'Deep dive into financial valuation metrics for entrepreneurs, real estate investors, and portfolio managers.',
    component: InvestmentRoiGuide,
  },
  'salary-negotiation-guide': {
    noindex: true, // No matching calculator / named reviewer yet (AdSense audit 2026-12-19)
    title: 'Salary Negotiation: Conversion, Total Comp & Offers',
    description: 'Master salary negotiation with pay conversions, total compensation formulas, gross vs. net calculations, practical scripts, and worked examples.',
    component: SalaryNegotiationGuide,
  },
  'mid-market-exchange-rate-vs-bank-markup': {
    title: 'Mid-Market Exchange Rate vs Bank Markup Guide',
    description: 'Learn how the mid-market exchange rate differs from bank markups in the US and UK, with worked USD and GBP transfer examples.',
    component: MidMarketExchangeRateBlog,
  },
  'extra-mortgage-payment-interest-savings': {
    title: 'Extra Mortgage Payments: Interest Savings Guide',
    description: 'Discover how extra mortgage payments slash interest costs and shave years off US and UK home loans, with worked USD and GBP examples.',
    component: ExtraMortgagePaymentBlog,
  },
  'us-401k-roth-ira-vs-uk-isa-investing': {
    title: 'US 401(k) & Roth IRA vs UK ISA Investing Guide',
    description: 'Compare US 401(k) and Roth IRA accounts against UK Stocks & Shares ISAs and SIPPs, including tax relief and worked USD/GBP examples.',
    component: Us401kRothVsUkIsaBlog,
  },
  'dollar-cost-averaging-vs-lump-sum-guide': {
    title: 'Dollar-Cost Averaging vs Lump Sum Investing',
    description: 'Compare dollar-cost averaging (DCA) vs lump sum investing using historical market data, behavioural psychology, and worked USD/GBP examples.',
    component: DollarCostAveragingBlog,
  },
  'apr-vs-interest-rate-personal-loans': {
    title: 'APR vs Interest Rate on Personal Loans Guide',
    description: 'Understand the difference between APR and interest rate on US and UK personal loans, including origination fees and worked USD/GBP examples.',
    component: AprVsInterestRateBlog,
  },
  'profit-margin-vs-markup-formula': {
    title: 'Profit Margin vs Markup: Formula & Examples',
    description: 'Learn the exact difference between profit margin and markup with simple formulas, a conversion chart, and worked USD and GBP examples.',
    component: ProfitMarginVsMarkupBlog,
  },
  'hysa-apy-vs-uk-aer-savings-guide': {
    title: 'US HYSA (APY) vs UK Savings (AER) Guide',
    description: 'Compare US High-Yield Savings Accounts (APY) with UK Easy Access & Cash ISA accounts (AER), including compounding and FDIC/FSCS protection.',
    component: HysaApyVsUkAerBlog,
  },
  'met-values-exercise-chart-guide': {
    title: 'MET Values & Exercise Calorie Burn Chart Guide',
    description: 'Learn how MET values calculate calories burned during running, cycling, swimming, and walking, with a complete exercise chart.',
    component: MetValuesExerciseBlog,
  },
  'mifflin-st-jeor-vs-katch-mcardle-bmr': {
    title: 'Mifflin-St Jeor vs Katch-McArdle BMR Guide',
    description: 'Compare the Mifflin-St Jeor and Katch-McArdle BMR equations to find which calorie formula is most accurate for your body composition.',
    component: MifflinVsKatchBmrBlog,
  },
  'us-navy-body-fat-formula-accuracy': {
    title: 'US Navy Body Fat Formula: Accuracy & Guide',
    description: 'Learn how the US Navy circumference body fat formula works, how accurate it is compared to DEXA scans, and how to measure at home.',
    component: UsNavyBodyFatBlog,
  },
  'protein-intake-fat-loss-macro-guide': {
    title: 'Protein Intake for Fat Loss: Macro Guide',
    description: 'Learn how much protein you need per day for fat loss and muscle retention, with worked gram targets in pounds and kilograms.',
    component: ProteinIntakeFatLossBlog,
  },
  'pregnancy-due-date-naegele-vs-ivf-guide': {
    title: 'Pregnancy Due Date: Naegele Rule vs IVF Guide',
    description: 'Learn how pregnancy due dates are calculated using Naegele Rule (LMP) versus IVF embryo transfer dates.',
    component: PregnancyDueDateNaegeleBlog,
  },
  'uk-mpg-vs-us-mpg-fuel-cost-guide': {
    title: 'UK MPG vs US MPG: Fuel Cost & Conversion Guide',
    description: 'Why is UK MPG 20% higher than US MPG? Learn the exact gallon difference, conversion formulas, and worked USD/GBP fuel cost examples.',
    component: UkMpgVsUsMpgBlog,
  },
  'us-tipping-vs-uk-service-charge-guide': {
    title: 'US Tipping vs UK Service Charge Etiquette Guide',
    description: 'Compare US tipping norms (18%-22% pre-tax) with UK discretionary service charges (10%-12.5%), with worked USD and GBP bill examples.',
    component: UsTippingVsUkServiceBlog,
  },
  'sample-vs-population-standard-deviation': {
    title: 'Sample vs Population Standard Deviation Guide',
    description: 'Learn when to divide by n vs n-1 (Bessel correction) in sample vs population standard deviation, with worked examples.',
    component: SampleVsPopulationSdBlog,
  },
};
