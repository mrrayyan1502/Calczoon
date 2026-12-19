'use client';

import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { 
  ArrowRight, 
  Dumbbell, 
  HeartPulse, 
  Target, 
  BrainCircuit, 
  Banknote, 
  DollarSign, 
  Calculator, 
  Percent, 
  Divide, 
  Sigma, 
  PiggyBank, 
  TrendingUp, 
  Calendar, 
  Fuel, 
  Flame, 
  Droplet, 
  Baby, 
  Receipt, 
  ShoppingBag, 
  Briefcase, 
  GraduationCap 
} from 'lucide-react';
import Seo from '@/components/Seo';

const ALL_BLOG_POSTS = [
  // Health & Fitness (8)
  {
    slug: 'macro-calculator-guide',
    title: 'A Comprehensive Guide to Using a Macro Calculator for Fitness Goals',
    description: 'Learn how to calculate and balance your macronutrients (protein, carbs, fats) to optimize muscle gain, fat loss, and athletic performance.',
    category: 'Health & Fitness',
    icon: Target,
  },
  {
    slug: 'understanding-bmi',
    title: 'Understanding BMI: History, Science, and Health Implications',
    description: 'Explore the origins of the Body Mass Index, clinical strengths, limitations, and how to accurately interpret your personal score.',
    category: 'Health & Fitness',
    icon: HeartPulse,
  },
  {
    slug: 'tdee-calculator-guide',
    title: 'How to Use a TDEE Calculator for Sustainable Weight Loss',
    description: 'Demystify Total Daily Energy Expenditure. Learn how basal metabolic rate and activity levels determine your daily calorie requirements.',
    category: 'Health & Fitness',
    icon: Dumbbell,
  },
    {
    slug: 'body-fat-percentage-guide',
    title: 'What Is Body Fat Percentage and How Is It Measured?',
    description: 'Compare the U.S. Navy circumference method with DEXA scans. Understand healthy body fat ranges for men and women.',
    category: 'Health & Fitness',
    icon: BrainCircuit,
  },
  {
    slug: 'calories-burned-guide',
    title: 'How Many Calories Do You Really Burn During Exercise?',
    description: 'Learn how MET values, body weight, and duration impact caloric burn during running, cycling, swimming, and weight lifting.',
    category: 'Health & Fitness',
    icon: Flame,
  },
  {
    slug: 'water-intake-guide',
    title: 'How Much Water Should You Drink Daily? Science-Backed Hydration',
    description: 'Calculate optimal fluid intake based on body weight, climate, and exercise level for physical and cognitive health.',
    category: 'Health & Fitness',
    icon: Droplet,
  },
  {
    slug: 'pregnancy-health-guide',
    title: 'Pregnancy Due Date & Trimester Milestones: Week-by-Week Guide',
    description: 'Understand Naegele’s rule, conception calculations, and key developmental markers throughout the three trimesters.',
    category: 'Health & Fitness',
    icon: Baby,
  },

  // Financial (14)
  {
    slug: 'sip-calculator-guide',
    title: 'How to Build Long-Term Wealth with a SIP Calculator',
    description: 'Understand the power of compound interest and systematic investment plans (SIP). Discover how small monthly contributions grow exponentially.',
    category: 'Financial',
    icon: TrendingUp,
  },
  {
    slug: 'financial-wellness-guide',
    title: 'Mastering Personal Finance: Essential Calculators for Budgeting',
    description: 'A step-by-step roadmap to achieving financial freedom, managing debt-to-income ratios, and building an automated savings strategy.',
    category: 'Financial',
    icon: DollarSign,
  },
  {
    slug: 'top-financial-calculators-for-financial-planning',
    title: 'Top Financial Calculators Every Modern Saver Needs in 2026',
    description: 'Discover the top financial calculation tools that simplify loan amortizations, retirement projections, and investment returns.',
    category: 'Financial',
    icon: Banknote,
  },
  {
    slug: 'loan-calculator-guide',
    title: 'How a Loan EMI Calculator Saves You Thousands on Interest',
    description: 'Uncover amortization schedules, prepayments, and loan terms to minimize total borrowing costs on personal and car loans.',
    category: 'Financial',
    icon: DollarSign,
  },
  {
    slug: 'compound-interest-guide',
    title: 'The Magic of Compound Interest: Grow Your Savings Faster',
    description: 'Learn Albert Einstein’s eighth wonder of the world. Real-world compounding formulas and wealth accumulation strategies.',
    category: 'Financial',
    icon: TrendingUp,
  },
  {
    slug: 'mortgage-payoff-guide',
    title: 'How Extra Mortgage Payments Can Cut Years Off Your Home Loan',
    description: 'See how bi-weekly payments and small principal additions dramatically reduce lifetime interest payments on your home loan.',
    category: 'Financial',
    icon: Banknote,
  },
  {
    slug: 'savings-goal-guide',
    title: 'How to Calculate and Achieve Your Personal Savings Goals',
    description: 'Calculate how much to save monthly for emergency funds, down payments, or dream vacations using compound growth.',
    category: 'Financial',
    icon: PiggyBank,
  },
  {
    slug: 'retirement-planning-guide',
    title: 'Retirement Planning Guide: How Much Do You Need to Retire comfortably?',
    description: 'Use the 4% rule, projected living expenses, and inflation assumptions to build a foolproof retirement nest egg.',
    category: 'Financial',
    icon: PiggyBank,
  },
  {
    slug: 'freelancer-tax-guide',
    title: 'Freelancer and Self-Employment Tax Guide: Estimating Your Liability',
    description: 'Understand self-employment tax, deductible expenses, quarterly estimated payments, and net profit calculations.',
    category: 'Financial',
    icon: Receipt,
  },
  {
    slug: 'debt-to-income-guide',
    title: 'Understanding Debt-to-Income Ratio (DTI) for Mortgages and Loans',
    description: 'Learn why lenders evaluate front-end and back-end DTI ratios and actionable steps to lower your score before applying.',
    category: 'Financial',
    icon: DollarSign,
  },
  {
    slug: 'crypto-profit-guide',
    title: 'How to Calculate Cryptocurrency Profit, Loss, and Capital Gains',
    description: 'Calculate return on investment, realized gains, cost basis, and trading fees for Bitcoin, Ethereum, and altcoins.',
    category: 'Financial',
    icon: TrendingUp,
  },
  {
    slug: 'vat-tax-guide',
    title: 'Understanding Value-Added Tax (VAT): Domestic and International Rates',
    description: 'Calculate gross price, net price, and input tax credits across UK, European, and international tax frameworks.',
    category: 'Financial',
    icon: Receipt,
  },
  {
    slug: 'investment-roi-guide-advanced',
    title: 'Advanced Investment Analysis: ROI, IRR, and NPV Explained',
    description: 'Deep dive into financial valuation metrics for entrepreneurs, real estate investors, and portfolio managers.',
    category: 'Financial',
    icon: TrendingUp,
  },
  {
    slug: 'salary-negotiation-guide',
    title: 'Salary Negotiation Guide: Converting Hourly, Monthly, and Annual Pay',
    description: 'Evaluate total compensation, benefits packages, bonus structures, and cost-of-living adjustments when negotiating.',
    category: 'Financial',
    icon: Briefcase,
  },

  // Math & Science (5)
  {
    slug: 'simplifying-complex-math',
    title: 'Simplifying Complex Math: Everyday Applications of Algebra & Geometry',
    description: 'Make numbers intuitive. From percentages and fractions to trigonometry, explore how online math solvers save time.',
    category: 'Math & Science',
    icon: Calculator,
  },
  {
    slug: 'triangle-area-guide',
    title: 'How to Calculate the Area of Any Triangle with Step-by-Step Proofs',
    description: 'Master Heron’s formula, base and height calculations, and equilateral triangle geometry with clear examples.',
    category: 'Math & Science',
    icon: Calculator,
  },
  {
    slug: 'percentage-calculator-guide',
    title: 'Everyday Percentage Calculations: Discounts, Increases, and Changes',
    description: 'Quick mental math tricks and formulas to calculate percentage increase, decrease, discounts, and sales tax effortlessly.',
    category: 'Math & Science',
    icon: Percent,
  },
  {
    slug: 'fraction-calculator-guide',
    title: 'Adding, Subtracting, Multiplying, and Dividing Fractions Explained',
    description: 'A friendly guide to common denominators, improper fractions, and mixed numbers with step-by-step solutions.',
    category: 'Math & Science',
    icon: Divide,
  },
  {
    slug: 'statistics-calculator-guide',
    title: 'Understanding Statistics: Mean, Median, Mode, Variance, and Deviation',
    description: 'Master core statistical metrics for data analysis, research studies, and academic coursework with interactive examples.',
    category: 'Math & Science',
    icon: Sigma,
  },

  // Lifestyle & Everyday (3)
  {
    slug: 'age-calculator-guide',
    title: 'Calculating Exact Age in Years, Months, Days, and Hours',
    description: 'Discover the calendrical mathematics of leap years, planetary rotations, and calculating precise age milestones.',
    category: 'Lifestyle',
    icon: Calendar,
  },
  {
    slug: 'fuel-cost-guide',
    title: 'How to Calculate Fuel Costs for Road Trips and Daily Commutes',
    description: 'Calculate fuel consumption based on distance, vehicle MPG, and current gas prices to budget road trips effectively.',
    category: 'Lifestyle',
    icon: Fuel,
  },
  {
    slug: 'discount-shopping-guide',
    title: 'Smart Shopping: How to Calculate Stacked Discounts and Real Savings',
    description: 'Master combined percentage sales, coupon codes, and clearance markdowns to determine real savings before checkout.',
    category: 'Lifestyle',
    icon: ShoppingBag,
  },
  {
    slug: 'mid-market-exchange-rate-vs-bank-markup',
    title: 'Mid-Market Exchange Rate vs Bank Markup Guide',
    description: 'Learn how the mid-market exchange rate differs from bank markups in the US and UK, with worked USD and GBP transfer examples.',
    category: 'Finance',
    icon: Banknote,
  },
  {
    slug: 'extra-mortgage-payment-interest-savings',
    title: 'Extra Mortgage Payments: Interest Savings Guide',
    description: 'Discover how extra mortgage payments slash interest costs and shave years off US and UK home loans, with worked USD and GBP examples.',
    category: 'Finance',
    icon: DollarSign,
  },
  {
    slug: 'us-401k-roth-ira-vs-uk-isa-investing',
    title: 'US 401(k) & Roth IRA vs UK ISA Investing Guide',
    description: 'Compare US 401(k) and Roth IRA accounts against UK Stocks & Shares ISAs and SIPPs, including tax relief and worked USD/GBP examples.',
    category: 'Finance',
    icon: TrendingUp,
  },
  {
    slug: 'dollar-cost-averaging-vs-lump-sum-guide',
    title: 'Dollar-Cost Averaging vs Lump Sum Investing',
    description: 'Compare dollar-cost averaging (DCA) vs lump sum investing using historical market data, behavioural psychology, and worked USD/GBP examples.',
    category: 'Finance',
    icon: PiggyBank,
  },
  {
    slug: 'apr-vs-interest-rate-personal-loans',
    title: 'APR vs Interest Rate on Personal Loans Guide',
    description: 'Understand the difference between APR and interest rate on US and UK personal loans, including origination fees and worked USD/GBP examples.',
    category: 'Finance',
    icon: Percent,
  },
  {
    slug: 'profit-margin-vs-markup-formula',
    title: 'Profit Margin vs Markup: Formula & Examples',
    description: 'Learn the exact difference between profit margin and markup with simple formulas, a conversion chart, and worked USD and GBP examples.',
    category: 'Finance',
    icon: Briefcase,
  },
  {
    slug: 'hysa-apy-vs-uk-aer-savings-guide',
    title: 'US HYSA (APY) vs UK Savings (AER) Guide',
    description: 'Compare US High-Yield Savings Accounts (APY) with UK Easy Access & Cash ISA accounts (AER), including compounding and FDIC/FSCS protection.',
    category: 'Finance',
    icon: PiggyBank,
  },
  {
    slug: 'met-values-exercise-chart-guide',
    title: 'MET Values & Exercise Calorie Burn Chart Guide',
    description: 'Learn how MET values calculate calories burned during running, cycling, swimming, and walking, with a complete exercise chart.',
    category: 'Health & Fitness',
    icon: Flame,
  },
  {
    slug: 'mifflin-st-jeor-vs-katch-mcardle-bmr',
    title: 'Mifflin-St Jeor vs Katch-McArdle BMR Guide',
    description: 'Compare the Mifflin-St Jeor and Katch-McArdle BMR equations to find which calorie formula is most accurate for your body composition.',
    category: 'Health & Fitness',
    icon: Dumbbell,
  },
  {
    slug: 'us-navy-body-fat-formula-accuracy',
    title: 'US Navy Body Fat Formula: Accuracy & Guide',
    description: 'Learn how the US Navy circumference body fat formula works, how accurate it is compared to DEXA scans, and how to measure at home.',
    category: 'Health & Fitness',
    icon: HeartPulse,
  },
  {
    slug: 'protein-intake-fat-loss-macro-guide',
    title: 'Protein Intake for Fat Loss: Macro Guide',
    description: 'Learn how much protein you need per day for fat loss and muscle retention, with worked gram targets in pounds and kilograms.',
    category: 'Health & Fitness',
    icon: Target,
  },
  {
    slug: 'pregnancy-due-date-naegele-vs-ivf-guide',
    title: 'Pregnancy Due Date: Naegele Rule vs IVF Guide',
    description: 'Learn how pregnancy due dates are calculated using Naegele’s Rule (LMP) versus IVF embryo transfer dates.',
    category: 'Health & Fitness',
    icon: Baby,
  },
  {
    slug: 'uk-mpg-vs-us-mpg-fuel-cost-guide',
    title: 'UK MPG vs US MPG: Fuel Cost & Conversion Guide',
    description: 'Why is UK MPG 20% higher than US MPG? Learn the exact gallon difference, conversion formulas, and worked USD/GBP fuel cost examples.',
    category: 'Lifestyle',
    icon: Fuel,
  },
  {
    slug: 'us-tipping-vs-uk-service-charge-guide',
    title: 'US Tipping vs UK Service Charge Etiquette Guide',
    description: 'Compare US tipping norms (18%-22% pre-tax) with UK discretionary service charges (10%-12.5%), with worked USD and GBP bill examples.',
    category: 'Lifestyle',
    icon: Receipt,
  },
  {
    slug: 'sample-vs-population-standard-deviation',
    title: 'Sample vs Population Standard Deviation Guide',
    description: 'Learn when to divide by n vs n-1 (Bessel’s correction) in sample vs population standard deviation, with worked examples.',
    category: 'Math',
    icon: Sigma,
  },
];

