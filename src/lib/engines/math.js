/**
 * CalcZoon Math & Science Calculation Engines
 * Pure mathematical algorithms for percentage, fractions, scientific evaluation, geometry, and statistics.
 * Used by both production React components and automated test suites.
 */

// 1. PERCENTAGE CALCULATOR ENGINE
export function calculatePercentage(type, { p, x, y }) {
  if (type === 'percentOf' || type === 'p_of_x') {
    const pVal = parseFloat(p);
    const xVal = parseFloat(x);
    if (isNaN(pVal) || isNaN(xVal)) return { error: 'Invalid numbers.' };
    const res = (pVal / 100) * xVal;
    return {
      result: parseFloat(res.toFixed(2)),
      resultFormatted: res.toFixed(2),
    };
  }

  if (type === 'whatPercent' || type === 'isWhatPercentOf' || type === 'x_is_what_percent_of_y') {
    const xVal = parseFloat(x);
    const yVal = parseFloat(y);
    if (isNaN(xVal) || isNaN(yVal) || yVal === 0) {
      return { error: 'Division by zero is undefined. Denominator cannot be zero.' };
    }
    const res = (xVal / yVal) * 100;
    return {
      result: parseFloat(res.toFixed(2)),
      resultFormatted: res.toFixed(2),
    };
  }

  if (type === 'percentChange' || type === 'percentageChange' || type === 'percentage_change') {
    const xVal = parseFloat(x);
    const yVal = parseFloat(y);
    if (isNaN(xVal) || isNaN(yVal) || xVal === 0) {
      return { error: 'Base value cannot be zero. Division by zero is undefined.' };
    }
    const res = ((yVal - xVal) / xVal) * 100;
    return {
      result: parseFloat(res.toFixed(2)),
      resultFormatted: res.toFixed(2),
    };
  }

  return { error: 'Unknown percentage calculation mode.' };
}

// 2. FRACTION CALCULATOR ENGINE
export function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

export function simplifyFraction(numerator, denominator) {
  if (denominator === 0) return { num: numerator, den: denominator };
  const commonDivisor = gcd(Math.abs(numerator), Math.abs(denominator));
  return { num: numerator / commonDivisor, den: denominator / commonDivisor };
}

export function calculateFraction({ num1, den1, num2, den2, operation = 'add' }) {
  const n1 = parseInt(num1, 10);
  const d1 = parseInt(den1, 10);
  const n2 = parseInt(num2, 10);
  const d2 = parseInt(den2, 10);

  if (isNaN(n1) || isNaN(d1) || isNaN(n2) || isNaN(d2) || d1 === 0 || d2 === 0) {
    return { error: 'Please enter valid integers. Denominators cannot be zero.' };
  }

  let resultNum, resultDen;
  switch (operation) {
    case 'add':
      resultNum = n1 * d2 + n2 * d1;
      resultDen = d1 * d2;
      break;
    case 'subtract':
      resultNum = n1 * d2 - n2 * d1;
      resultDen = d1 * d2;
      break;
    case 'multiply':
      resultNum = n1 * n2;
      resultDen = d1 * d2;
      break;
    case 'divide':
      if (n2 === 0) {
        return { error: 'Cannot divide by a zero fraction (division by zero is undefined).' };
      }
      resultNum = n1 * d2;
      resultDen = d1 * n2;
      break;
    default:
      return { error: 'Unknown fraction operation.' };
  }

  if (resultDen < 0) {
    resultNum = -resultNum;
    resultDen = -resultDen;
  }

  const simplified = simplifyFraction(resultNum, resultDen);
  const decimalVal = simplified.den !== 0 ? simplified.num / simplified.den : 'Undefined';

  let mixedStr = null;
  if (Math.abs(simplified.num) >= simplified.den && simplified.den !== 1) {
    const whole = Math.trunc(simplified.num / simplified.den);
    const rem = Math.abs(simplified.num % simplified.den);
    if (rem !== 0) {
      mixedStr = `${whole} ${rem}/${simplified.den}`;
    }
  }

  return {
    numerator: simplified.num,
    denominator: simplified.den,
    mixed: mixedStr,
    decimal: typeof decimalVal === 'number' ? parseFloat(decimalVal.toFixed(4)) : decimalVal,
    decimalFormatted: typeof decimalVal === 'number' ? decimalVal.toFixed(4) : decimalVal,
    operation,
    rawNum: resultNum,
    rawDen: resultDen,
  };
}

