/**
 * CalcZoon Health & Fitness Calculation Engines
 * Pure mathematical algorithms for health, metabolic, and fitness calculations.
 * Used by both production React components and automated test suites.
 */

// 1. BMI CALCULATOR ENGINE
export function calculateBMI({ weight, heightCm, heightFt, heightIn, unit = 'metric' }) {
  const weightNum = parseFloat(weight);
  let heightM;

  if (unit === 'metric') {
    const heightCmNum = parseFloat(heightCm);
    if (isNaN(weightNum) || isNaN(heightCmNum) || weightNum <= 0 || heightCmNum <= 0) {
      return { error: 'Please enter valid weight and height.' };
    }
    heightM = heightCmNum / 100;
  } else {
    const ft = parseFloat(heightFt) || 0;
    const inches = parseFloat(heightIn) || 0;
    const totalInches = ft * 12 + inches;
    if (isNaN(weightNum) || totalInches <= 0 || weightNum <= 0) {
      return { error: 'Please enter valid weight and height.' };
    }
    heightM = totalInches * 0.0254;
  }

  const weightKg = unit === 'metric' ? weightNum : weightNum * 0.45359237;
  const bmi = weightKg / (heightM * heightM);
  let category, color;

  if (bmi < 18.5) {
    category = 'Underweight';
    color = 'text-blue-400';
  } else if (bmi >= 18.5 && bmi < 25) {
    category = 'Normal weight';
    color = 'text-emerald-400';
  } else if (bmi >= 25 && bmi < 30) {
    category = 'Overweight';
    color = 'text-yellow-400';
  } else {
    category = 'Obesity';
    color = 'text-red-400';
  }

  return {
    bmi: parseFloat(bmi.toFixed(1)),
    bmiFormatted: bmi.toFixed(1),
    category,
    color,
  };
}

// 2. TDEE CALCULATOR ENGINE
export function calculateTDEE({
  age,
  gender = 'male',
  weight,
  heightCm,
  heightFt,
  heightIn,
  activityLevel = '1.55',
  formula = 'mifflin',
  bodyFat,
  unit = 'metric',
}) {
  const ageNum = parseFloat(age);
  const weightNum = parseFloat(weight);
  const bodyFatNum = parseFloat(bodyFat);
  let heightNumCm;

  if (unit === 'metric') {
    heightNumCm = parseFloat(heightCm);
  } else {
    const ft = parseFloat(heightFt) || 0;
    const inches = parseFloat(heightIn) || 0;
    heightNumCm = (ft * 12 + inches) * 2.54;
  }

  if (isNaN(ageNum) || ageNum <= 0 || isNaN(weightNum) || weightNum <= 0 || isNaN(heightNumCm) || heightNumCm <= 0) {
    return { error: 'Please fill all required fields with valid numbers.' };
  }

  if (formula === 'katch' && (isNaN(bodyFatNum) || bodyFatNum <= 0 || bodyFatNum >= 100)) {
    return { error: 'Katch-McArdle requires a valid body fat percentage.' };
  }

  const weightKg = unit === 'imperial' ? weightNum * 0.45359237 : weightNum;
  let bmr;

  switch (formula) {
    case 'harris':
      bmr = gender === 'male'
        ? 88.362 + (13.397 * weightKg) + (4.799 * heightNumCm) - (5.677 * ageNum)
        : 447.593 + (9.247 * weightKg) + (3.098 * heightNumCm) - (4.330 * ageNum);
      break;
    case 'katch':
      const lbm = weightKg * (1 - (bodyFatNum / 100));
      bmr = 370 + (21.6 * lbm);
      break;
    case 'mifflin':
    default:
      bmr = gender === 'male'
        ? (10 * weightKg) + (6.25 * heightNumCm) - (5 * ageNum) + 5
        : (10 * weightKg) + (6.25 * heightNumCm) - (5 * ageNum) - 161;
      break;
  }

  const multipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9,
  };

  let multiplier;
  if (typeof activityLevel === 'string' && multipliers[activityLevel]) {
    multiplier = multipliers[activityLevel];
  } else {
    const parsed = parseFloat(activityLevel);
    multiplier = isNaN(parsed) ? 1.55 : parsed;
  }

  const tdee = bmr * multiplier;

  return {
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    mildWeightLoss: Math.round(tdee - 250),
    weightLoss: Math.round(tdee - 500),
    extremeWeightLoss: Math.round(tdee - 1000),
    mildWeightGain: Math.round(tdee + 250),
    weightGain: Math.round(tdee + 500),
    extremeWeightGain: Math.round(tdee + 1000),
  };
}

