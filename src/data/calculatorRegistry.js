// 1. Health & Fitness Calculators (7)
import BMICalculator from '@/views/calculators/health/BMICalculator';
import TDEECalculator from '@/views/calculators/health/TDEECalculator';
import MacroCalculator from '@/views/calculators/health/MacroCalculator';
import BodyFatCalculator from '@/views/calculators/health/BodyFatCalculator';
import CaloriesBurnedCalculator from '@/views/calculators/health/CaloriesBurnedCalculator';
import WaterIntakeCalculator from '@/views/calculators/health/WaterIntakeCalculator';
import PregnancyDueDateCalculator from '@/views/calculators/health/PregnancyDueDateCalculator';

// 2. Financial Calculators (7)
import MortgageCalculator from '@/views/calculators/financial/MortgageCalculator';
import LoanCalculator from '@/views/calculators/financial/LoanCalculator';
import CompoundInterestCalculator from '@/views/calculators/financial/CompoundInterestCalculator';
import CurrencyConverter from '@/views/calculators/financial/CurrencyConverter';
import SavingsCalculator from '@/views/calculators/financial/SavingsCalculator';
import RetirementCalculator from '@/views/calculators/financial/RetirementCalculator';
import SipCalculator from '@/views/calculators/financial/SipCalculator';

// 3. Math & Science Calculators (5)
import PercentageCalculator from '@/views/calculators/math/PercentageCalculator';
import FractionCalculator from '@/views/calculators/math/FractionCalculator';
import ScientificCalculator from '@/views/calculators/math/ScientificCalculator';
import TriangleCalculator from '@/views/calculators/math/TriangleCalculator';
import StatisticsCalculator from '@/views/calculators/math/StatisticsCalculator';

// 4. Lifestyle & Everyday Calculators (6)
import AgeCalculator from '@/views/calculators/other/AgeCalculator';
import DiscountCalculator from '@/views/calculators/other/DiscountCalculator';
import TipCalculator from '@/views/calculators/lifestyle/TipCalculator';
import DateCalculator from '@/views/calculators/lifestyle/DateCalculator';
import UnitConverter from '@/views/calculators/other/UnitConverter';
import FuelCostCalculator from '@/views/calculators/other/FuelCostCalculator';

export const healthCalculators = {
  'bmi-calculator': {
    title: 'BMI Calculator: Body Mass Index for Adults (US & UK)',
    description: 'Calculate your Body Mass Index (BMI) in pounds/feet or kg/cm using WHO and CDC adult weight categories, plus practical waist-to-height context.',
    canonicalUrl: 'https://calczoon.com/health/bmi-calculator',
    category: 'Health & Fitness',
    component: BMICalculator,
  },
  'tdee-calculator': {
    title: 'TDEE & BMR Calculator — Mifflin-St Jeor & Katch Tool',
    description: 'Estimate basal metabolic rate (BMR) and Total Daily Energy Expenditure (TDEE) using Mifflin-St Jeor or Katch-McArdle equations for maintenance or cuts.',
    canonicalUrl: 'https://calczoon.com/health/tdee-calculator',
    category: 'Health & Fitness',
    component: TDEECalculator,
  },
  'macro-calculator': {
    title: 'Macro Calculator: Daily Protein, Carbs & Fat Grams',
    description: 'Convert your daily calorie target into exact protein, carbohydrate, and fat grams using balanced, high-protein, or low-carb macronutrient splits.',
    canonicalUrl: 'https://calczoon.com/health/macro-calculator',
    category: 'Health & Fitness',
    component: MacroCalculator,
  },
  'body-fat-calculator': {
    title: 'Body Fat Calculator: U.S. Navy Circumference Method',
    description: 'Estimate body fat percentage and lean mass from waist, neck, hip, and height measurements using Hodgdon & Beckett U.S. Navy regression equations.',
    canonicalUrl: 'https://calczoon.com/health/body-fat-calculator',
    category: 'Health & Fitness',
    component: BodyFatCalculator,
  },
  'calories-burned-calculator': {
    title: 'Calories Burned Calculator — MET Exercise Estimator',
    description: 'Estimate calories burned per workout from body weight, activity MET value, and duration across running, cycling, swimming, walking, and gym work.',
    canonicalUrl: 'https://calczoon.com/health/calories-burned-calculator',
    category: 'Health & Fitness',
    component: CaloriesBurnedCalculator,
  },
  'water-intake-calculator': {
    title: 'Water Intake Calculator: Daily Hydration Estimator',
    description: 'Estimate daily fluid needs in litres and ounces from body weight and exercise minutes using a 35 mL/kg rule of thumb alongside NHS/IOM notes.',
    canonicalUrl: 'https://calczoon.com/health/water-intake-calculator',
    category: 'Health & Fitness',
    component: WaterIntakeCalculator,
  },
  'pregnancy-due-date-calculator': {
    title: 'Pregnancy Due Date Calculator — LMP, Cycle & IVF Tool',
    description: 'Estimate your due date from Last Menstrual Period (Naegele and Parikh cycle adjustment), conception date, or Day-3 and Day-5 IVF embryo transfers.',
    canonicalUrl: 'https://calczoon.com/health/pregnancy-due-date-calculator',
    category: 'Health & Fitness',
    component: PregnancyDueDateCalculator,
  },
};

