/**
 * CalcZoon Financial Calculation Engines
 * Pure mathematical algorithms for mortgage, loans, interest, investments, and currency.
 * Used by both production React components and automated test suites.
 */

import { resolveFallbackExchangeRate, FALLBACK_BASE_RATES } from '../currencyFallback.js';
export { resolveFallbackExchangeRate, FALLBACK_BASE_RATES };

// 1. MORTGAGE CALCULATOR ENGINE
export function calculateMortgage({
  homePrice,
  downPayment = 0,
  interestRate,
  loanTermYears,
  propertyTax = 0,
  homeInsurance = 0,
}) {
  const price = parseFloat(homePrice);
  const down = parseFloat(downPayment) || 0;
  const annualRate = parseFloat(interestRate);
  const termYears = parseFloat(loanTermYears);

  if (
    isNaN(price) ||
    isNaN(annualRate) ||
    isNaN(termYears) ||
    price <= 0 ||
    annualRate < 0 ||
    termYears <= 0 ||
    down < 0 ||
    down >= price
  ) {
    return { error: 'Please enter valid positive numbers. Down payment cannot exceed home price.' };
  }

  const principal = price - down;
  const i = annualRate / 100 / 12;
  const n = termYears * 12;

  const M = i === 0 ? principal / n : (principal * (i * Math.pow(1 + i, n))) / (Math.pow(1 + i, n) - 1);
  const totalPayment = M * n;
  const totalInterest = totalPayment - principal;
  const totalMonthlyPayment = M + (parseFloat(propertyTax) || 0) + (parseFloat(homeInsurance) || 0);

  return {
    principal: parseFloat(principal.toFixed(2)),
    principalAmount: parseFloat(principal.toFixed(2)),
    principalAmountFormatted: principal.toFixed(2),
    monthlyPayment: parseFloat(M.toFixed(2)),
    monthlyPaymentFormatted: M.toFixed(2),
    monthlyPrincipalInterest: parseFloat(M.toFixed(2)),
    totalMonthlyPayment: parseFloat(totalMonthlyPayment.toFixed(2)),
    totalPayment: parseFloat(totalPayment.toFixed(2)),
    totalPaymentFormatted: totalPayment.toFixed(2),
    totalInterest: parseFloat(totalInterest.toFixed(2)),
    totalInterestFormatted: totalInterest.toFixed(2),
  };
}

// 2. LOAN CALCULATOR ENGINE
export function calculateLoan({ loanAmount, interestRate, loanTermYears }) {
  const P = parseFloat(loanAmount);
  const annualRate = parseFloat(interestRate);
  const termYears = parseFloat(loanTermYears);

  if (isNaN(P) || isNaN(annualRate) || isNaN(termYears) || P <= 0 || annualRate < 0 || termYears <= 0) {
    return { error: 'Please enter valid positive numbers for all fields.' };
  }

  const i = annualRate / 100 / 12;
  const n = termYears * 12;

  const M = i === 0 ? P / n : (P * (i * Math.pow(1 + i, n))) / (Math.pow(1 + i, n) - 1);
  const totalPayment = M * n;
  const totalInterest = totalPayment - P;

  return {
    monthlyPayment: parseFloat(M.toFixed(2)),
    monthlyPaymentFormatted: M.toFixed(2),
    totalPayment: parseFloat(totalPayment.toFixed(2)),
    totalPaymentFormatted: totalPayment.toFixed(2),
    totalInterest: parseFloat(totalInterest.toFixed(2)),
    totalInterestFormatted: totalInterest.toFixed(2),
    loanAmount: parseFloat(P.toFixed(2)),
    loanAmountFormatted: P.toFixed(2),
  };
}