// 3. MACRO CALCULATOR ENGINE
export const MACRO_DIET_PLANS = {
  balanced: { p: 0.30, c: 0.40, f: 0.30, label: 'Balanced (30P / 40C / 30F)' },
  highProtein: { p: 0.40, c: 0.35, f: 0.25, label: 'High Protein / Lean Muscle (40P / 35C / 25F)' },
  lowCarb: { p: 0.35, c: 0.20, f: 0.45, label: 'Low Carb / Fat Adaptation (35P / 20C / 45F)' },
  lowFat: { p: 0.25, c: 0.55, f: 0.20, label: 'Low Fat / High Endurance (25P / 55C / 20F)' },
  keto: { p: 0.25, c: 0.05, f: 0.70, label: 'Ketogenic (25P / 5C / 70F)' },
};

export function calculateMacros({ calories, dietType = 'balanced', goal, carbRatio, proteinRatio, fatRatio }) {
  const cal = parseFloat(calories);
  if (isNaN(cal) || cal <= 0) {
    return { error: 'Please enter a valid daily calorie goal.' };
  }

  let p, c, f, planLabel;
  if (carbRatio !== undefined && proteinRatio !== undefined && fatRatio !== undefined) {
    c = carbRatio;
    p = proteinRatio;
    f = fatRatio;
    planLabel = goal || 'Custom';
  } else {
    const plan = MACRO_DIET_PLANS[dietType] || MACRO_DIET_PLANS.balanced;
    p = plan.p;
    c = plan.c;
    f = plan.f;
    planLabel = plan.label;
  }

  const proteinGrams = Math.round((cal * p) / 4);
  const carbsGrams = Math.round((cal * c) / 4);
  const fatGrams = Math.round((cal * f) / 9);

  return {
    proteinGrams,
    protein: proteinGrams,
    carbsGrams,
    carbs: carbsGrams,
    fatGrams,
    fat: fatGrams,
    calories: cal,
    planLabel,
  };
}

// 4. BODY FAT CALCULATOR ENGINE (U.S. NAVY METHOD)
export function calculateBodyFat({
  gender = 'male',
  heightCm,
  waistCm,
  neckCm,
  hipCm,
  weightKg,
  units = 'metric',
  height,
  neck,
  waist,
  hip,
  weight,
}) {
  const isImperial = units === 'imperial';
  const hCm = heightCm !== undefined ? parseFloat(heightCm) : (isImperial ? parseFloat(height) * 2.54 : parseFloat(height));
  const nCm = neckCm !== undefined ? parseFloat(neckCm) : (isImperial ? parseFloat(neck) * 2.54 : parseFloat(neck));
  const wCm = waistCm !== undefined ? parseFloat(waistCm) : (isImperial ? parseFloat(waist) * 2.54 : parseFloat(waist));
  const hpCm = hipCm !== undefined ? parseFloat(hipCm) : (hip ? (isImperial ? parseFloat(hip) * 2.54 : parseFloat(hip)) : undefined);
  const wtKg = weightKg !== undefined ? parseFloat(weightKg) : (weight ? (isImperial ? parseFloat(weight) * 0.45359237 : parseFloat(weight)) : undefined);

  if (isNaN(hCm) || hCm <= 0 || isNaN(nCm) || nCm <= 0 || isNaN(wCm) || wCm <= 0) {
    return { error: 'Please enter valid positive measurements.' };
  }

  let bodyFatPercentage;
  if (gender === 'male') {
    if (wCm <= nCm) {
      return { error: 'Waist circumference must exceed neck circumference.' };
    }
    bodyFatPercentage = 86.010 * Math.log10(wCm - nCm) - 70.041 * Math.log10(hCm) + 36.76;
  } else {
    if (hpCm === undefined || isNaN(hpCm) || hpCm <= 0) {
      return { error: 'Hip measurement is required for females.' };
    }
    if ((wCm + hpCm) <= nCm) {
      return { error: 'Sum of waist and hip must exceed neck circumference.' };
    }
    bodyFatPercentage = 163.205 * Math.log10(wCm + hpCm - nCm) - 97.684 * Math.log10(hCm) - 78.387;
  }

  if (bodyFatPercentage < 0 || !isFinite(bodyFatPercentage)) {
    return { error: 'The values entered result in an invalid body fat percentage.' };
  }

  let category = '';
  if (gender === 'male') {
    if (bodyFatPercentage < 6) category = 'Essential Fat';
    else if (bodyFatPercentage < 14) category = 'Athletes';
    else if (bodyFatPercentage < 18) category = 'Fitness';
    else if (bodyFatPercentage < 25) category = 'Average';
    else category = 'Obese';
  } else {
    if (bodyFatPercentage < 14) category = 'Essential Fat';
    else if (bodyFatPercentage < 21) category = 'Athletes';
    else if (bodyFatPercentage < 25) category = 'Fitness';
    else if (bodyFatPercentage < 32) category = 'Average';
    else category = 'Obese';
  }

  let fatMass, leanMass;
  if (wtKg !== undefined && !isNaN(wtKg) && wtKg > 0) {
    fatMass = wtKg * (bodyFatPercentage / 100);
    leanMass = wtKg - fatMass;
  }

  return {
    bodyFat: parseFloat(bodyFatPercentage.toFixed(1)),
    bodyFatPercentage: parseFloat(bodyFatPercentage.toFixed(1)),
    bodyFatPercentageRaw: bodyFatPercentage,
    category,
    fatMass: fatMass !== undefined ? parseFloat(fatMass.toFixed(1)) : undefined,
    leanMass: leanMass !== undefined ? parseFloat(leanMass.toFixed(1)) : undefined,
  };
}

