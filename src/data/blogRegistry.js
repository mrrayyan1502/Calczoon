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
  'financial-wellness-guide': {
    title: 'Personal Finance Roadmap: Budgeting & Debt Strategies',
    description: 'A step-by-step roadmap to achieving financial freedom, managing debt-to-income ratios, and building an automated savings strategy.',
    component: FinancialWellnessGuide,
  },
  'tdee-calculator-guide': {
    title: 'TDEE & Energy Balance: How Daily Calories Are Burned',
    description: 'Demystify Total Daily Energy Expenditure. Learn how basal metabolic rate and activity levels determine your daily calorie requirements.',
    component: TdeeBlog,
  },
  'top-financial-calculators-for-financial-planning': {
    title: 'Essential Financial Calculators for Long-Term Planning',
    description: 'Discover the top financial calculation tools that simplify loan amortizations, retirement projections, and investment returns.',
    component: FinancialBlog,
  },
  'simplifying-complex-math': {
    title: 'Simplifying Complex Math: Everyday Algebra & Geometry',
    description: 'Make numbers intuitive. From percentages and fractions to trigonometry, explore how online math solvers save time.',
    component: MathBlog,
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
  'compound-interest-guide': {
    title: 'How Compound Interest Works: Formula & Growth Examples',
    description: 'Learn Albert Einstein’s eighth wonder of the world. Real-world compounding formulas and wealth accumulation strategies.',
    component: CompoundInterestBlog,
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
  'triangle-area-guide': {
    title: 'How to Calculate Triangle Area: Formulas & Proofs',
    description: 'Master Heron’s formula, base and height calculations, and equilateral triangle geometry with clear examples.',
    component: TriangleBlog,
  },
  'percentage-calculator-guide': {
    title: 'How to Calculate Percentages: Formulas & Examples',
    description: 'Quick mental math tricks and formulas to calculate percentage increase, decrease, discounts, and sales tax effortlessly.',
    component: PercentageBlog,
  },
  'fraction-calculator-guide': {
    title: 'How to Calculate Fractions: Step-by-Step Guide',
    description: 'A friendly guide to common denominators, improper fractions, and mixed numbers with step-by-step solutions.',
    component: FractionBlog,
  },
  'statistics-calculator-guide': {
    title: 'Basic Statistics: Mean, Median, Mode & Variance Guide',
    description: 'Master core statistical metrics for data analysis, research studies, and academic coursework with interactive examples.',
    component: StatisticsBlog,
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
  'age-calculator-guide': {
    title: 'How Age Is Calculated: Calendrical Math & Leap Years',
    description: 'Discover the calendrical mathematics of leap years, planetary rotations, and calculating precise age milestones.',
    component: AgeBlog,
  },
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
  'fuel-cost-guide': {
    title: 'How to Calculate Trip Fuel Costs: MPG, Distance & Gas',
    description: 'Calculate fuel consumption based on distance, vehicle MPG, and current gas prices to budget road trips effectively.',
    component: FuelCostBlog,
  },
  'retirement-planning-guide': {
    title: 'Retirement Planning Guide: Estimating Your Nest Egg',
    description: 'Use the 4% rule, projected living expenses, and inflation assumptions to build a foolproof retirement nest egg.',
    component: RetirementPlanningGuide,
  },
  'freelancer-tax-guide': {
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
    title: 'Understanding Debt-to-Income Ratio (DTI) for Loans',
    description: 'Learn why lenders evaluate front-end and back-end DTI ratios and actionable steps to lower your score before applying.',
    component: DebtToIncomeGuide,
  },
  'crypto-profit-guide': {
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
    title: 'Understanding Value-Added Tax (VAT): Global Rates Guide',
    description: 'Calculate gross price, net price, and input tax credits across UK, European, and international tax frameworks.',
    component: VatTaxGuide,
  },
  'discount-shopping-guide': {
    title: 'Stacked Discounts: How to Calculate Real Sale Savings',
    description: 'Master combined percentage sales, coupon codes, and clearance markdowns to determine real savings before checkout.',
    component: DiscountShoppingGuide,
  },
  'investment-roi-guide-advanced': {
    title: 'Investment Analysis: ROI, Annualized Return, IRR & NPV',
    description: 'Deep dive into financial valuation metrics for entrepreneurs, real estate investors, and portfolio managers.',
    component: InvestmentRoiGuide,
  },
  'salary-negotiation-guide': {
    title: 'Salary Negotiation: Conversion, Total Comp & Offers',
    description: 'Master salary negotiation with pay conversions, total compensation formulas, gross vs. net calculations, practical scripts, and worked examples.',
    component: SalaryNegotiationGuide,
  },
};