export const financialCalculators = {
  'mortgage-calculator': {
    title: '15 & 30-Year Fixed Mortgage Calculator for US & UK',
    description: 'Calculate 15-year vs 30-year fixed mortgage monthly P&I payments, total interest, and total loan cost in USD ($) or GBP (£) with worked examples.',
    canonicalUrl: 'https://calczoon.com/financial/mortgage-calculator',
    category: 'Financial',
    component: MortgageCalculator,
  },
  'loan-calculator': {
    title: 'Loan EMI Calculator: Monthly Payment, APR & Interest',
    description: 'Calculate monthly loan payments, total interest, and payoff schedules for personal, auto, and business loans in USD ($) or GBP (£) with 0% handling.',
    canonicalUrl: 'https://calczoon.com/financial/loan-calculator',
    category: 'Financial',
    component: LoanCalculator,
  },
  'compound-interest-calculator': {
    title: 'Compound Interest Calculator with Monthly Deposits',
    description: 'Model compound investment growth with initial principal, monthly contributions, and daily, monthly, quarterly, or annual compounding frequencies.',
    canonicalUrl: 'https://calczoon.com/financial/compound-interest-calculator',
    category: 'Financial',
    component: CompoundInterestCalculator,
  },
  'currency-converter': {
    title: 'Currency Converter: Daily ECB Reference Exchange Rates',
    description: 'Convert USD, GBP, EUR, CAD, AUD, and global currencies using ECB daily reference rates to compare against bank or card foreign exchange markups.',
    canonicalUrl: 'https://calczoon.com/financial/currency-converter',
    category: 'Financial',
    component: CurrencyConverter,
  },
  'savings-calculator': {
    title: 'Savings Goal Calculator: Monthly Deposit & Interest',
    description: 'Calculate how much an initial deposit and regular monthly contributions grow over time with compound interest in USD ($) or GBP (£) accounts.',
    canonicalUrl: 'https://calczoon.com/financial/savings-calculator',
    category: 'Financial',
    component: SavingsCalculator,
  },
  'retirement-calculator': {
    title: 'Retirement Savings Calculator: Nest Egg & 4% Planner',
    description: 'Project your retirement nest egg from current age, savings, monthly contributions, and expected return, plus an annual 4% withdrawal estimate.',
    canonicalUrl: 'https://calczoon.com/financial/retirement-calculator',
    category: 'Financial',
    component: RetirementCalculator,
  },
  'sip-calculator': {
    title: 'Monthly Investment & SIP Calculator — DCA Growth Tool',
    description: 'Project future portfolio value for regular monthly investing (SIP, Dollar-Cost, and Pound-Cost Averaging) in USD ($) or GBP (£) with compounding.',
    canonicalUrl: 'https://calczoon.com/financial/sip-calculator',
    category: 'Financial',
    component: SipCalculator,
  },
};