// 5. CALORIES BURNED CALCULATOR ENGINE (Compendium of Physical Activities)
export const CALORIES_BURNED_MET_VALUES = {
  'running_5_mph': { label: 'Running - 5 mph (12 min/mile pace)', value: 8.3 },
  'running_6_mph': { label: 'Running - 6 mph (10 min/mile pace)', value: 9.8 },
  'running_7_5_mph': { label: 'Running - 7.5 mph (8 min/mile pace)', value: 11.8 },
  'cycling_leisure': { label: 'Cycling - Leisure pace (<10 mph)', value: 4.0 },
  'cycling_moderate': { label: 'Cycling - Moderate pace (12–14 mph)', value: 8.0 },
  'cycling_vigorous': { label: 'Cycling - Vigorous pace (16–19 mph)', value: 10.0 },
  'swimming_freestyle': { label: 'Swimming - Freestyle (moderate effort)', value: 7.0 },
  'swimming_vigorous': { label: 'Swimming - Lap swimming (vigorous effort)', value: 10.0 },
  'walking_moderate': { label: 'Walking - Moderate pace (3 mph / 20 min/mile)', value: 3.5 },
  'walking_brisk': { label: 'Walking - Brisk / Power walk (4 mph)', value: 5.0 },
  'weight_lifting': { label: 'Weight Lifting - General strength training', value: 3.5 },
  'weight_lifting_vigorous': { label: 'Weight Lifting - Vigorous powerlifting / circuit', value: 6.0 },
  'hiit_training': { label: 'HIIT - High-Intensity Interval Training', value: 8.0 },
  'jump_rope': { label: 'Jumping Rope - Moderate to fast pace', value: 11.0 },
  'rowing_moderate': { label: 'Rowing Machine - Moderate resistance (100W)', value: 7.0 },
  'yoga': { label: 'Yoga - Hatha / restorative practice', value: 2.5 },
  'yoga_power': { label: 'Yoga - Power / Vinyasa flow', value: 4.0 },
  'basketball': { label: 'Basketball - Full-court game', value: 8.0 },
};

