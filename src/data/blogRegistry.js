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
    title: 'Macro Calculator Guide: Protein, Carbs & Fat Splits',
    description: 'Learn how macronutrient ratios convert calories into daily grams for cutting, maintenance, and muscle gain, with worked US and UK examples today.',
    component: MacroCalculatorGuide,
  },
  'understanding-bmi': {
    title: 'Understanding BMI: WHO Cutoffs & Key Clinical Limits',
    description: 'Explore how Body Mass Index (weight/height^2) works, WHO and CDC adult weight categories, and why BMI misses muscle mass and fat distribution.',
    component: BmiCalculatorGuide,
  },
  'tdee-calculator-guide': {
    title: 'TDEE Guide: How Your Daily Calorie Burn Is Calculated',
    description: 'Understand Basal Metabolic Rate (BMR), physical activity multipliers (1.2 to 1.9), and how to set a sustainable daily calorie deficit or surplus.',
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
    title: 'Loan Amortization Guide: Monthly Payments & Interest',
    description: 'See how fixed-rate loan amortization splits payments between principal and interest across 2 to 7-year terms, with worked $25k and $20k tables.',
    component: LoanBlog,
  },
  'savings-goal-guide': {
    title: 'Savings Goal Guide: Monthly Deposits & UK/US Limits',
    description: 'Calculate how monthly deposits grow at 4.5% APY/AER over 1 to 5 years, plus US FDIC ($250k), UK FSCS (£120k), and UK Cash ISA rules for savers.',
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
    title: 'Retirement Planning Guide: 2026 Limits & The 4% Rule',
    description: 'Compare starting ages 25 to 50 at 6% returns, the 4% withdrawal guideline, and 2026 US 401(k) ($24,500) and UK ISA (£20,000) savings allowances.',
    component: RetirementPlanningGuide,
  },
  'water-intake-guide': {
    title: 'Water Intake Guide: The 35 mL/kg Rule vs NHS Advice',
    description: 'Compare the 35 mL/kg hydration rule of thumb against NHS fluid guidance and exercise sweat replacement, with worked daily volume tables inside.',
    component: WaterIntakeGuide,
  },
  'debt-to-income-guide': {
    noindex: true, // No matching calculator / named reviewer yet (AdSense audit 2026-12-19)
    title: 'Debt-to-Income (DTI) Guide: Front & Back-End Ratios',
    description: 'Learn how mortgage lenders calculate front-end and back-end DTI ratios, what counts as recurring debt, and how to lower DTI before applying.',
    component: DebtToIncomeGuide,
  },
  'investment-roi-guide-advanced': {
    noindex: true, // No matching calculator / named reviewer yet (AdSense audit 2026-12-19)
    title: 'Investment ROI Guide: Simple ROI, CAGR, IRR and NPV',
    description: 'Compare simple ROI, compound annual growth rate (CAGR), internal rate of return (IRR), and net present value (NPV) with 8% discount examples.',
    component: InvestmentRoiGuide,
  },
  'mid-market-exchange-rate-vs-bank-markup': {
    title: 'Mid-Market Exchange Rate vs Bank FX Markup Pricing',
    description: 'Calculate hidden foreign exchange spreads on USD and GBP transfers and compare mid-market rates against high-street banks, cards, and kiosks.',
    component: MidMarketExchangeRateBlog,
  },
  'extra-mortgage-payment-interest-savings': {
    title: 'Extra Mortgage Payments: Principal & Interest Math',
    description: 'See how $100 to $1,000 monthly extra principal cuts years and interest off a $350,000 mortgage at 6.5%, with US and UK overpayment scenarios.',
    component: ExtraMortgagePaymentBlog,
  },
  'us-401k-roth-ira-vs-uk-isa-investing': {
    title: 'US 401k & Roth IRA vs UK ISA: 2026 Contribution Caps',
    description: 'Compare 2026 US 401(k) ($24,500) and Roth IRA ($7,500) caps with UK SIPP (£60,000) and ISA (£20,000; £12,000 Cash ISA under-65 from Apr 2027).',
    component: Us401kRothVsUkIsaBlog,
  },
  'dollar-cost-averaging-vs-lump-sum-guide': {
    title: 'Dollar-Cost Averaging vs Lump Sum Investing Basics',
    description: 'Compare monthly Dollar-Cost and Pound-Cost Averaging against lump-sum investing, cash drag, and sequence-of-returns risk in USD ($) and GBP (£).',
    component: DollarCostAveragingBlog,
  },
  'apr-vs-interest-rate-personal-loans': {
    title: 'APR vs Interest Rate on Personal Loans (US and UK)',
    description: 'See how origination fees raise true APR above the nominal rate on US and UK personal loans with a worked $10,000 3-year loan cost comparison.',
    component: AprVsInterestRateBlog,
  },
  'profit-margin-vs-markup-formula': {
    title: 'Profit Margin vs Markup: Formula & Conversion Chart',
    description: 'Convert between markup percentage and gross profit margin from 15% to 200% with exact formulas and worked USD ($) and GBP (£) pricing examples.',
    component: ProfitMarginVsMarkupBlog,
  },
  'hysa-apy-vs-uk-aer-savings-guide': {
    title: 'US HYSA (APY) vs UK Cash ISA (AER): 2026-27 Limits',
    description: 'Compare US High-Yield Savings (APY, FDIC $250k) with UK Easy Access and Cash ISAs (AER, FSCS £120k, and April 2027 £12k under-65 allowance).',
    component: HysaApyVsUkAerBlog,
  },
  'met-values-exercise-chart-guide': {
    title: 'MET Values Chart & Exercise Calorie Burn Equations',
    description: 'Use the Compendium of Physical Activities MET formula (MET x 3.5 x kg / 200) across walking, lifting, cycling, running, and vigorous swimming.',
    component: MetValuesExerciseBlog,
  },
  'mifflin-st-jeor-vs-katch-mcardle-bmr': {
    title: 'Mifflin-St Jeor vs Katch-McArdle BMR Equation Math',
    description: 'Compare the Mifflin-St Jeor and Katch-McArdle resting metabolic rate formulas to see when lean body mass improves daily calorie estimation math.',
    component: MifflinVsKatchBmrBlog,
  },
  'us-navy-body-fat-formula-accuracy': {
    title: 'U.S. Navy Body Fat Formula vs DEXA Accuracy Method',
    description: 'Compare U.S. Navy circumference equations against DEXA scans and smart scales, plus ACE body fat percentage category ranges for men and women.',
    component: UsNavyBodyFatBlog,
  },
  'protein-intake-fat-loss-macro-guide': {
    title: 'Protein Intake for Fat Loss: Grams per lb & kg Math',
    description: 'Calculate daily protein targets (1.6 to 2.2 g/kg) for muscle retention during fat loss across 55 kg to 90 kg body weights with calorie totals.',
    component: ProteinIntakeFatLossBlog,
  },
  'pregnancy-due-date-naegele-vs-ivf-guide': {
    title: 'Pregnancy Due Date: Naegele Rule vs IVF Transfer Math',
    description: 'Compare Naegele’s Rule (+280 days), cycle-length adjustment, ovulation dating (+266 days), and Day-3/Day-5 IVF embryo transfer calculations.',
    component: PregnancyDueDateNaegeleBlog,
  },
  'uk-mpg-vs-us-mpg-fuel-cost-guide': {
    title: 'UK MPG vs US MPG: Gallon Size and Fuel Cost Explained',
    description: 'Understand why UK Imperial MPG is 20% higher than US MPG (4.546 L vs 3.785 L) with L/100km conversions and 12,000-mile annual fuel cost math.',
    component: UkMpgVsUsMpgBlog,
  },
  'us-tipping-vs-uk-service-charge-guide': {
    title: 'US Tipping vs UK Service Charge: Dining & Bill Math',
    description: 'Compare US pre-tax restaurant tipping (18%–22%) with UK discretionary service charges (10%–12.5%) across dining, pubs, taxis, and food delivery.',
    component: UsTippingVsUkServiceBlog,
  },
  'sample-vs-population-standard-deviation': {
    title: 'Sample vs Population Standard Deviation (n-1 vs N)',
    description: 'Learn when to use Bessel’s correction (n - 1) for sample standard deviation versus N for population data, with Excel and Google Sheets formulas.',
    component: SampleVsPopulationSdBlog,
  },
};
