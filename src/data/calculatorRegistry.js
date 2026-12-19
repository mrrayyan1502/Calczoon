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
    title: 'BMI Calculator: Check Body Mass Index Online',
    description: 'Calculate your Body Mass Index (BMI) instantly. Understand your weight category with our free, easy-to-use BMI checker for men and women.',
    canonicalUrl: 'https://calczoon.com/health/bmi-calculator',
    category: 'Health & Fitness',
    component: BMICalculator,
  },
  'tdee-calculator': {
    title: 'TDEE Calculator: Total Daily Energy Expenditure',
    description: 'Calculate your Total Daily Energy Expenditure (TDEE) and BMR. Learn your maintenance calories to lose weight, gain muscle, or maintain.',
    canonicalUrl: 'https://calczoon.com/health/tdee-calculator',
    category: 'Health & Fitness',
    component: TDEECalculator,
  },
  'macro-calculator': {
    title: 'Macro Calculator: Daily Protein, Carbs & Fats',
    description: 'Calculate your optimal macronutrient breakdown for cutting, bulking, or maintaining weight based on your body and fitness goals.',
    canonicalUrl: 'https://calczoon.com/health/macro-calculator',
    category: 'Health & Fitness',
    component: MacroCalculator,
  },
  'body-fat-calculator': {
    title: 'Body Fat Calculator: US Navy Circumference Method',
    description: 'Estimate your body fat percentage and lean body mass accurately using waist, neck, hip, and height measurements.',
    canonicalUrl: 'https://calczoon.com/health/body-fat-calculator',
    category: 'Health & Fitness',
    component: BodyFatCalculator,
  },
  'calories-burned-calculator': {
    title: 'Calories Burned Calculator: Exercise & MET Tracker',
    description: 'Estimate calories burned across running, cycling, swimming, walking, and gym workouts based on your weight and duration.',
    canonicalUrl: 'https://calczoon.com/health/calories-burned-calculator',
    category: 'Health & Fitness',
    component: CaloriesBurnedCalculator,
  },
  'water-intake-calculator': {
    title: 'Water Intake Calculator: Daily Hydration Needs',
    description: 'Calculate your optimal daily water intake based on body weight, daily activity level, and climate conditions.',
    canonicalUrl: 'https://calczoon.com/health/water-intake-calculator',
    category: 'Health & Fitness',
    component: WaterIntakeCalculator,
  },
  'pregnancy-due-date-calculator': {
    title: 'Pregnancy Due Date Calculator: Naegele\'s Rule',
    description: 'Calculate your estimated due date, gestational age, and trimester milestones using Naegele\'s rule, conception date, or IVF embryo transfer.',
    canonicalUrl: 'https://calczoon.com/health/pregnancy-due-date-calculator',
    category: 'Health & Fitness',
    component: PregnancyDueDateCalculator,
  },
};

export const financialCalculators = {
  'mortgage-calculator': {
    title: '15 & 30-Year Fixed Mortgage Calculator (US & UK)',
    description: 'Calculate 15-year vs 30-year fixed mortgage payments, extra principal savings, total interest, and full amortization schedules in USD ($) or GBP (£).',
    canonicalUrl: 'https://calczoon.com/financial/mortgage-calculator',
    category: 'Financial',
    component: MortgageCalculator,
  },
  'loan-calculator': {
    title: 'Loan Calculator: Monthly Payment, APR & Total Interest',
    description: 'Calculate monthly loan payments, APR borrowing costs, and payoff schedules for personal, auto, student, and business loans in USD ($) and GBP (£).',
    canonicalUrl: 'https://calczoon.com/financial/loan-calculator',
    category: 'Financial',
    component: LoanCalculator,
  },
  'compound-interest-calculator': {
    title: 'Compound Interest Calculator: Investment Growth',
    description: 'Calculate how regular investments and compound interest multiply your wealth over 5, 10, 20, or 30 years.',
    canonicalUrl: 'https://calczoon.com/financial/compound-interest-calculator',
    category: 'Financial',
    component: CompoundInterestCalculator,
  },
  'currency-converter': {
    title: 'Currency Converter: Real-Time Global Exchange Rates',
    description: 'Convert USD, GBP, EUR, CAD, AUD and 150+ world currencies instantly with up-to-date mid-market foreign exchange rates.',
    canonicalUrl: 'https://calczoon.com/financial/currency-converter',
    category: 'Financial',
    component: CurrencyConverter,
  },
  'savings-calculator': {
    title: 'Savings Goal Calculator: Plan Deposits & Interest',
    description: 'Calculate how much you need to save each month with compound interest to achieve your financial milestones.',
    canonicalUrl: 'https://calczoon.com/financial/savings-calculator',
    category: 'Financial',
    component: SavingsCalculator,
  },
  'retirement-calculator': {
    title: 'Retirement Savings Calculator: Project Your Nest Egg',
    description: 'Determine if you are on track for retirement. Project your future nest egg, inflation impact, and sustainable withdrawal rates.',
    canonicalUrl: 'https://calczoon.com/financial/retirement-calculator',
    category: 'Financial',
    component: RetirementCalculator,
  },
  'sip-calculator': {
    title: 'Dollar-Cost Averaging & SIP Calculator: Monthly Investment Returns',
    description: 'Calculate expected returns and maturity value for systematic monthly investing (Dollar-Cost Averaging in USD $ and Pound-Cost Averaging in GBP £) with compound interest.',
    canonicalUrl: 'https://calczoon.com/financial/sip-calculator',
    category: 'Financial',
    component: SipCalculator,
  },
};

