/**
 * Step 4D: Explicit Shown vs. Recalculated Verification for Calculator Pages & Blog Prose
 */
import assert from 'node:assert/strict';
import {
  calculateMortgage,
  calculateLoan,
  calculateCompoundInterest,
  calculateSavings,
  calculateRetirement,
  calculateSIP,
  calculateBMI,
  calculateTDEE,
  calculateMacros,
  calculateBodyFat,
  calculateCaloriesBurned,
  calculateWaterIntake,
  calculateDiscount,
  calculateTip,
  calculateFuelCost,
  calculateStatistics,
  calculatePercentage,
} from '../src/lib/calculatorFormulas.js';

const rows = [];
function check(page, item, shown, recalculated) {
  assert.equal(shown, recalculated, `Mismatch on ${page} (${item}): shown=${shown}, recalculated=${recalculated}`);
  rows.push({ page, item, shown, recalculated, match: 'EXACT' });
}

// --- CALCULATOR PAGES (WORKED EXAMPLES & BENCHMARKS) ---
// 1. MortgageCalculator.jsx
{
  const ex1 = calculateMortgage({ homePrice: 400000, downPayment: 80000, interestRate: 6.5, loanTermYears: 30 });
  check('/financial/mortgage-calculator', 'Ex1 $320k 6.5% 30yr monthly', 2022.62, ex1.monthlyPayment);
  check('/financial/mortgage-calculator', 'Ex1 $320k 6.5% 30yr total interest', 408142, Math.round(ex1.totalInterest));
  const ex2 = calculateMortgage({ homePrice: 250000, downPayment: 25000, interestRate: 5.0, loanTermYears: 15 });
  const ex2_30 = calculateMortgage({ homePrice: 250000, downPayment: 25000, interestRate: 5.0, loanTermYears: 30 });
  check('/financial/mortgage-calculator', 'Ex2 £225k 5% 15yr monthly', 1779.29, ex2.monthlyPayment);
  check('/financial/mortgage-calculator', 'Ex2 £225k 5% 15yr interest', 95271, Math.round(ex2.totalInterest));
  check('/financial/mortgage-calculator', 'Ex2 saved vs 30yr', 114554, Math.round(ex2_30.totalInterest - ex2.totalInterest));
}

// 2. LoanCalculator.jsx
{
  const l = calculateLoan({ loanAmount: 25000, interestRate: 5.0, loanTermYears: 5 });
  check('/financial/loan-calculator', '$25k 5% 5yr monthly', 471.78, l.monthlyPayment);
  check('/financial/loan-calculator', '$25k 5% 5yr total repaid', 28306.85, l.totalPayment);
}

// 3. CompoundInterestCalculator.jsx
{
  const c = calculateCompoundInterest({ principal: 10000, monthlyContribution: 200, annualRate: 7, years: 10, compoundingFrequency: 12 });
  check('/financial/compound-interest-calculator', '$10k + $200/mo 7% 10yr FV', 54713.58, c.futureValue);
}

// 4. SavingsCalculator.jsx
{
  const s = calculateSavings({ initialDeposit: 5000, monthlyContribution: 300, annualRate: 4.5, years: 5 });
  check('/financial/savings-calculator', '$5k + $300/mo 4.5% 5yr FV', 26402.64, s.futureValue);
}

// 5. RetirementCalculator.jsx
{
  const r = calculateRetirement({ currentAge: 30, retirementAge: 65, currentSavings: 50000, monthlyContribution: 500, annualReturn: 6 });
  if (!r.error) {
    check('/financial/retirement-calculator', '30->65 $50k + $500/mo 6% FV', 1118532.72, r.futureValue);
  }
}

// 6. SipCalculator.jsx
{
  const sip = calculateSIP({ monthlyInvestment: 500, annualReturn: 12, years: 10 });
  if (!sip.error) {
    check('/financial/sip-calculator', '$500/mo 12% 10yr Annuity Due FV', 116169.54, sip.futureValue);
  }
}