export const mathCalculators = {
  'percentage-calculator': {
    title: 'Percentage Calculator: Percent Of, Change & Markup',
    description: 'Solve percentage of a number, what percent X is of Y, and percentage increase or decrease instantaneously with clear step-by-step math formulas.',
    canonicalUrl: 'https://calczoon.com/math/percentage-calculator',
    category: 'Math & Science',
    component: PercentageCalculator,
  },
  'fraction-calculator': {
    title: 'Fraction Calculator: Add, Subtract, Multiply & Divide',
    description: 'Add, subtract, multiply, and divide fractions with Euclidean GCD simplification, mixed number equivalents, and exact decimal conversions online.',
    canonicalUrl: 'https://calczoon.com/math/fraction-calculator',
    category: 'Math & Science',
    component: FractionCalculator,
  },
  'scientific-calculator': {
    title: 'Scientific Calculator Online: Free Sin, Cos, Log, History',
    description: 'Calculate sin, cos, tan, logarithms, roots, powers, and parentheses in DEG or RAD mode with instant local calculation history and no signup.',
    canonicalUrl: 'https://calczoon.com/math/scientific-calculator',
    category: 'Math & Science',
    component: ScientificCalculator,
  },
  'triangle-calculator': {
    title: 'Triangle Calculator: Solve Area, Sides & Angles (SSS, SAS)',
    description: 'Solve triangles using Heron’s formula, SSS, SAS, ASA, and right-triangle trigonometry with instant area, perimeter, and angle calculations online.',
    canonicalUrl: 'https://calczoon.com/math/triangle-calculator',
    category: 'Math & Science',
    component: TriangleCalculator,
  },
  'statistics-calculator': {
    title: 'Statistics Calculator: Mean, Median, Mode & Std Dev',
    description: 'Compute mean, median, mode, range, and both sample (n - 1 Bessel correction) and population (N) variance and standard deviation from any dataset.',
    canonicalUrl: 'https://calczoon.com/math/statistics-calculator',
    category: 'Math & Science',
    component: StatisticsCalculator,
  },
};

export const lifestyleCalculators = {
  'age-calculator': {
    title: 'Age Calculator: Exact Age in Years, Months and Days',
    description: 'Calculate exact chronological age in years, months, weeks, and days from any birth date, handling leap years and upcoming birthday countdowns.',
    canonicalUrl: 'https://calczoon.com/lifestyle/age-calculator',
    category: 'Lifestyle & Everyday',
    component: AgeCalculator,
  },
  'discount-calculator': {
    title: 'Discount Calculator for Stacked Coupons & Sales Tax',
    description: 'Calculate final checkout price and total savings after a primary discount, a second stackable promo code, and local state or VAT sales taxes.',
    canonicalUrl: 'https://calczoon.com/lifestyle/discount-calculator',
    category: 'Lifestyle & Everyday',
    component: DiscountCalculator,
  },
  'tip-calculator': {
    title: 'Tip & Bill Splitter Calculator — Gratuity & Group Split',
    description: 'Calculate restaurant and delivery tips (15%, 18%, 20%+) pre-tax or post-tax and split group dining bills evenly in USD ($) or GBP (£) online.',
    canonicalUrl: 'https://calczoon.com/lifestyle/tip-calculator',
    category: 'Lifestyle & Everyday',
    component: TipCalculator,
  },
  'date-calculator': {
    title: 'Date Calculator: Days Between Two Dates & Add Days',
    description: 'Count exact calendar days, weeks, and months between two dates or add and subtract days from any start date, including leap-year day counts.',
    canonicalUrl: 'https://calczoon.com/lifestyle/date-calculator',
    category: 'Lifestyle & Everyday',
    component: DateCalculator,
  },
  'unit-converter': {
    title: 'Unit Converter: Metric, US Customary & UK Imperial',
    description: 'Convert length, weight, volume, area, speed, and temperature across Metric, US Customary, and UK Imperial units using NIST SP 811 conversions.',
    canonicalUrl: 'https://calczoon.com/lifestyle/unit-converter',
    category: 'Lifestyle & Everyday',
    component: UnitConverter,
  },
  'fuel-cost-calculator': {
    title: 'Fuel Cost Calculator: Trip Gas & MPG Split Estimator',
    description: 'Calculate total road trip fuel cost and per-passenger split from trip distance, vehicle MPG or L/100km efficiency, and local pump fuel prices.',
    canonicalUrl: 'https://calczoon.com/lifestyle/fuel-cost-calculator',
    category: 'Lifestyle & Everyday',
    component: FuelCostCalculator,
  },
};

// Top 25 Curated Calculators
export const allCalculators = {
  ...financialCalculators,
  ...healthCalculators,
  ...mathCalculators,
  ...lifestyleCalculators,
};