export function calculateCaloriesBurned({
  met,
  activity = 'running_6_mph',
  weightKg,
  weight,
  unit = 'kg',
  durationMinutes,
  duration,
  formula = 'clinical',
}) {
  const weightVal = weightKg !== undefined ? parseFloat(weightKg) : parseFloat(weight);
  const durationVal = durationMinutes !== undefined ? parseFloat(durationMinutes) : parseFloat(duration);

  let finalMet = met !== undefined ? parseFloat(met) : undefined;
  let activityLabel = 'Exercise Activity';
  if (finalMet === undefined) {
    const entry = CALORIES_BURNED_MET_VALUES[activity];
    finalMet = entry ? entry.value : 7.0;
    activityLabel = entry ? entry.label : activityLabel;
  } else if (CALORIES_BURNED_MET_VALUES[activity]) {
    activityLabel = CALORIES_BURNED_MET_VALUES[activity].label;
  }

  if (isNaN(finalMet) || finalMet <= 0) {
    return { error: 'Please enter a valid positive MET value.' };
  }
  if (isNaN(weightVal) || weightVal <= 0) {
    return { error: 'Please enter a valid positive weight.' };
  }
  if (isNaN(durationVal) || durationVal <= 0) {
    return { error: 'Please enter a valid positive duration in minutes.' };
  }

  let finalWeightKg = weightVal;
  if (weightKg === undefined && unit === 'lbs') {
    finalWeightKg = weightVal * 0.45359237;
  }

  // Standard Clinical Formula: Calories Burned/minute = (MET * Weight in kg * 3.5) / 200
  const calPerMinute = (finalMet * finalWeightKg * 3.5) / 200;
  const totalCaloriesClinical = Math.round(calPerMinute * durationVal);
  const totalCaloriesSimple = Math.round(finalMet * finalWeightKg * (durationVal / 60));

  const totalCaloriesBurned = formula === 'simple' ? totalCaloriesSimple : totalCaloriesClinical;

  return {
    calories: totalCaloriesBurned,
    calPerMin: calPerMinute.toFixed(1),
    calPerMinute,
    activityLabel,
    metValue: finalMet,
    durationMin: durationVal,
  };
}

// 6. WATER INTAKE CALCULATOR ENGINE (Dietetic Estimation Rule of Thumb: 35 ml/kg)
export function calculateWaterIntake({
  weightKg,
  weight,
  unit = 'kg',
  exerciseMinutes,
  activityLevel = 'sedentary',
}) {
  const weightVal = weightKg !== undefined ? parseFloat(weightKg) : parseFloat(weight);

  if (isNaN(weightVal) || weightVal <= 0) {
    return { error: 'Please enter a valid positive weight.' };
  }

  if (exerciseMinutes !== undefined && exerciseMinutes < 0) {
    return { error: 'Exercise duration cannot be negative.' };
  }

  let finalWeightKg = weightVal;
  if (weightKg === undefined && unit === 'lbs') {
    finalWeightKg = weightVal * 0.45359237;
  }

  // Base calculation: 35ml per kg of body weight (common clinical dietetic estimation rule of thumb)
  let baseIntake = finalWeightKg * 35;

  // Adjust for activity: either explicit exercise minutes or activity level
  if (exerciseMinutes !== undefined) {
    baseIntake += (exerciseMinutes / 30) * 350;
  } else {
    switch (activityLevel) {
      case 'light':
        baseIntake += 350;
        break;
      case 'moderate':
        baseIntake += 700;
        break;
      case 'active':
        baseIntake += 1050;
        break;
      default:
        break;
    }
  }

  const litersFormatted = (baseIntake / 1000).toFixed(2);
  const ouncesFormatted = (baseIntake * 0.033814).toFixed(1);
  const glasses = Math.round(baseIntake / 250);

  return {
    liters: parseFloat((baseIntake / 1000).toFixed(1)),
    totalLiters: parseFloat((baseIntake / 1000).toFixed(1)),
    litersFormatted,
    ounces: ouncesFormatted,
    glasses,
    milliliters: Math.round(baseIntake),
    totalMl: Math.round(baseIntake),
  };
}

/**
 * 7. Pregnancy Due Date & Gestational Age Calculation Engine
 * 
 * Supports:
 * - LMP (Naegele's Rule + Parikh cycle length adjustment)
 * - Conception/Ovulation date (266 days post-conception)
 * - IVF embryo transfer (Day-3: 263 days; Day-5 blastocyst: 261 days)
 * - Strict calendar date validation (leap years, month days, malformed strings)
 * - Timezone-independent UTC calendar arithmetic
 * - Calendar-day gestational age comparison avoiding time-of-day / DST drift
 */

const UTC_WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const UTC_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function parseUTCDate(dateStr) {
  if (typeof dateStr !== 'string') return null;
  const match = dateStr.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;
  const year = parseInt(match[1], 10);
  const month = parseInt(match[2], 10);
  const day = parseInt(match[3], 10);

  if (month < 1 || month > 12 || day < 1 || day > 31) return null;

  const d = new Date(Date.UTC(year, month - 1, day));
  if (d.getUTCFullYear() !== year || d.getUTCMonth() !== month - 1 || d.getUTCDate() !== day) {
    return null;
  }
  return d;
}

