/**
 * CalcZoon Lifestyle & Everyday Calculation Engines
 * Pure mathematical algorithms for age, discounts, gratuity, dates, unit conversion, and fuel expenses.
 * Used by both production React components and automated test suites.
 */

// 1. AGE CALCULATOR ENGINE
export function calculateAge({ birthDateStr, birthDate, asOfDateStr, asOfDate }) {
  const bStr = birthDateStr || birthDate;
  const aStr = asOfDateStr || asOfDate;

  if (!bStr) {
    return { error: 'Please enter your birth date.' };
  }

  const bd = new Date(bStr);
  const ad = aStr ? new Date(aStr) : new Date();

  if (isNaN(bd.getTime()) || isNaN(ad.getTime())) {
    return { error: 'Invalid date format.' };
  }

  if (bd > ad) {
    return { error: "Birth date cannot be after the 'As of' reference date." };
  }

  let years = ad.getFullYear() - bd.getFullYear();
  let months = ad.getMonth() - bd.getMonth();
  let days = ad.getDate() - bd.getDate();

  if (days < 0) {
    months--;
    days += new Date(ad.getFullYear(), ad.getMonth(), 0).getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }

  const utcBirth = Date.UTC(bd.getFullYear(), bd.getMonth(), bd.getDate());
  const utcAsOf = Date.UTC(ad.getFullYear(), ad.getMonth(), ad.getDate());
  const totalDays = Math.round((utcAsOf - utcBirth) / (1000 * 60 * 60 * 24));
  const totalHours = totalDays * 24;
  const estHeartbeats = Math.round(totalDays * 24 * 60 * 72); // ~72 bpm
  const estBreaths = Math.round(totalDays * 24 * 60 * 16); // ~16 breaths/min

  // Next birthday calculation
  const currentYear = ad.getFullYear();
  let nextBday = new Date(currentYear, bd.getMonth(), bd.getDate());
  if (nextBday < ad) {
    nextBday = new Date(currentYear + 1, bd.getMonth(), bd.getDate());
  }
  const daysToNextBday = Math.ceil((nextBday - ad) / (1000 * 60 * 60 * 24));

  return {
    years,
    months,
    days,
    totalDays,
    totalHours,
    estHeartbeats,
    estBreaths,
    daysToNextBday,
  };
}

// 2. DISCOUNT CALCULATOR ENGINE
export function calculateDiscount({
  originalPrice,
  discountPercent = 0,
  additionalDiscount = 0,
  taxPercent = 0,
}) {
  const price = parseFloat(originalPrice);
  const d1 = parseFloat(discountPercent) || 0;
  const d2 = parseFloat(additionalDiscount) || 0;
  const tax = parseFloat(taxPercent) || 0;

  if (isNaN(price) || price <= 0 || d1 < 0 || d2 < 0 || tax < 0 || d1 > 100 || d2 > 100) {
    return { error: 'Please enter valid numerical values.' };
  }

  const firstDiscountAmount = price * (d1 / 100);
  const priceAfterFirst = price - firstDiscountAmount;

  const secondDiscountAmount = priceAfterFirst * (d2 / 100);
  const priceBeforeTax = priceAfterFirst - secondDiscountAmount;

  const taxAmount = priceBeforeTax * (tax / 100);
  const finalPrice = priceBeforeTax + taxAmount;

  const totalSavings = price - priceBeforeTax;
  const effectiveDiscountPercent = ((totalSavings / price) * 100).toFixed(1);

  return {
    savings: parseFloat(totalSavings.toFixed(2)),
    savingsFormatted: totalSavings.toFixed(2),
    totalSavings: parseFloat(totalSavings.toFixed(2)),
    finalPrice: parseFloat(finalPrice.toFixed(2)),
    finalPriceFormatted: finalPrice.toFixed(2),
    taxAmount: parseFloat(taxAmount.toFixed(2)),
    taxAmountFormatted: taxAmount.toFixed(2),
    discountedPrice: parseFloat(priceBeforeTax.toFixed(2)),
    discountedPriceFormatted: priceBeforeTax.toFixed(2),
    firstDiscount: parseFloat(firstDiscountAmount.toFixed(2)),
    firstDiscountFormatted: firstDiscountAmount.toFixed(2),
    secondDiscount: parseFloat(secondDiscountAmount.toFixed(2)),
    secondDiscountFormatted: secondDiscountAmount.toFixed(2),
    effectiveDiscountPercent,
  };
}