const CATEGORIES = [
  'All',
  'Financial',
  'Health & Fitness',
  'Math & Science',
  'Lifestyle'
];

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredPosts = useMemo(() => {
    if (selectedCategory === 'All') return ALL_BLOG_POSTS;
    return ALL_BLOG_POSTS.filter((post) => post.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <>
      <Seo
        title="Blog - Tips, Guides & Insights | CalcZoon"
        description="Explore the CalcZoon Blog for expert insights, practical mathematical guides, and tips on using our free online calculators to manage finances, health, and everyday calculations."
        canonicalUrl="/blog"
      />
      <div className="container mx-auto px-4 py-12">
        <motion.div 
          initial={{ opacity: 1, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">The CalcZoon Blog</h1>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto">
            Practical mathematical guides, financial formulas, and evidence-based health insights to help you make informed decisions.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {CATEGORIES.map((cat) => {
            const count = cat === 'All' 
              ? ALL_BLOG_POSTS.length 
              : ALL_BLOG_POSTS.filter((p) => p.category === cat).length;
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-primary text-slate-950 shadow-md shadow-primary/20 scale-105'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700/60'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        {/* Articles Count Status */}
        <div className="text-slate-400 text-sm text-center mb-8">
          Showing {filteredPosts.length} of {ALL_BLOG_POSTS.length} educational guides
        </div>
        
        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post, index) => {
              const Icon = post.icon;
              return (
                <motion.div
                  key={post.slug}
                  layout
                  initial={{ opacity: 1, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25, delay: index * 0.02 }}
                >
                  <Link to={`/blog/${post.slug}`} className="block h-full group">
                    <Card className="bg-slate-800/40 border-slate-700/60 h-full overflow-hidden hover:border-primary/50 hover:bg-slate-800/70 transition-all duration-300 flex flex-col">
                      <CardContent className="p-6 flex flex-col flex-grow">
                        <div className="flex items-center justify-between text-xs text-primary mb-3">
                          <div className="flex items-center font-semibold bg-primary/10 px-2.5 py-1 rounded-md">
                            <Icon className="w-3.5 h-3.5 mr-1.5" />
                            <span>{post.category}</span>
                          </div>
                        </div>
                        <h2 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors line-clamp-2">
                          {post.title}
                        </h2>
                        <p className="text-slate-300 mb-6 text-sm line-clamp-3 leading-relaxed">
                          {post.description}
                        </p>
                        <div className="font-semibold text-primary text-sm flex items-center mt-auto pt-4 border-t border-slate-700/50 group-hover:translate-x-1 transition-transform">
                          Read Guide <ArrowRight className="ml-2 h-4 w-4" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
};

export default Blog;