export function formatUTCDate(d) {
  if (!d || isNaN(d.getTime())) return '';
  return `${UTC_WEEKDAYS[d.getUTCDay()]}, ${UTC_MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
}

export function addUTCDays(date, days) {
  const res = new Date(date.getTime());
  res.setUTCDate(res.getUTCDate() + days);
  return res;
}

export function calculatePregnancyDueDate({
  method = 'lmp',
  lmp,
  conceptionDate,
  cycleLength = 28,
  ivfType = 'day5',
  asOfDate,
} = {}) {
  let baseDate = null;
  let daysToAdd = 280;
  const cycle = parseInt(cycleLength, 10);

  if (method === 'lmp') {
    if (!lmp) {
      return { error: 'Please enter the first day of your last menstrual period (LMP).' };
    }
    baseDate = parseUTCDate(lmp);
    if (!baseDate) {
      return { error: 'Please enter a valid calendar date for LMP (YYYY-MM-DD).' };
    }
    const cycleDays = isNaN(cycle) ? 28 : cycle;
    if (cycleDays < 20 || cycleDays > 45) {
      return { error: 'Average menstrual cycle length must be between 20 and 45 days.' };
    }
    // Naegele's rule adjusted for cycle length (Parikh's formula): 280 + (cycle - 28)
    daysToAdd = 280 + (cycleDays - 28);
  } else if (method === 'conception') {
    if (!conceptionDate) {
      return { error: 'Please enter your documented conception or ovulation date.' };
    }
    baseDate = parseUTCDate(conceptionDate);
    if (!baseDate) {
      return { error: 'Please enter a valid calendar date for conception (YYYY-MM-DD).' };
    }
    daysToAdd = 266; // 38 weeks from conception
  } else if (method === 'ivf') {
    if (!conceptionDate) {
      return { error: 'Please enter your embryo transfer date.' };
    }
    baseDate = parseUTCDate(conceptionDate);
    if (!baseDate) {
      return { error: 'Please enter a valid calendar date for IVF transfer (YYYY-MM-DD).' };
    }
    daysToAdd = ivfType === 'day3' ? 263 : 261; // 266 minus embryo age
  } else {
    return { error: 'Invalid calculation method selected.' };
  }

  // Calculate Estimated Due Date (EDD)
  const dueDate = addUTCDays(baseDate, daysToAdd);

  // Theoretical LMP date for gestational age & milestones
  const theoreticalLmp = addUTCDays(dueDate, -280);

  // Reference date for gestational age (UTC calendar day, zeroing out time-of-day/DST drift)
  let todayUTC;
  if (asOfDate) {
    todayUTC = typeof asOfDate === 'string'
      ? parseUTCDate(asOfDate)
      : new Date(Date.UTC(asOfDate.getFullYear(), asOfDate.getMonth(), asOfDate.getDate()));
    if (!todayUTC) {
      const now = new Date();
      todayUTC = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
    }
  } else {
    const now = new Date();
    todayUTC = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  }

  const diffMs = todayUTC.getTime() - theoreticalLmp.getTime();
  const diffDays = Math.round(diffMs / (24 * 60 * 60 * 1000));

  let gestationalWeeks = Math.floor(diffDays / 7);
  let gestationalDays = diffDays % 7;
  if (diffDays < 0) {
    gestationalWeeks = 0;
    gestationalDays = 0;
  }

  let trimester = 'First Trimester';
  if (gestationalWeeks >= 28) {
    trimester = 'Third Trimester';
  } else if (gestationalWeeks >= 13) {
    trimester = 'Second Trimester';
  }

  return {
    dueDate: formatUTCDate(dueDate),
    gestationalWeeks,
    gestationalDays,
    trimester,
    milestones: {
      endFirstTrimester: formatUTCDate(addUTCDays(theoreticalLmp, 91)),
      anatomyScan: formatUTCDate(addUTCDays(theoreticalLmp, 140)),
      viabilityThreshold: formatUTCDate(addUTCDays(theoreticalLmp, 168)),
      fullTerm: formatUTCDate(addUTCDays(theoreticalLmp, 259)),
    },
  };
}