export const mathCalculators = {
  'percentage-calculator': {
    title: 'Percentage Calculator: Percent Off, Change & Ratio',
    description: 'Solve any percentage problem instantly: find what percent X is of Y, percentage increase or decrease, and sales discounts.',
    canonicalUrl: 'https://calczoon.com/math/percentage-calculator',
    category: 'Math & Science',
    component: PercentageCalculator,
  },
  'fraction-calculator': {
    title: 'Fraction Calculator: Add, Subtract & Simplify',
    description: 'Solve fractions with step-by-step arithmetic, mixed numbers, simplify common denominators, and decimal conversion.',
    canonicalUrl: 'https://calczoon.com/math/fraction-calculator',
    category: 'Math & Science',
    component: FractionCalculator,
  },
  'scientific-calculator': {
    title: 'Free Online Scientific Calculator — Sin, Cos, Log & History',
    description: 'Use our free online scientific calculator for trigonometry (sin, cos, tan), logarithms, roots, fractions, and instant calculation history. No signup required.',
    canonicalUrl: 'https://calczoon.com/math/scientific-calculator',
    category: 'Math & Science',
    component: ScientificCalculator,
  },
  'triangle-calculator': {
    title: 'Triangle Calculator — Area, Sides & Angles Step-by-Step',
    description: 'Solve any triangle (SSS, SAS, ASA, AAS) using Heron’s formula and the Law of Cosines with instant area, perimeter, and angle proofs.',
    canonicalUrl: 'https://calczoon.com/math/triangle-calculator',
    category: 'Math & Science',
    component: TriangleCalculator,
  },
  'statistics-calculator': {
    title: 'Statistics Calculator: Mean, Median, Mode & Std Dev',
    description: 'Analyze sample and population data sets instantly. Calculate standard deviation, variance, range, and quartiles.',
    canonicalUrl: 'https://calczoon.com/math/statistics-calculator',
    category: 'Math & Science',
    component: StatisticsCalculator,
  },
};

export const lifestyleCalculators = {
  'age-calculator': {
    title: 'Age Calculator: Exact Age in Years, Months & Days',
    description: 'Find your precise age down to the day, hours, and minutes from your date of birth, with upcoming birthday countdown.',
    canonicalUrl: 'https://calczoon.com/lifestyle/age-calculator',
    category: 'Lifestyle & Everyday',
    component: AgeCalculator,
  },
  'discount-calculator': {
    title: 'Discount Calculator: Calculate Percent Off & Savings',
    description: 'Find final discounted price and total dollar savings with single or double stacked sales promotions and local taxes.',
    canonicalUrl: 'https://calczoon.com/lifestyle/discount-calculator',
    category: 'Lifestyle & Everyday',
    component: DiscountCalculator,
  },
  'tip-calculator': {
    title: 'Tip & Catering Gratuity Calculator — Split Bills Fast',
    description: 'Calculate restaurant, delivery, and catering tips (15%, 18%, 20%+) pre-tax or post-tax and split group bills fairly in seconds.',
    canonicalUrl: 'https://calczoon.com/lifestyle/tip-calculator',
    category: 'Lifestyle & Everyday',
    component: TipCalculator,
  },
  'date-calculator': {
    title: 'Date Calculator: Days Between Dates & Calendar Math',
    description: 'Calculate exact calendar duration between two dates in years, months, and days, or add/subtract business days.',
    canonicalUrl: 'https://calczoon.com/lifestyle/date-calculator',
    category: 'Lifestyle & Everyday',
    component: DateCalculator,
  },
  'unit-converter': {
    title: 'Unit Converter: Length, Weight, Temp & Volume',
    description: 'Fast, accurate conversions between metric and imperial systems: meters, feet, kilograms, pounds, Celsius, and Fahrenheit.',
    canonicalUrl: 'https://calczoon.com/lifestyle/unit-converter',
    category: 'Lifestyle & Everyday',
    component: UnitConverter,
  },
  'fuel-cost-calculator': {
    title: 'Fuel Cost Calculator: Gas Price & Trip Mileage',
    description: 'Calculate total gas expenses and cost per person for road trips based on travel distance, vehicle MPG, and fuel prices.',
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