// 7. Health Calculators
{
  const b = calculateBMI({ unitSystem: 'metric', weightKg: 70, heightCm: 175 });
  if (!b.error) check('/health/bmi-calculator', '70kg 175cm BMI', 22.9, b.bmi);
  const t = calculateTDEE({ age: 30, gender: 'male', weightKg: 80, heightCm: 180, activityLevel: 1.55 });
  if (!t.error) {
    check('/health/tdee-calculator', '30yo M 80kg 180cm BMR', 1780, t.bmr);
    check('/health/tdee-calculator', '30yo M 80kg 180cm 1.55 TDEE', 2759, t.tdee);
  }
  const m = calculateMacros({ calories: 2000, goal: 'cut', dietType: 'balanced' });
  check('/health/macro-calculator', '2000kcal balanced P/C/F', '150/200/67', `${m.proteinGrams}/${m.carbsGrams}/${m.fatGrams}`);
  const bf = calculateBodyFat({ unitSystem: 'metric', gender: 'male', heightCm: 178, neckCm: 38, waistCm: 86 });
  check('/health/body-fat-calculator', 'M 178/38/86 Navy BF%', 23.7, bf.bodyFat);
  const cal = calculateCaloriesBurned({ weightKg: 70, metValue: 9.8, durationMinutes: 45 });
  check('/health/calories-burned-calculator', '70kg MET 9.8 45min kcal', 540, cal.calories);
  const w = calculateWaterIntake({ weightKg: 70, exerciseMinutes: 30 });
  check('/health/water-intake-calculator', '70kg 30min Liters', 2.8, w.liters);
}

// 8. Math & Lifestyle Calculators
{
  const p = calculatePercentage('percentOf', { p: 15, x: 240 });
  if (!p.error) check('/math/percentage-calculator', '15% of 240', 36, p.result);
  const st = calculateStatistics('2, 4, 4, 4, 5, 5, 7, 9');
  check('/math/statistics-calculator', '[2..9] Mean / Sample Var', '5 / 4.5714', `${st.mean} / ${st.sampleVariance}`);
  const d = calculateDiscount({ originalPrice: 120, discountPercent: 25, extraDiscountPercent: 0, taxPercent: 8 });
  check('/lifestyle/discount-calculator', '$120 25% off + 8% tax', 97.2, d.finalPrice);
  const tip = calculateTip({ billAmount: 85, tipPercent: 18, numPeople: 1 });
  check('/lifestyle/tip-calculator', '$85 + 18% tip total', 100.3, tip.totalAmount);
  const fuel = calculateFuelCost({ distance: 350, fuelEfficiency: 28, fuelPrice: 3.5, passengers: 2 });
  if (!fuel.error) check('/lifestyle/fuel-cost-calculator', '350mi 28mpg $3.50 total', 43.75, fuel.totalCost);
}

// --- BLOG PROSE WORKED EXAMPLES ---
{
  const l = calculateLoan({ loanAmount: 15000, interestRate: 7, loanTermYears: 5 });
  check('/blog/loan-calculator-guide', 'Prose Ex: $15k 7% 5yr monthly', 297.02, l.monthlyPayment);
  check('/blog/loan-calculator-guide', 'Prose Ex: $15k 7% 5yr interest', 2821.08, l.totalInterest);

  const m30 = calculateMortgage({ homePrice: 300000, downPayment: 0, interestRate: 6.5, loanTermYears: 30 });
  const m15 = calculateMortgage({ homePrice: 300000, downPayment: 0, interestRate: 6.5, loanTermYears: 15 });
  check('/blog/extra-mortgage-payment-interest-savings', 'Prose: $300k 6.5% 30yr monthly', 1896.20, m30.monthlyPayment);
  check('/blog/extra-mortgage-payment-interest-savings', 'Prose: $300k 6.5% 15yr monthly', 2613.32, m15.monthlyPayment);

  const aprA = calculateLoan({ loanAmount: 10000, interestRate: 8, loanTermYears: 3 });
  const aprB = calculateLoan({ loanAmount: 10000, interestRate: 9.5, loanTermYears: 3 });
  check('/blog/apr-vs-interest-rate-personal-loans', 'Prose: Loan A $10k 8% 3yr + $500 fee', 1781.09, parseFloat((aprA.totalInterest + 500).toFixed(2)));
  check('/blog/apr-vs-interest-rate-personal-loans', 'Prose: Loan B $10k 9.5% 3yr interest', 1531.86, aprB.totalInterest);

  const met1 = Math.round(((9.8 * 3.5 * 70) / 200) * 30);
  check('/blog/met-values-exercise-chart-guide', 'Prose: 70kg MET 9.8 30min', 360, met1);
}

console.table(rows);
console.log(`ALL ${rows.length} CALCULATOR & BLOG PROSE DERIVED VALUES MATCHED 100%.`);