// 3. COMPOUND INTEREST CALCULATOR ENGINE
export function calculateCompoundInterest({
  principal,
  initialAmount,
  monthlyContribution = 0,
  annualRate,
  interestRate,
  years,
  frequency = 12,
  compoundFrequency,
}) {
  const P = parseFloat(principal !== undefined ? principal : initialAmount) || 0;
  const PMT = parseFloat(monthlyContribution) || 0;
  const rateInput = annualRate !== undefined ? annualRate : interestRate;
  const r = parseFloat(rateInput) / 100;
  const t = parseFloat(years);
  const n = parseInt(compoundFrequency !== undefined ? compoundFrequency : frequency, 10) || 12;

  if (isNaN(r) || isNaN(t) || t <= 0 || r < 0 || n <= 0) {
    return { error: 'Please enter a valid, positive interest rate and time period.' };
  }

  if (r === 0) {
    const totalPrincipal = P + PMT * 12 * t;
    return {
      futureValue: parseFloat(totalPrincipal.toFixed(2)),
      totalAmount: parseFloat(totalPrincipal.toFixed(2)),
      totalAmountFormatted: totalPrincipal.toFixed(2),
      totalPrincipal: parseFloat(totalPrincipal.toFixed(2)),
      totalPrincipalFormatted: totalPrincipal.toFixed(2),
      totalDeposits: parseFloat(totalPrincipal.toFixed(2)),
      totalInterest: 0,
      totalInterestFormatted: '0.00',
    };
  }

  const nt = n * t;
  const ratePerPeriod = r / n;

  const futureValueOfP = P * Math.pow(1 + ratePerPeriod, nt);
  const futureValueOfPMT = PMT * ((Math.pow(1 + ratePerPeriod, nt) - 1) / ratePerPeriod);
  const totalAmount = futureValueOfP + futureValueOfPMT;

  const totalPrincipal = P + PMT * 12 * t;
  const totalInterest = totalAmount - totalPrincipal;

  return {
    futureValue: parseFloat(totalAmount.toFixed(2)),
    totalAmount: parseFloat(totalAmount.toFixed(2)),
    totalAmountFormatted: totalAmount.toFixed(2),
    totalPrincipal: parseFloat(totalPrincipal.toFixed(2)),
    totalPrincipalFormatted: totalPrincipal.toFixed(2),
    totalDeposits: parseFloat(totalPrincipal.toFixed(2)),
    totalInterest: parseFloat(totalInterest.toFixed(2)),
    totalInterestFormatted: totalInterest.toFixed(2),
  };
}

// 4. CURRENCY CONVERTER FALLBACK ENGINE
export function convertCurrencyWithFallback({
  amount,
  fromCurrency,
  toCurrency,
  mockedApiFailure = false,
  mockedApiRate = null,
}) {
  const val = parseFloat(amount);
  if (isNaN(val) || val <= 0) {
    return { error: 'Please enter a valid positive numerical amount.' };
  }

  if (fromCurrency === toCurrency) {
    return {
      amount: parseFloat(val.toFixed(2)),
      amountFormatted: val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      fromAmount: val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      rate: '1.0000',
      isFallback: false,
      rateSource: 'Identical currency parity (1:1)',
    };
  }

  if (!mockedApiFailure && mockedApiRate !== null) {
    const converted = val * mockedApiRate;
    return {
      amount: parseFloat(converted.toFixed(2)),
      amountFormatted: converted.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      fromAmount: val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      rate: mockedApiRate.toFixed(4),
      isFallback: false,
      rateSource: 'European Central Bank daily reference rate (via Frankfurter)',
    };
  }

  // Fallback path
  const fallbackRate = resolveFallbackExchangeRate(fromCurrency, toCurrency);
  if (fallbackRate === null) {
    return {
      error: `Daily ECB reference rates are currently unavailable, and no reliable fallback rate exists for ${fromCurrency} to ${toCurrency}.`,
    };
  }

  const convertedValue = val * fallbackRate;
  const singleUnitRate = fallbackRate.toFixed(4);

  return {
    amount: parseFloat(convertedValue.toFixed(2)),
    amountFormatted: convertedValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    fromAmount: val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    rate: singleUnitRate,
    isFallback: true,
    rateSource: 'Static central-bank benchmark (fallback reference)',
  };
}

// 5. SAVINGS CALCULATOR ENGINE
export function calculateSavings({
  initialDeposit = 0,
  monthlyContribution = 0,
  annualRate,
  interestRate,
  years,
}) {
  const P = parseFloat(initialDeposit) || 0;
  const C = parseFloat(monthlyContribution) || 0;
  const rateVal = annualRate !== undefined ? annualRate : interestRate;
  const annualRateNum = parseFloat(rateVal);
  const t = parseFloat(years);

  if (isNaN(annualRateNum) || isNaN(t) || annualRateNum < 0 || t <= 0) {
    return { error: 'Please enter a valid interest rate and a time period greater than 0.' };
  }

  const r = annualRateNum / 100 / 12; // Monthly rate
  const n = t * 12; // Total monthly periods

  const futureValueOfP = P * Math.pow(1 + r, n);
  const futureValueOfC = r > 0 ? C * ((Math.pow(1 + r, n) - 1) / r) : C * n;
  const futureValue = futureValueOfP + futureValueOfC;

  const totalPrincipal = P + C * n;
  const totalInterest = futureValue - totalPrincipal;

  return {
    futureValue: parseFloat(futureValue.toFixed(2)),
    futureValueFormatted: futureValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    totalSavings: parseFloat(futureValue.toFixed(2)),
    totalPrincipal: parseFloat(totalPrincipal.toFixed(2)),
    totalPrincipalFormatted: totalPrincipal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    totalInterest: parseFloat(totalInterest.toFixed(2)),
    totalInterestFormatted: totalInterest.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    interestEarned: parseFloat(totalInterest.toFixed(2)),
    timeYears: t,
  };
}

