# CalcZoon Step 4C — Batch 1 Verification (`reports/step-4c-batch-1.md`)

**Branch:** `adsense-fix` (not deployed)  
**Script:** `scripts/verify_batch_1.mjs` (`458` table/example numbers accounted for across all 8 articles; `0` unchecked)

---

## 1. Per-Article Number Accounting (`recalculated + input + sourced + removed = total`)

| Article | Total Numbers | Recalculated | Input | Sourced | Removed | Errors Fixed |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `macro-calculator-guide` | **84** | 18 | 66 | 0 | 0 | 0 |
| `understanding-bmi` | **58** | 1 | 0 | 57 | 0 | 0 |
| `tdee-calculator-guide` | **74** | 6 | 68 | 0 | 0 | 0 |
| `loan-calculator-guide` | **87** | 19 | 68 | 0 | 0 | **15** |
| `savings-goal-guide` | **37** | 16 | 18 | 3 | 0 | **13** |
| `retirement-planning-guide` | **24** | 12 | 12 | 0 | 0 | **1** (`$24,500` in 2026) |
| `water-intake-guide` | **72** | 2 | 70 | 0 | 0 | 0 |
| `debt-to-income-guide` | **22** | 3 | 19 | 0 | 0 | 0 |
| **TOTAL** | **458** | **77** | **321** | **60** | **0** | **29** |

---

## 2. External Source Links Status (Batch 1)
- **Kept & Verified with Exact Figure / Statement:**
  - `understanding-bmi`: `who.int` (`200 OK`: BMI = weight(kg)/height²(m²)), `cdc.gov` (screening measure).
  - `savings-goal-guide`: `fscs.org.uk` (`200 OK`: **£120,000** after Nov 30, 2025), `fdic.gov` (**$250,000**).
  - `retirement-planning-guide`: `gov.uk/individual-savings-accounts` (`200 OK`: **£20,000** for 2026–2027), `irs.gov/...401k...` (`200 OK`: **$24,500 in 2026**).
  - `water-intake-guide`: `nhs.uk` (`200 OK`: **6 to 8 cups or glasses** of fluid a day).
  - `debt-to-income-guide`: `consumerfinance.gov/...debt-to-income-ratio...` (`200 OK`: DTI definition).
  - `macro-calculator-guide` & `tdee-calculator-guide`: `pubmed.ncbi.nlm.nih.gov/2305711/` (`203`: exact Mifflin-St Jeor equations).
- **Removed (Pages lacked exact supporting figure/equation on-page):**
  - `nationalacademies.org/.../10490` (removed from `MacroCalculatorGuide.jsx`)
  - `nationalacademies.org/.../10925` (removed from `WaterIntakeGuide.jsx`)
  - `niddk.nih.gov/bwp` (removed from `TdeeBlog.jsx`)
  - `consumerfinance.gov/consumer-tools/auto-loans/` (removed from `LoanBlog.jsx`)
  - `moneyhelper.org.uk/en/money-troubles/dealing-with-debt` (removed from `DebtToIncomeGuide.jsx`)
