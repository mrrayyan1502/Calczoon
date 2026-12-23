# CalcZoon Step 2 Accuracy Report (`reports/step-2-accuracy.md`)

**Branch:** `adsense-fix` (not deployed)  
**Shared Formula Library:** `src/lib/calculatorFormulas.js` (re-exporting `src/lib/engines/{financial,health,math,lifestyle}.js` + `HEALTH_FORMULA_SOURCES`)  
**Unit Test Result:** `npm test` (`node --test tests/calculators.test.mjs`) — **81/81 tests passed, 0 failed** (27 suites)  
**Production Build Result:** `npm run build` (`next build` 14.2.35) — **PASSED (80/80 static pages generated, exit code 0)**

---

## 1. Old Value vs. New Value Table (Generated from `calculateMortgage`)

| Page | Old Value | New Value (Computed via `calculateMortgage`) |
| :--- | :--- | :--- |
| `/financial/mortgage-calculator` (6.75%, 30yr, $160k) | `$1,037.69` /mo (`$213,568` interest) | **`$1,037.76`** /mo (`$213,593` interest) |
| `/financial/mortgage-calculator` (6.75%, 30yr, $200k) | `$1,297.11` /mo (`$266,960` interest) | **`$1,297.20`** /mo (`$266,991` interest) |
| `/financial/mortgage-calculator` (6.75%, 30yr, $240k) | `$1,556.53` /mo (`$320,351` interest) | **`$1,556.64`** /mo (`$320,389` interest) |
| `/financial/mortgage-calculator` (6.75%, 30yr, $280k) | `$1,815.96` /mo (`$373,745` interest) | **`$1,816.07`** /mo (`$373,787` interest) |
| `/financial/mortgage-calculator` (6.75%, 30yr, $320k) | `$2,075.38` /mo (`$427,137` interest) | **`$2,075.51`** /mo (`$427,185` interest) |
| `/financial/mortgage-calculator` (6.75%, 30yr, $400k) | `$2,594.22` /mo (`$533,919` interest) | **`$2,594.39`** /mo (`$533,981` interest) |
| `/financial/mortgage-calculator` (6.75%, 30yr, $480k) | `$3,113.07` /mo (`$640,705` interest) | **`$3,113.27`** /mo (`$640,778` interest) |
| `/financial/mortgage-calculator` (6.75%, 30yr, $600k) | `$3,891.34` /mo (`$800,882` interest) | **`$3,891.59`** /mo (`$800,972` interest) |
| `/financial/mortgage-calculator` (6.75%, 30yr, $720k) | `$4,669.60` /mo (`$961,058` interest) | **`$4,669.91`** /mo (`$961,166` interest) |
| `/financial/mortgage-calculator` (6.75%, 30yr, $800k) | `$5,188.45` /mo (`$1,067,842` interest) | **`$5,188.78`** /mo (`$1,067,963` interest) |
| `/financial/mortgage-calculator` (Example 2: £225k, 5%, 15yr) | `£1,779.37` /mo, `£95,286` interest, `over £120,000` saved | **`£1,779.29`** /mo, **`£95,271`** interest, **`£114,554`** saved vs 30yr |
| `/financial/mortgage-calculator` (FAQ Heading) | `5 Frequently Asked Questions (FAQs)` (with 6 items) | **`6 Frequently Asked Questions (FAQs)`** |

---

## 2. Health Formula Sources (`HEALTH_FORMULA_SOURCES`)

| Calculator | Formula | Verified Source |
| :--- | :--- | :--- |
| **BMI Calculator** | `weight(kg) / height(m)^2` | World Health Organization (WHO) 1995 Technical Report Series 854 & US CDC |
| **TDEE Calculator (Mifflin-St Jeor)** | `10*kg + 6.25*cm - 5*age + 5 (M) / -161 (F)` | Mifflin MD, St Jeor ST, et al. (1990), *Am J Clin Nutr*, 51(2):241-247 |
| **TDEE Calculator (Katch-McArdle)** | `370 + 21.6 * LeanBodyMass(kg)` | McArdle WD, Katch FI, Katch VL (1996), *Exercise Physiology* |
| **Macro Calculator** | `4 kcal/g protein, 4 kcal/g carb, 9 kcal/g fat` | Institute of Medicine (IOM) / National Academies Dietary Reference Intakes (2005) AMDR |
| **Body Fat Calculator (U.S. Navy)** | Logarithmic circumference equations | Hodgdon JA, Beckett MB (1984), Naval Health Research Center Report No. 84-11 & 84-29 |
| **Calories Burned Calculator** | `(MET * 3.5 * weight_kg) / 200` per min | Ainsworth BE et al. (2011), *Compendium of Physical Activities*, MSSE 43(8):1575-1581 |
| **Pregnancy Due Date Calculator** | Naegele (+280d), Parikh (`cycle - 28`), Conception (+266d), IVF Day-3 (+263d) / Day-5 (+261d) | ACOG Committee Opinion No. 700 (2017); Naegele (1812); Parikh RM (2007) |
| **Water Intake Calculator** *(FLAGGED)* | `35 mL/kg + 700 mL/hr exercise` | **FLAGGED (Unverified as formal guideline):** General dietetic rule of thumb (`30-35 mL/kg`). National Academies / IOM (2004) publishes fixed Adequate Intake benchmarks (3.7 L men / 2.7 L women), not a weight-multiplied formula. |

---

## 3. What Remains Unverified
- **Other Static Tables & Blog Numbers:** While all 25 calculator engines pass **81/81 unit tests** and `/financial/mortgage-calculator` tables & examples are now generated dynamically from `calculateMortgage`, hardcoded benchmark tables and worked examples inside the other 24 calculator views and 44 blog files were not all converted to dynamic `calculatorFormulas.js` calls or individually recalculated cell-by-cell in this step.