// 6. RETIREMENT CALCULATOR ENGINE
export function calculateRetirement({
  currentAge,
  retirementAge,
  currentSavings = 0,
  monthlyContribution = 0,
  annualRate,
  interestRate,
}) {
  const age = parseInt(currentAge, 10);
  const retAge = parseInt(retirementAge, 10);
  const P = parseFloat(currentSavings) || 0;
  const PMT = parseFloat(monthlyContribution) || 0;
  const rateVal = annualRate !== undefined ? annualRate : interestRate;
  const r = parseFloat(rateVal) / 100;

  if (isNaN(age) || isNaN(retAge) || isNaN(r) || age <= 0 || retAge <= age || r < 0) {
    return { error: 'Please enter a valid current age, a higher retirement age, and an interest rate of 0% or higher.' };
  }

  const t = retAge - age;
  const n = 12; // Monthly compounding
  const nt = n * t;
  const ratePerPeriod = r / n;

  const futureValueOfP = P * Math.pow(1 + ratePerPeriod, nt);
  const futureValueOfPMT = ratePerPeriod > 0
    ? PMT * ((Math.pow(1 + ratePerPeriod, nt) - 1) / ratePerPeriod)
    : PMT * nt;

  const totalSavings = futureValueOfP + futureValueOfPMT;
  const totalPrincipal = P + PMT * nt;
  const totalInterestEarned = totalSavings - totalPrincipal;
  const safeAnnualWithdrawal = totalSavings * 0.04;
  const safeMonthlyIncome = safeAnnualWithdrawal / 12;

  return {
    totalSavings: parseFloat(totalSavings.toFixed(2)),
    totalSavingsFormatted: totalSavings.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    totalNestEgg: parseFloat(totalSavings.toFixed(2)),
    totalPrincipal: parseFloat(totalPrincipal.toFixed(2)),
    totalPrincipalFormatted: totalPrincipal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    interestEarned: parseFloat(totalInterestEarned.toFixed(2)),
    interestEarnedFormatted: totalInterestEarned.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    safeAnnualWithdrawal: parseFloat(safeAnnualWithdrawal.toFixed(2)),
    safeAnnualWithdrawalFormatted: safeAnnualWithdrawal.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 }),
    annualSafeWithdrawal: parseFloat(safeAnnualWithdrawal.toFixed(2)),
    safeMonthlyIncome: parseFloat(safeMonthlyIncome.toFixed(2)),
    safeMonthlyIncomeFormatted: safeMonthlyIncome.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 }),
    monthlySafeWithdrawal: parseFloat(safeMonthlyIncome.toFixed(2)),
    investmentYears: t,
  };
}

// 7. SIP CALCULATOR ENGINE (Annuity Due: compounding begins at start of each month)
export function calculateSIP({
  monthlyInvestment,
  expectedReturnAnnual,
  expectedReturn,
  years,
}) {
  const P = parseFloat(monthlyInvestment);
  const rateVal = expectedReturnAnnual !== undefined ? expectedReturnAnnual : expectedReturn;
  const i = parseFloat(rateVal);
  const y = parseFloat(years);

  if (isNaN(P) || isNaN(i) || isNaN(y) || P <= 0 || i <= 0 || y <= 0) {
    return { error: 'Please enter positive numerical values for all fields.' };
  }

  const monthlyRate = i / 12 / 100;
  const months = y * 12;

  // SIP Future Value formula (Annuity Due): FV = P * [((1 + r)^n - 1) / r] * (1 + r)
  const futureValue = P * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
  const totalInvested = P * months;
  const wealthGained = futureValue - totalInvested;

  return {
    futureValue: parseFloat(futureValue.toFixed(2)),
    totalInvested: parseFloat(totalInvested.toFixed(2)),
    wealthGained: parseFloat(wealthGained.toFixed(2)),
    estimatedReturns: parseFloat(wealthGained.toFixed(2)),
    invested: totalInvested.toFixed(0),
    wealth: wealthGained.toFixed(0),
    total: futureValue.toFixed(0),
    investedPercent: Math.round((totalInvested / futureValue) * 100),
    wealthPercent: Math.round((wealthGained / futureValue) * 100),
    years: y,
  };
}