// 3. TIP CALCULATOR ENGINE
export function calculateTip({
  billAmount,
  tipPercentage = 18,
  customTip,
  numberOfPeople = 1,
}) {
  const bill = parseFloat(billAmount);
  const tipPercent = customTip ? parseFloat(customTip) : parseFloat(tipPercentage);
  const people = parseInt(numberOfPeople, 10);

  if (isNaN(bill) || isNaN(tipPercent) || isNaN(people) || bill <= 0 || tipPercent < 0 || people < 1) {
    return { error: 'Please enter valid positive numbers. Number of people must be at least 1.' };
  }

  const tipAmount = bill * (tipPercent / 100);
  const totalAmount = bill + tipAmount;
  const perPerson = totalAmount / people;
  const tipPerPerson = tipAmount / people;
  const billPerPerson = bill / people;

  return {
    tipAmount: parseFloat(tipAmount.toFixed(2)),
    tipAmountFormatted: tipAmount.toFixed(2),
    totalAmount: parseFloat(totalAmount.toFixed(2)),
    totalAmountFormatted: totalAmount.toFixed(2),
    perPerson: parseFloat(perPerson.toFixed(2)),
    perPersonFormatted: perPerson.toFixed(2),
    tipPerPerson: parseFloat(tipPerPerson.toFixed(2)),
    tipPerPersonFormatted: tipPerPerson.toFixed(2),
    billPerPerson: parseFloat(billPerPerson.toFixed(2)),
    billPerPersonFormatted: billPerPerson.toFixed(2),
  };
}

// 4. DATE CALCULATOR ENGINE
export function calculateDateDifference({ startDateStr, startDate, endDateStr, endDate }) {
  const sStr = startDateStr || startDate;
  const eStr = endDateStr || endDate;

  if (!sStr || !eStr) {
    return { error: 'Please select both dates.' };
  }

  const start = new Date(sStr);
  const end = new Date(eStr);

  if (isNaN(start.getTime()) || isNaN(end.getTime())) {
    return { error: 'Invalid date format.' };
  }

  const utcStart = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate());
  const utcEnd = Date.UTC(end.getFullYear(), end.getMonth(), end.getDate());

  const diffTime = Math.abs(utcEnd - utcStart);
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

  const diffWeeks = Math.floor(diffDays / 7);
  const remainingDays = diffDays % 7;

  let s = start < end ? start : end;
  let eDate = start < end ? end : start;

  let startY = s.getFullYear();
  let startM = s.getMonth();
  let startD = s.getDate();
  let endY = eDate.getFullYear();
  let endM = eDate.getMonth();
  let endD = eDate.getDate();

  let diffYears = endY - startY;
  let diffMonths = endM - startM;
  let diffMonthDays = endD - startD;

  if (diffMonthDays < 0) {
    diffMonths--;
    const prevMonth = new Date(endY, endM, 0);
    diffMonthDays += prevMonth.getDate();
  }
  if (diffMonths < 0) {
    diffYears--;
    diffMonths += 12;
  }

  return {
    days: diffDays,
    totalDays: diffDays,
    inclusiveDays: diffDays + 1,
    weeks: diffWeeks,
    remainingDays,
    years: diffYears,
    months: diffMonths,
    monthDays: diffMonthDays,
  };
}

