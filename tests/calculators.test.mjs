import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateBMI,
  calculateTDEE,
  calculateMacros,
  calculateBodyFat,
  calculateCaloriesBurned,
  calculateWaterIntake,
  calculateMortgage,
  calculateLoan,
  calculateCompoundInterest,
  convertCurrencyWithFallback,
  resolveFallbackExchangeRate,
  calculateSavings,
  calculateRetirement,
  calculateSIP,
  calculatePercentage,
  calculateFraction,
  evaluateScientificExpression,
  calculateTriangleArea,
  calculateStatistics,
  calculateAge,
  calculateDiscount,
  calculateTip,
  calculateDateDifference,
  convertUnit,
  calculateFuelCost,
  calculatePregnancyDueDate,
  HEALTH_FORMULA_SOURCES,
} from '../src/lib/calculatorFormulas.js';

describe('CalcZoon Phase 2B — Automated Calculator Accuracy Suite', () => {

  // 1. BMI CALCULATOR
  describe('1. BMI Calculator', () => {
    test('Standard Metric: 70kg, 175cm => BMI 22.9 Normal weight', () => {
      // 70 / (1.75^2) = 22.857... => 22.9
      const res = calculateBMI({ weight: 70, heightCm: 175, unit: 'metric' });
      assert.equal(res.bmi, 22.9);
      assert.equal(res.category, 'Normal weight');
    });

    test('Standard Imperial: 150 lbs, 5ft 10in (70 in) => BMI 21.5 Normal weight', () => {
      // 150 * 0.45359237 / (70 * 0.0254)^2 = 68.0388 / 3.161284 = 21.522... => 21.5
      const res = calculateBMI({ weight: 150, heightFt: 5, heightIn: 10, unit: 'imperial' });
      assert.equal(res.bmi, 21.5);
      assert.equal(res.category, 'Normal weight');
    });

    test('Category Boundaries: Underweight (<18.5), Overweight (25.0), Obesity (30.0)', () => {
      // 50kg, 175cm => 50 / 3.0625 = 16.3 Underweight
      const under = calculateBMI({ weight: 50, heightCm: 175, unit: 'metric' });
      assert.equal(under.category, 'Underweight');

      // 80kg, 175cm => 80 / 3.0625 = 26.1 Overweight
      const over = calculateBMI({ weight: 80, heightCm: 175, unit: 'metric' });
      assert.equal(over.category, 'Overweight');

      // 95kg, 175cm => 95 / 3.0625 = 31.0 Obesity
      const obese = calculateBMI({ weight: 95, heightCm: 175, unit: 'metric' });
      assert.equal(obese.category, 'Obesity');
    });

    test('Invalid Inputs & Zero Values return error', () => {
      assert.ok(calculateBMI({ weight: 0, heightCm: 175, unit: 'metric' }).error);
      assert.ok(calculateBMI({ weight: -70, heightCm: 175, unit: 'metric' }).error);
      assert.ok(calculateBMI({ weight: 70, heightCm: 0, unit: 'metric' }).error);
      assert.ok(calculateBMI({ weight: 'abc', heightCm: 175, unit: 'metric' }).error);
    });
  });

  // 2. TDEE CALCULATOR
  describe('2. TDEE Calculator', () => {
    test('Mifflin-St Jeor Male: 30yo, 80kg, 180cm, Moderate (1.55) => BMR 1780, TDEE 2759', () => {
      // BMR = 10*80 + 6.25*180 - 5*30 + 5 = 800 + 1125 - 150 + 5 = 1780
      // TDEE = 1780 * 1.55 = 2759
      const res = calculateTDEE({
        age: 30, gender: 'male', weight: 80, heightCm: 180, activityLevel: 'moderate', formula: 'mifflin', unit: 'metric'
      });
      assert.equal(res.bmr, 1780);
      assert.equal(res.tdee, 2759);
    });

    test('Mifflin-St Jeor Female: 25yo, 60kg, 165cm, Sedentary (1.2) => BMR 1345, TDEE 1614', () => {
      // BMR = 10*60 + 6.25*165 - 5*25 - 161 = 600 + 1031.25 - 125 - 161 = 1345.25 => 1345
      // TDEE = 1345.25 * 1.2 = 1614.3 => 1614
      const res = calculateTDEE({
        age: 25, gender: 'female', weight: 60, heightCm: 165, activityLevel: 'sedentary', formula: 'mifflin', unit: 'metric'
      });
      assert.equal(res.bmr, 1345);
      assert.equal(res.tdee, 1614);
    });

    test('Katch-McArdle: 75kg, 15% Body Fat => BMR 1747', () => {
      // LBM = 75 * 0.85 = 63.75; BMR = 370 + 21.6 * 63.75 = 1747
      const res = calculateTDEE({
        age: 28, gender: 'male', weight: 75, heightCm: 175, bodyFat: 15, formula: 'katch', activityLevel: 'sedentary', unit: 'metric'
      });
      assert.equal(res.bmr, 1747);
    });

    test('Invalid age or missing body fat returns error', () => {
      assert.ok(calculateTDEE({ age: 0, gender: 'male', weight: 70, heightCm: 175 }).error);
      assert.ok(calculateTDEE({ age: 25, gender: 'male', weight: 70, heightCm: 175, formula: 'katch', bodyFat: null }).error);
    });

    test('Output payload contains all required goal breakdown properties for UI display', () => {
      const res = calculateTDEE({
        age: 30, gender: 'male', weight: 80, heightCm: 180, activityLevel: 'moderate', formula: 'mifflin', unit: 'metric'
      });
      assert.equal(typeof res.bmr, 'number');
      assert.equal(typeof res.tdee, 'number');
      assert.equal(typeof res.mildWeightLoss, 'number');
      assert.equal(typeof res.weightLoss, 'number');
      assert.equal(typeof res.extremeWeightLoss, 'number');
      assert.equal(typeof res.mildWeightGain, 'number');
      assert.equal(typeof res.weightGain, 'number');
      assert.equal(typeof res.extremeWeightGain, 'number');
    });
  });

  // 3. MACRO CALCULATOR
  describe('3. Macro Calculator', () => {
    test('Standard Cutting Split (40/30/30) on 2000 kcal', () => {
      // Carbs: 2000 * 0.40 / 4 = 200g
      // Protein: 2000 * 0.30 / 4 = 150g
      // Fat: 2000 * 0.30 / 9 = 66.666... => 67g
      const res = calculateMacros({ calories: 2000, goal: 'cutting' });
      assert.equal(res.carbsGrams, 200);
      assert.equal(res.proteinGrams, 150);
      assert.equal(res.fatGrams, 67);
    });

    test('Zero or negative calories returns error', () => {
      assert.ok(calculateMacros({ calories: 0 }).error);
      assert.ok(calculateMacros({ calories: -500 }).error);
    });
  });

  // 4. BODY FAT CALCULATOR
  describe('4. Body Fat Calculator (US Navy)', () => {
    test('Male: 178cm height, 38cm neck, 86cm waist => 23.7%', () => {
      const res = calculateBodyFat({ gender: 'male', heightCm: 178, neckCm: 38, waistCm: 86 });
      assert.equal(res.bodyFat, 23.7);
    });

    test('Female: 165cm height, 34cm neck, 72cm waist, 96cm hip => 52.2%', () => {
      const res = calculateBodyFat({ gender: 'female', heightCm: 165, neckCm: 34, waistCm: 72, hipCm: 96 });
      assert.equal(res.bodyFat, 52.2);
    });

    test('Waist <= Neck produces error (prevents Math.log10 <= 0)', () => {
      assert.ok(calculateBodyFat({ gender: 'male', heightCm: 180, neckCm: 40, waistCm: 38 }).error);
      assert.ok(calculateBodyFat({ gender: 'male', heightCm: 180, neckCm: 40, waistCm: 40 }).error);
    });
  });

  // 5. CALORIES BURNED CALCULATOR
  describe('5. Calories Burned Calculator', () => {
    test('Running (MET 9.8), 70kg, 45 minutes => 540 kcal (Clinical MET Formula)', () => {
      // 9.8 * 70 * (45/60) = 514.5 => 515
      const res = calculateCaloriesBurned({ met: 9.8, weightKg: 70, durationMinutes: 45 });
      assert.equal(res.calories, 540);
    });

    test('Invalid or zero values return error', () => {
      assert.ok(calculateCaloriesBurned({ met: 0, weightKg: 70, durationMinutes: 30 }).error);
      assert.ok(calculateCaloriesBurned({ met: 8, weightKg: -70, durationMinutes: 30 }).error);
    });
  });

  // 6. WATER INTAKE CALCULATOR
  describe('6. Water Intake Calculator (Dietetic Rule of Thumb)', () => {
    test('Sedentary Baseline: 70kg with 0 min exercise => 2.5 Liters (2450 ml)', () => {
      // 70 * 35 = 2450ml => 2.5L
      const res = calculateWaterIntake({ weightKg: 70, exerciseMinutes: 0 });
      assert.equal(res.totalMl, 2450);
      assert.equal(res.totalLiters, 2.5);
    });

    test('Active: 70kg with 30 min exercise => 2.8 Liters (2800 ml)', () => {
      // 70 * 35 = 2450ml; 30 min => +350ml = 2800ml => 2.8L
      const res = calculateWaterIntake({ weightKg: 70, exerciseMinutes: 30 });
      assert.equal(res.totalMl, 2800);
      assert.equal(res.totalLiters, 2.8);
    });

    test('Zero weight or negative exercise duration returns error', () => {
      assert.ok(calculateWaterIntake({ weightKg: 0 }).error);
      assert.ok(calculateWaterIntake({ weightKg: 70, exerciseMinutes: -15 }).error);
    });
  });

  // 7. MORTGAGE CALCULATOR
  describe('7. Mortgage Calculator', () => {
    test('Standard Mortgage: $400k price, $80k down (P=$320k), 6.0% rate, 30 years => $1,918.56/mo', () => {
      const res = calculateMortgage({
        homePrice: 400000, downPayment: 80000, interestRate: 6.0, loanTermYears: 30
      });
      assert.equal(res.principal, 320000);
      assert.equal(res.monthlyPrincipalInterest, 1918.56);
      assert.equal(res.totalMonthlyPayment, 1918.56);
    });

    test('Boundary: 0% Interest Rate => P / n ($320k / 360 = $888.89)', () => {
      const res = calculateMortgage({
        homePrice: 400000, downPayment: 80000, interestRate: 0, loanTermYears: 30
      });
      assert.equal(res.monthlyPrincipalInterest, 888.89);
    });

    test('Down payment >= home price returns error', () => {
      assert.ok(calculateMortgage({ homePrice: 300000, downPayment: 300000, interestRate: 5, loanTermYears: 30 }).error);
      assert.ok(calculateMortgage({ homePrice: 300000, downPayment: 350000, interestRate: 5, loanTermYears: 30 }).error);
    });
  });

  // 8. LOAN CALCULATOR
  describe('8. Loan Calculator', () => {
    test('Standard Loan: $25,000, 5.0% rate, 5 years => $471.78/mo, Total $28,306.85', () => {
      const res = calculateLoan({ loanAmount: 25000, interestRate: 5.0, loanTermYears: 5 });
      assert.equal(res.monthlyPayment, 471.78);
      assert.equal(res.totalPayment, 28306.85);
      assert.equal(res.totalInterest, 3306.85);
    });

    test('Boundary: 0% interest loan $12,000 for 1 year => $1,000.00/mo, $0 interest', () => {
      const res = calculateLoan({ loanAmount: 12000, interestRate: 0, loanTermYears: 1 });
      assert.equal(res.monthlyPayment, 1000.00);
      assert.equal(res.totalInterest, 0.00);
    });
  });

  // 9. COMPOUND INTEREST CALCULATOR
  describe('9. Compound Interest Calculator', () => {
    test('Principal $10k, $200/mo, 7% rate, 10 years monthly compounding => $54,713.58', () => {
      const res = calculateCompoundInterest({
        principal: 10000, monthlyContribution: 200, annualRate: 7.0, years: 10, frequency: 12
      });
      assert.equal(res.futureValue, 54713.58);
      assert.equal(res.totalDeposits, 34000.00);
      assert.equal(res.totalInterest, 20713.58);
    });

    test('Boundary: 0% return => deposits only ($10k + $200*120 = $34,000.00)', () => {
      const res = calculateCompoundInterest({
        principal: 10000, monthlyContribution: 200, annualRate: 0, years: 10, frequency: 12
      });
      assert.equal(res.futureValue, 34000.00);
      assert.equal(res.totalInterest, 0.00);
    });
  });

  // 10. CURRENCY CONVERTER SAFETY
  describe('10. Currency Converter Safety & Fallback', () => {
    test('Identical currency parity returns 1:1 without fallback flag', () => {
      const res = convertCurrencyWithFallback({ amount: 100, fromCurrency: 'USD', toCurrency: 'USD' });
      assert.equal(res.amount, 100);
      assert.equal(res.rate, '1.0000');
      assert.equal(res.isFallback, false);
    });

    test('Direct fallback rate: USD to EUR => 0.9200 (isFallback = true)', () => {
      const res = convertCurrencyWithFallback({
        amount: 100, fromCurrency: 'USD', toCurrency: 'EUR', mockedApiFailure: true
      });
      assert.equal(res.amount, 92.00);
      assert.equal(res.rate, '0.9200');
      assert.equal(res.isFallback, true);
    });

    test('Inverse fallback rate: EUR to USD => 1.0870 (isFallback = true)', () => {
      const res = convertCurrencyWithFallback({
        amount: 100, fromCurrency: 'EUR', toCurrency: 'USD', mockedApiFailure: true
      });
      assert.equal(res.amount, 108.70);
      assert.equal(res.rate, '1.0870');
      assert.equal(res.isFallback, true);
    });

    test('Cross-rate fallback: EUR to GBP via USD', () => {
      const rate = resolveFallbackExchangeRate('EUR', 'GBP');
      assert.ok(rate !== null);
      // (1 / 0.92) * 0.79 = 0.85869...
      assert.ok(Math.abs(rate - 0.8587) < 0.005);
    });

    test('CRITICAL SAFETY: Unsupported currency pair returns NULL fallback (NEVER silently 1.0)', () => {
      const rate = resolveFallbackExchangeRate('UNSUPPORTED_ABC', 'UNKNOWN_XYZ');
      assert.equal(rate, null);

      const conv = convertCurrencyWithFallback({
        amount: 100, fromCurrency: 'UNSUPPORTED_ABC', toCurrency: 'UNKNOWN_XYZ', mockedApiFailure: true
      });
      assert.ok(conv.error);
      assert.ok(!conv.amount);
      assert.ok(conv.error.includes('no reliable fallback rate exists'));
    });
  });

  // 11. SAVINGS GOAL CALCULATOR
  describe('11. Savings Goal Calculator', () => {
    test('$5,000 deposit, $300/mo, 4.5% annual, 5 years => $26,402.64', () => {
      const res = calculateSavings({ initialDeposit: 5000, monthlyContribution: 300, annualRate: 4.5, years: 5 });
      assert.equal(res.totalSavings, 26402.64);
    });
  });

  // 12. RETIREMENT CALCULATOR
  describe('12. Retirement Calculator', () => {
    test('Age 30 to 65, $50k initial, $500/mo, 6% return => $1,118,532.72 Nest Egg, 4% Rule = $44,741.31/yr', () => {
      const res = calculateRetirement({ currentAge: 30, retirementAge: 65, currentSavings: 50000, monthlyContribution: 500, annualRate: 6 });
      assert.equal(res.totalNestEgg, 1118532.72);
      assert.equal(res.annualSafeWithdrawal, 44741.31);
    });

    test('Retirement age <= current age returns error', () => {
      assert.ok(calculateRetirement({ currentAge: 65, retirementAge: 60, currentSavings: 10000, annualRate: 5 }).error);
    });
  });

  // 13. SIP CALCULATOR
  describe('13. SIP Calculator', () => {
    test('$500/mo, 12% return, 10 years (Annuity Due) => FV $116,169.54, Invested $60,000.00', () => {
      const res = calculateSIP({ monthlyInvestment: 500, expectedReturnAnnual: 12, years: 10 });
      assert.equal(res.futureValue, 116169.54);
      assert.equal(res.totalInvested, 60000.00);
      assert.equal(res.estimatedReturns, 56169.54);
    });
  });

  // 14. PERCENTAGE CALCULATOR
  describe('14. Percentage Calculator', () => {
    test('15% of 240 => 36.00', () => {
      assert.equal(calculatePercentage('percentOf', { p: 15, x: 240 }).result, 36.00);
    });

    test('45 is what percent of 180 => 25.00%', () => {
      assert.equal(calculatePercentage('whatPercent', { x: 45, y: 180 }).result, 25.00);
    });

    test('Percentage Change: 80 to 100 => +25.00%', () => {
      assert.equal(calculatePercentage('percentChange', { x: 80, y: 100 }).result, 25.00);
    });

    test('Division by zero is caught safely', () => {
      assert.ok(calculatePercentage('whatPercent', { x: 50, y: 0 }).error);
      assert.ok(calculatePercentage('percentChange', { x: 0, y: 50 }).error);
    });
  });

  // 15. FRACTION CALCULATOR
  describe('15. Fraction Calculator', () => {
    test('Addition with Euclidean simplification: 1/4 + 2/3 => 11/12 (0.9167)', () => {
      const res = calculateFraction({ num1: 1, den1: 4, num2: 2, den2: 3, operation: 'add' });
      assert.equal(res.numerator, 11);
      assert.equal(res.denominator, 12);
      assert.equal(res.decimal, 0.9167);
    });

    test('Subtraction & simplification: 5/6 - 1/3 => 1/2', () => {
      const res = calculateFraction({ num1: 5, den1: 6, num2: 1, den2: 3, operation: 'subtract' });
      assert.equal(res.numerator, 1);
      assert.equal(res.denominator, 2);
    });

    test('Multiplication: 3/4 * 2/5 => 3/10', () => {
      const res = calculateFraction({ num1: 3, den1: 4, num2: 2, den2: 5, operation: 'multiply' });
      assert.equal(res.numerator, 3);
      assert.equal(res.denominator, 10);
    });

    test('Division: 2/3 / 4/5 => 5/6', () => {
      const res = calculateFraction({ num1: 2, den1: 3, num2: 4, den2: 5, operation: 'divide' });
      assert.equal(res.numerator, 5);
      assert.equal(res.denominator, 6);
    });

    test('Zero denominator returns error', () => {
      assert.ok(calculateFraction({ num1: 1, den1: 0, num2: 1, den2: 2 }).error);
      assert.ok(calculateFraction({ num1: 1, den1: 2, num2: 0, den2: 2, operation: 'divide' }).error);
    });
  });

  // 16. SCIENTIFIC CALCULATOR
  describe('16. Scientific Calculator', () => {
    test('Trigonometry in DEG mode: sin(30) => 0.5, cos(0) => 1.0', () => {
      assert.equal(evaluateScientificExpression('sin(30)', 'deg').result, 0.5);
      assert.equal(evaluateScientificExpression('cos(0)', 'deg').result, 1.0);
    });

    test('Square roots and powers: sqrt(144) + 2^8 => 12 + 256 = 268', () => {
      assert.equal(evaluateScientificExpression('sqrt(144)', 'deg').result, 12);
      assert.equal(evaluateScientificExpression('log(1000)', 'deg').result, 3);
      assert.equal(evaluateScientificExpression('2^8', 'deg').result, 256);
    });

    test('Order of Operations (PEMDAS): 2 + 3 * 4 => 14', () => {
      assert.equal(evaluateScientificExpression('2 + 3 * 4').result, 14);
    });

    test('Invalid syntax or dangerous scripts blocked', () => {
      assert.ok(evaluateScientificExpression('import("fs")').error);
      assert.ok(evaluateScientificExpression('2 ++-- 5').error);
    });
  });

  // 17. TRIANGLE CALCULATOR
  describe('17. Triangle Calculator (Heron)', () => {
    test("Right triangle (SSS: 3, 4, 5) => Area 6.0000, Semi-perimeter 6.0000", () => {
      const res = calculateTriangleArea({ sideA: 3, sideB: 4, sideC: 5 });
      assert.equal(res.area, 6.0000);
      assert.equal(res.semiPerimeter, 6.0000);
      assert.equal(res.perimeter, 12.0000);
    });

    test("Equilateral triangle (SSS: 6, 6, 6) => Area 15.5885", () => {
      const res = calculateTriangleArea({ sideA: 6, sideB: 6, sideC: 6 });
      assert.equal(res.area, 15.5885);
    });

    test("Triangle Inequality Theorem Violation (1, 2, 10 and degenerate 2, 3, 5) returns error", () => {
      assert.ok(calculateTriangleArea({ sideA: 1, sideB: 2, sideC: 10 }).error);
      assert.ok(calculateTriangleArea({ sideA: 2, sideB: 3, sideC: 5 }).error);
    });
  });

  // 18. STATISTICS CALCULATOR
  describe('18. Statistics Calculator (Bessel Correction)', () => {
    test('Dataset [2, 4, 4, 4, 5, 5, 7, 9] => Mean 5.0, Median 4.5, Sample Var 4.5714, Pop Var 4.0', () => {
      const res = calculateStatistics([2, 4, 4, 4, 5, 5, 7, 9]);
      assert.equal(res.count, 8);
      assert.equal(res.mean, 5.0000);
      assert.equal(res.median, 4.5000);
      assert.equal(res.sampleVariance, 4.5714);
      assert.equal(res.populationVariance, 4.0000);
      assert.equal(res.sampleStdDev, 2.1381);
      assert.equal(res.populationStdDev, 2.0000);
    });

    test('Single-item dataset returns error for undefined sample variance', () => {
      assert.ok(calculateStatistics([42]).error);
    });
  });

  // 19. AGE CALCULATOR
  describe('19. Age Calculator', () => {
    test('Birth date 1990-05-15 as of 2026-11-08 => 36 years, 5 months, 24 days', () => {
      const res = calculateAge({ birthDateStr: '1990-05-15', asOfDateStr: '2026-11-08' });
      assert.equal(res.years, 36);
      assert.equal(res.months, 5);
      assert.equal(res.days, 24);
    });

    test('Future birth date returns error', () => {
      assert.ok(calculateAge({ birthDateStr: '2030-01-01', asOfDateStr: '2026-11-08' }).error);
    });
  });

  // 20. DISCOUNT CALCULATOR
  describe('20. Discount Calculator', () => {
    test('Price $120, 25% primary, 10% stackable, 8% sales tax => Final $87.48, Savings $39.00', () => {
      const res = calculateDiscount({
        originalPrice: 120, discountPercent: 25, additionalDiscount: 10, taxPercent: 8
      });
      assert.equal(res.discountedPrice, 81.00);
      assert.equal(res.finalPrice, 87.48);
      assert.equal(res.totalSavings, 39.00);
    });

    test('Negative price returns error', () => {
      assert.ok(calculateDiscount({ originalPrice: -100 }).error);
    });
  });

  // 21. TIP CALCULATOR
  describe('21. Tip Calculator', () => {
    test('$85.00 bill, 18% tip, split 3 people => Total $100.30, Per Person $33.43', () => {
      const res = calculateTip({ billAmount: 85, tipPercentage: 18, numberOfPeople: 3 });
      assert.equal(res.tipAmount, 15.30);
      assert.equal(res.totalAmount, 100.30);
      assert.equal(res.perPerson, 33.43);
      assert.equal(res.tipPerPerson, 5.10);
    });

    test('Zero people split returns error', () => {
      assert.ok(calculateTip({ billAmount: 50, tipPercentage: 15, numberOfPeople: 0 }).error);
    });
  });

  // 22. DATE CALCULATOR
  describe('22. Date Calculator', () => {
    test('Full calendar year difference: 2026-01-01 to 2026-12-31 => 364 days', () => {
      const res = calculateDateDifference({ startDateStr: '2026-01-01', endDateStr: '2026-12-31' });
      assert.equal(res.days, 364);
    });

    test('Leap year difference: 2024-01-01 to 2024-12-31 => 365 days', () => {
      const res = calculateDateDifference({ startDateStr: '2024-01-01', endDateStr: '2024-12-31' });
      assert.equal(res.days, 365);
    });
  });

  // 23. UNIT CONVERTER
  describe('23. Unit Converter (NIST SP 811)', () => {
    test('Length: 10 miles to km => 16.0934 km', () => {
      const res = convertUnit({ category: 'length', value: 10, fromUnit: 'mi', toUnit: 'km' });
      assert.equal(res.result, 16.0934);
    });

    test('Weight: 150 lbs to kg => 68.0389 kg', () => {
      const res = convertUnit({ category: 'weight', value: 150, fromUnit: 'lb', toUnit: 'kg' });
      assert.equal(res.result, 68.0389);
    });

    test('Temperature: 100°C to Fahrenheit => 212°F', () => {
      const res = convertUnit({ category: 'temperature', value: 100, fromUnit: 'C', toUnit: 'F' });
      assert.equal(res.result, 212.0000);
    });

    test('Temperature: 0 Kelvin => -273.15°C', () => {
      const res = convertUnit({ category: 'temperature', value: 0, fromUnit: 'K', toUnit: 'C' });
      assert.equal(res.result, -273.1500);
    });

    test('Temperature below absolute zero (-5 K) returns error', () => {
      assert.ok(convertUnit({ category: 'temperature', value: -5, fromUnit: 'K', toUnit: 'C' }).error);
    });
  });

  // 24. FUEL COST CALCULATOR
  describe('24. Fuel Cost Calculator', () => {
    test('350 miles, 28 MPG, $3.50/gal, 2 passengers => Total $43.75, Per Person $21.88', () => {
      // 350 / 28 = 12.5 gal * 3.50 = 43.75 / 2 = 21.875 => 21.88
      const res = calculateFuelCost({
        distance: 350, fuelEfficiency: 28, fuelPrice: 3.50, passengers: 2, distanceUnit: 'miles', efficiencyUnit: 'mpg'
      });
      assert.equal(res.totalFuelUnits, 12.50);
      assert.equal(res.totalCost, 43.75);
      assert.equal(res.costPerPerson, 21.88);
    });

    test('Zero distance or zero efficiency returns error', () => {
      assert.ok(calculateFuelCost({ distance: 0, fuelEfficiency: 25, fuelPrice: 3 }).error);
      assert.ok(calculateFuelCost({ distance: 100, fuelEfficiency: 0, fuelPrice: 3 }).error);
    });
  });

  // 25. PREGNANCY DUE DATE CALCULATOR
  describe('25. Pregnancy Due Date Calculator', () => {
    test("Standard Naegele's Rule: LMP 2026-04-10, 28-day cycle => Jan 15, 2027", () => {
      // 2026-04-10 + 280 days = 2027-01-15
      const res = calculatePregnancyDueDate({ method: 'lmp', lmp: '2026-04-10', cycleLength: 28 });
      assert.equal(res.dueDate, 'Fri, Jan 15, 2027');
      assert.equal(res.milestones.endFirstTrimester, 'Fri, Jul 10, 2026'); // 13 weeks = 91 days
      assert.equal(res.milestones.anatomyScan, 'Fri, Aug 28, 2026'); // 20 weeks = 140 days
      assert.equal(res.milestones.viabilityThreshold, 'Fri, Sep 25, 2026'); // 24 weeks = 168 days
      assert.equal(res.milestones.fullTerm, 'Fri, Dec 25, 2026'); // 37 weeks = 259 days
    });

    test("Cycle Length Adjustment (Parikh's Formula): 32-day cycle adds 4 days => Jan 19, 2027", () => {
      // 2026-04-10 + 280 + (32 - 28) = 284 days = 2027-01-19
      const res = calculatePregnancyDueDate({ method: 'lmp', lmp: '2026-04-10', cycleLength: 32 });
      assert.equal(res.dueDate, 'Tue, Jan 19, 2027');
    });

    test('Cycle Length Adjustment: 24-day cycle subtracts 4 days => Jan 11, 2027', () => {
      // 2026-04-10 + 280 + (24 - 28) = 276 days = 2027-01-11
      const res = calculatePregnancyDueDate({ method: 'lmp', lmp: '2026-04-10', cycleLength: 24 });
      assert.equal(res.dueDate, 'Mon, Jan 11, 2027');
    });

    test('Conception / Ovulation Dating: 266 days from conception', () => {
      // Conception April 24, 2026 + 266 days = Jan 15, 2027
      const res = calculatePregnancyDueDate({ method: 'conception', conceptionDate: '2026-04-24' });
      assert.equal(res.dueDate, 'Fri, Jan 15, 2027');
    });

    test('IVF Day-3 Embryo Transfer: 263 days from transfer', () => {
      // June 1, 2026 + 263 days = Feb 19, 2027
      const res = calculatePregnancyDueDate({ method: 'ivf', conceptionDate: '2026-06-01', ivfType: 'day3' });
      assert.equal(res.dueDate, 'Fri, Feb 19, 2027');
    });

    test('IVF Day-5 Blastocyst Transfer: 261 days from transfer', () => {
      // June 1, 2026 + 261 days = Feb 17, 2027
      const res = calculatePregnancyDueDate({ method: 'ivf', conceptionDate: '2026-06-01', ivfType: 'day5' });
      assert.equal(res.dueDate, 'Wed, Feb 17, 2027');
    });

    test('Leap-Year Handling: LMP 2024-02-29 + 280 days => Dec 5, 2024', () => {
      const res = calculatePregnancyDueDate({ method: 'lmp', lmp: '2024-02-29', cycleLength: 28 });
      assert.equal(res.dueDate, 'Thu, Dec 5, 2024');
    });

    test('Strict Validation: Rejects invalid calendar dates (Feb 29 in non-leap year, Feb 31, malformed)', () => {
      assert.ok(calculatePregnancyDueDate({ method: 'lmp', lmp: '2025-02-29' }).error);
      assert.ok(calculatePregnancyDueDate({ method: 'lmp', lmp: '2026-02-31' }).error);
      assert.ok(calculatePregnancyDueDate({ method: 'lmp', lmp: 'invalid-date' }).error);
      assert.ok(calculatePregnancyDueDate({ method: 'lmp', lmp: '' }).error);
      assert.ok(calculatePregnancyDueDate({ method: 'lmp', lmp: '2026-04-10', cycleLength: 15 }).error);
      assert.ok(calculatePregnancyDueDate({ method: 'lmp', lmp: '2026-04-10', cycleLength: 50 }).error);
    });

    test('Gestational Age and Trimester classification across DST transitions', () => {
      // LMP: 2026-03-01. As of 2026-11-10 (spans US Spring Forward March 8 and Fall Back Nov 1)
      const res = calculatePregnancyDueDate({
        method: 'lmp',
        lmp: '2026-03-01',
        cycleLength: 28,
        asOfDate: '2026-11-10',
      });
      // 254 days elapsed = 36 weeks, 2 days
      assert.equal(res.gestationalWeeks, 36);
      assert.equal(res.gestationalDays, 2);
      assert.equal(res.trimester, 'Third Trimester');
    });

    test('Timezone Independence: Exact same output in multiple timezones', () => {
      const targetTimezones = ['America/New_York', 'America/Chicago', 'America/Los_Angeles', 'Europe/London', 'Asia/Kolkata'];
      for (const tz of targetTimezones) {
        process.env.TZ = tz;
        const res = calculatePregnancyDueDate({ method: 'lmp', lmp: '2026-04-10', cycleLength: 32 });
        assert.equal(res.dueDate, 'Tue, Jan 19, 2027', `Failed in timezone ${tz}`);
      }
    });
    });

  describe('26. Step-2 Mortgage 6.75% Table, 15yr vs 30yr & Health Formula Sources', () => {
    test('6.75% 30-year monthly P&I for 160k..800k matches exact amortization values', () => {
      const expected = [
        [160000, 1037.76],
        [200000, 1297.20],
        [240000, 1556.64],
        [280000, 1816.07],
        [320000, 2075.51],
        [400000, 2594.39],
        [480000, 3113.27],
        [600000, 3891.59],
        [720000, 4669.91],
        [800000, 5188.78],
      ];
      for (const [principal, monthly] of expected) {
        const res = calculateMortgage({ homePrice: principal, downPayment: 0, interestRate: 6.75, loanTermYears: 30 });
        assert.equal(res.monthlyPayment, monthly);
      }
    });

    test('225,000 at 5% for 15 years: 1779.29 monthly, ~95,271 interest, ~114,554 saved vs 30 years', () => {
      const m15 = calculateMortgage({ homePrice: 225000, downPayment: 0, interestRate: 5.0, loanTermYears: 15 });
      const m30 = calculateMortgage({ homePrice: 225000, downPayment: 0, interestRate: 5.0, loanTermYears: 30 });
      assert.equal(m15.monthlyPayment, 1779.29);
      assert.equal(Math.round(m15.totalInterest), 95271);
      assert.equal(Math.round(m30.totalInterest - m15.totalInterest), 114554);
    });

    test('HEALTH_FORMULA_SOURCES documents all 7 health calculators and flags unverified rule of thumb', () => {
      assert.equal(HEALTH_FORMULA_SOURCES.bmi.verified, true);
      assert.equal(HEALTH_FORMULA_SOURCES.tdee_mifflin.verified, true);
      assert.equal(HEALTH_FORMULA_SOURCES.tdee_katch.verified, true);
      assert.equal(HEALTH_FORMULA_SOURCES.macros.verified, true);
      assert.equal(HEALTH_FORMULA_SOURCES.body_fat_navy.verified, true);
      assert.equal(HEALTH_FORMULA_SOURCES.calories_burned.verified, true);
      assert.equal(HEALTH_FORMULA_SOURCES.pregnancy_due_date.verified, true);
      assert.equal(HEALTH_FORMULA_SOURCES.water_intake.verified, false);
    });
  });

});