// 3. SCIENTIFIC CALCULATOR ENGINE
export function evaluateScientificExpression(expression, angleMode = 'deg') {
  if (!expression || typeof expression !== 'string') {
    return { error: 'Invalid expression' };
  }

  try {
    let finalExpr = expression;

    finalExpr = finalExpr.replace(/×/g, '*');
    finalExpr = finalExpr.replace(/x/g, '*');
    finalExpr = finalExpr.replace(/÷/g, '/');
    finalExpr = finalExpr.replace(/π/g, 'Math.PI');
    finalExpr = finalExpr.replace(/e(?![a-z])/gi, 'Math.E');
    finalExpr = finalExpr.replace(/√\(/g, 'Math.sqrt(');
    finalExpr = finalExpr.replace(/sqrt\(/g, 'Math.sqrt(');
    finalExpr = finalExpr.replace(/sin\(/g, 'Math.sin(');
    finalExpr = finalExpr.replace(/cos\(/g, 'Math.cos(');
    finalExpr = finalExpr.replace(/tan\(/g, 'Math.tan(');
    finalExpr = finalExpr.replace(/log\(/g, 'Math.log10(');
    finalExpr = finalExpr.replace(/ln\(/g, 'Math.log(');
    finalExpr = finalExpr.replace(/\^/g, '**');

    if (angleMode && angleMode.toLowerCase() === 'deg') {
      finalExpr = finalExpr.replace(/Math\.sin\((.*?)\)/g, 'Math.sin(($1) * Math.PI / 180)');
      finalExpr = finalExpr.replace(/Math\.cos\((.*?)\)/g, 'Math.cos(($1) * Math.PI / 180)');
      finalExpr = finalExpr.replace(/Math\.tan\((.*?)\)/g, 'Math.tan(($1) * Math.PI / 180)');
    }

    // Security check: block any unexpected word/identifier
    if (/[a-zA-Z_]/.test(finalExpr.replace(/Math\.[a-z0-9]+/gi, ''))) {
      return { error: 'Invalid Expression: Unsafe syntax detected' };
    }

    const resultValue = new Function(`'use strict'; return (${finalExpr})`)();

    if (resultValue === undefined || isNaN(resultValue) || !isFinite(resultValue)) {
      return { error: 'Math Error' };
    }

    const numResult = parseFloat(resultValue.toFixed(6));
    return {
      result: numResult,
      resultString: numResult.toString(),
    };
  } catch (err) {
    return { error: 'Syntax Error' };
  }
}

// 4. TRIANGLE CALCULATOR ENGINE (Heron's Formula & Base/Height)
export function calculateTriangleArea({ sideA, sideB, sideC, base, height }) {
  if (base !== undefined && height !== undefined) {
    const b = parseFloat(base);
    const h = parseFloat(height);
    if (isNaN(b) || isNaN(h) || b <= 0 || h <= 0) {
      return { error: 'Please enter valid positive numbers for base and height.' };
    }
    const area = 0.5 * b * h;
    return {
      area: parseFloat(area.toFixed(4)),
      areaFormatted: area.toLocaleString(undefined, { maximumFractionDigits: 4 }),
      type: 'baseHeight',
    };
  }

  const a = parseFloat(sideA);
  const b = parseFloat(sideB);
  const c = parseFloat(sideC);

  if (isNaN(a) || isNaN(b) || isNaN(c) || a <= 0 || b <= 0 || c <= 0) {
    return { error: 'Please enter valid positive numbers for all three sides.' };
  }

  // Triangle Inequality Theorem
  if (a + b <= c || a + c <= b || b + c <= a) {
    return {
      error: 'Violation of Triangle Inequality Theorem: The sum of any two sides must strictly exceed the third side (a + b > c). These lengths cannot enclose a triangle.',
    };
  }

  const s = (a + b + c) / 2; // Semi-perimeter
  const area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
  const perimeter = a + b + c;

  return {
    area: parseFloat(area.toFixed(4)),
    areaFormatted: area.toLocaleString(undefined, { maximumFractionDigits: 4 }),
    semiPerimeter: parseFloat(s.toFixed(4)),
    s: s.toFixed(3),
    perimeter: parseFloat(perimeter.toFixed(2)),
    perimeterFormatted: perimeter.toFixed(2),
    type: 'heron',
  };
}

// 5. STATISTICS CALCULATOR ENGINE (Bessel's Correction n - 1)
export function calculateStatistics(input) {
  let numArray = [];
  if (Array.isArray(input)) {
    numArray = input.map(n => parseFloat(n)).filter(n => !isNaN(n));
  } else if (typeof input === 'string') {
    numArray = input
      .split(/[,\s\n\t]+/)
      .map(num => parseFloat(num.trim()))
      .filter(num => !isNaN(num));
  }

  if (numArray.length < 2) {
    return { error: 'Please enter at least 2 valid numbers separated by commas or spaces.' };
  }

  const sortedArray = [...numArray].sort((a, b) => a - b);
  const n = numArray.length;
  const sum = numArray.reduce((acc, num) => acc + num, 0);
  const mean = sum / n;

  // Median
  let median;
  if (n % 2 === 0) {
    const mid1 = sortedArray[n / 2 - 1];
    const mid2 = sortedArray[n / 2];
    median = (mid1 + mid2) / 2;
  } else {
    median = sortedArray[Math.floor(n / 2)];
  }

  // Mode
  const frequencyMap = {};
  numArray.forEach(num => {
    frequencyMap[num] = (frequencyMap[num] || 0) + 1;
  });
  let maxFreq = 0;
  for (const key in frequencyMap) {
    if (frequencyMap[key] > maxFreq) {
      maxFreq = frequencyMap[key];
    }
  }

  const modes = [];
  if (maxFreq > 1) {
    for (const key in frequencyMap) {
      if (frequencyMap[key] === maxFreq) {
        modes.push(parseFloat(key));
      }
    }
  }

  const range = sortedArray[n - 1] - sortedArray[0];
  const modeStr = modes.length > 0 && modes.length < n ? modes.join(', ') : 'No unique mode';

  // Sample Variance (Bessel's correction: divide by n - 1)
  const sumSquaredDiffs = numArray.reduce((acc, num) => acc + Math.pow(num - mean, 2), 0);
  const sampleVariance = sumSquaredDiffs / (n - 1);
  const sampleStdDev = Math.sqrt(sampleVariance);

  // Population Variance (divide by n)
  const popVariance = sumSquaredDiffs / n;
  const popStdDev = Math.sqrt(popVariance);

  return {
    count: n,
    sum,
    mean: parseFloat(mean.toFixed(4)),
    meanFormatted: mean.toFixed(4),
    median: parseFloat(median.toFixed(4)),
    medianFormatted: median.toLocaleString(undefined, { maximumFractionDigits: 4 }),
    modes,
    mode: modeStr,
    range,
    rangeFormatted: range.toLocaleString(undefined, { maximumFractionDigits: 4 }),
    min: sortedArray[0],
    max: sortedArray[n - 1],
    sampleVariance: parseFloat(sampleVariance.toFixed(4)),
    sampleVarianceFormatted: sampleVariance.toFixed(4),
    sampleStdDev: parseFloat(sampleStdDev.toFixed(4)),
    sampleStdDevFormatted: sampleStdDev.toFixed(4),
    popVariance: parseFloat(popVariance.toFixed(4)),
    populationVariance: parseFloat(popVariance.toFixed(4)),
    popVarianceFormatted: popVariance.toFixed(4),
    popStdDev: parseFloat(popStdDev.toFixed(4)),
    populationStdDev: parseFloat(popStdDev.toFixed(4)),
    popStdDevFormatted: popStdDev.toFixed(4),
  };
}