// 5. UNIT CONVERTER ENGINE (NIST SP 811 Standards)
export function convertUnit({ category, value, fromUnit, toUnit }) {
  const val = parseFloat(value);
  if (isNaN(val)) return { error: 'Invalid numeric value.' };

  if (category === 'temperature') {
    if (fromUnit === 'K' && val < 0) return { error: 'Kelvin cannot be below 0 (absolute zero).' };

    let celsius;
    if (fromUnit === 'C') celsius = val;
    else if (fromUnit === 'F') celsius = (val - 32) * (5 / 9);
    else if (fromUnit === 'K') celsius = val - 273.15;
    else return { error: 'Unknown temperature unit.' };

    if (celsius < -273.15) return { error: 'Temperature is below absolute zero (-273.15°C).' };

    let target;
    if (toUnit === 'C') target = celsius;
    else if (toUnit === 'F') target = (celsius * (9 / 5)) + 32;
    else if (toUnit === 'K') target = celsius + 273.15;
    else return { error: 'Unknown temperature target.' };

    const num = parseFloat(target.toFixed(4));
    return {
      result: num,
      resultFormatted: num.toLocaleString(undefined, { maximumFractionDigits: 4 }),
    };
  }

  if (category === 'length') {
    const ratios = {
      m: 1.0,
      km: 1000.0,
      cm: 0.01,
      mm: 0.001,
      mi: 1609.344,
      yd: 0.9144,
      ft: 0.3048,
      in: 0.0254,
    };
    if (!ratios[fromUnit] || !ratios[toUnit]) return { error: 'Unknown length unit.' };
    const meters = val * ratios[fromUnit];
    const converted = meters / ratios[toUnit];
    const num = parseFloat(converted.toFixed(4));
    return {
      result: num,
      resultFormatted: converted < 0.001 ? converted.toExponential(4) : converted.toLocaleString(undefined, { maximumFractionDigits: 4 }),
    };
  }

  if (category === 'weight') {
    const ratios = {
      kg: 1.0,
      g: 0.001,
      mg: 0.000001,
      lb: 0.45359237,
      oz: 0.028349523125,
      st: 6.35029318,
    };
    if (!ratios[fromUnit] || !ratios[toUnit]) return { error: 'Unknown weight unit.' };
    const kgs = val * ratios[fromUnit];
    const converted = kgs / ratios[toUnit];
    const num = parseFloat(converted.toFixed(4));
    return {
      result: num,
      resultFormatted: converted < 0.001 ? converted.toExponential(4) : converted.toLocaleString(undefined, { maximumFractionDigits: 4 }),
    };
  }

  return { error: 'Unsupported conversion category.' };
}

// 6. FUEL COST CALCULATOR ENGINE
export function calculateFuelCost({
  distance,
  fuelEfficiency,
  fuelPrice,
  passengers = 1,
  distanceUnit = 'miles',
  efficiencyUnit = 'mpg',
}) {
  const d = parseFloat(distance);
  const fe = parseFloat(fuelEfficiency);
  const fp = parseFloat(fuelPrice);
  const numPassengers = parseInt(passengers, 10) || 1;

  if (isNaN(d) || isNaN(fe) || isNaN(fp) || d <= 0 || fe <= 0 || fp <= 0 || numPassengers < 1) {
    return { error: 'Please enter valid positive numbers for all fields.' };
  }

  let totalFuelUnits;
  let totalCost;
  let gallonsNeeded;
  let litersNeeded;

  if (efficiencyUnit === 'mpg' && distanceUnit === 'miles') {
    gallonsNeeded = d / fe;
    totalFuelUnits = gallonsNeeded;
    litersNeeded = gallonsNeeded * 3.785411784;
    totalCost = gallonsNeeded * fp;
  } else if (efficiencyUnit === 'mpg' && distanceUnit === 'km') {
    const miles = d / 1.609344;
    gallonsNeeded = miles / fe;
    totalFuelUnits = gallonsNeeded;
    litersNeeded = gallonsNeeded * 3.785411784;
    totalCost = gallonsNeeded * fp;
  } else {
    // Metric l/100km
    const km = distanceUnit === 'miles' ? d * 1.609344 : d;
    litersNeeded = (km / 100) * fe;
    totalFuelUnits = litersNeeded;
    gallonsNeeded = litersNeeded * 0.264172052;
    totalCost = litersNeeded * fp;
  }

  const costPerPerson = totalCost / numPassengers;

  return {
    totalFuelUnits: parseFloat(totalFuelUnits.toFixed(2)),
    totalCost: parseFloat(totalCost.toFixed(2)),
    totalCostFormatted: totalCost.toFixed(2),
    costPerPerson: parseFloat(costPerPerson.toFixed(2)),
    costPerPersonFormatted: costPerPerson.toFixed(2),
    fuelNeededLiters: litersNeeded.toFixed(2),
    fuelNeededGallons: gallonsNeeded.toFixed(2),
  };
}
