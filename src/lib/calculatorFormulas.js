/**
 * CalcZoon Shared Calculator Formula Library
 * Single source of truth re-exporting all pure mathematical, financial, health,
 * and lifestyle calculation engines plus verified clinical source attributions.
 */

export * from './engines/financial.js';
export * from './engines/health.js';
export * from './engines/math.js';
export * from './engines/lifestyle.js';

export const HEALTH_FORMULA_SOURCES = {
  bmi: {
    name: 'Body Mass Index (BMI)',
    formula: 'weight (kg) / [height (m)]^2',
    source: 'World Health Organization (WHO) 1995 Technical Report Series 854 & US CDC Clinical Growth/Adult BMI Classification',
    verified: true,
  },
  tdee_mifflin: {
    name: 'Mifflin-St Jeor Resting Metabolic Rate (BMR)',
    formula: '10 * weight(kg) + 6.25 * height(cm) - 5 * age + (+5 male / -161 female)',
    source: 'Mifflin MD, St Jeor ST, et al. (1990), American Journal of Clinical Nutrition, 51(2):241-247',
    verified: true,
  },
  tdee_katch: {
    name: 'Katch-McArdle Resting Daily Energy Expenditure (RDEE)',
    formula: '370 + 21.6 * LeanBodyMass(kg)',
    source: 'McArdle WD, Katch FI, Katch VL (1996), Exercise Physiology: Energy, Nutrition, and Human Performance',
    verified: true,
  },
  macros: {
    name: 'Macronutrient Gram Conversion & AMDR Ranges',
    formula: 'Protein 4 kcal/g, Carbohydrate 4 kcal/g, Fat 9 kcal/g',
    source: 'Institute of Medicine (IOM) / National Academies Dietary Reference Intakes (2005) Acceptable Macronutrient Distribution Ranges (AMDR)',
    verified: true,
  },
  body_fat_navy: {
    name: 'U.S. Navy Body Fat Circumference Equations',
    formula: 'Logarithmic waist/neck/hip/height regression equations (Hodgdon & Beckett)',
    source: 'Hodgdon JA, Beckett MB (1984), Naval Health Research Center Report No. 84-11 & 84-29 (DoD Instruction 1308.3)',
    verified: true,
  },
  calories_burned: {
    name: 'MET Energy Expenditure Equation',
    formula: 'kcal/min = (MET * 3.5 * weight_kg) / 200',
    source: 'Ainsworth BE et al. (2011), Compendium of Physical Activities, Medicine & Science in Sports & Exercise, 43(8):1575-1581',
    verified: true,
  },
  water_intake: {
    name: 'Daily Hydration Estimator (35 mL/kg + 700 mL/hr exercise)',
    formula: 'Base = 35 mL * weight(kg) + (exercise_minutes / 60) * 700 mL',
    source: 'UNVERIFIED AS FORMAL GUIDELINE — General clinical/dietetic rule of thumb (30-35 mL/kg); National Academies / IOM (2004) publishes fixed Adequate Intake benchmarks (3.7 L/day men, 2.7 L/day women) rather than a weight-multiplied equation.',
    verified: false,
  },
  pregnancy_due_date: {
    name: 'Estimated Due Date (Naegele / Parikh / ART)',
    formula: 'LMP + 280 days + (cycleLength - 28); Conception + 266 days; IVF Day-3 + 263 days; IVF Day-5 + 261 days',
    source: 'ACOG Committee Opinion No. 700 (2017); Naegele (1812); Parikh RM (2007) cycle-length adjustment',
    verified: true,
  },
};
