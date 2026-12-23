# CalcZoon Step 4D — Final Accuracy Fix Report (`reports/step-4d.md`)

**Branch:** `adsense-fix` (not deployed)  
**Unit Test Result:** `npm test` (`node --test tests/calculators.test.mjs`) — **81/81 passed, 0 failed**  
**Verification Script:** `scripts/verify_prose_and_calcs.mjs` (**25/25 calculator & blog prose derived values exact**)

---

## 1. UK Cash ISA Limit Update (From 6 April 2027)
- **Official Source Verified (`200 OK`):** `https://www.gov.uk/government/publications/reduction-in-the-cash-individual-savings-account-isa-limit/cash-individual-savings-account-isa-limit-reduction`
  - **Verbatim Quote:** *"...amend the Individual Savings Account Regulations 1998 to reduce the annual cash ISA subscription limit to £12,000 for individuals aged under 65 from 6 April 2027. For investors aged 65 or over the annual cash ISA limit will remain at £20,000."*
- **Updated Pages:** `SavingsBlog.jsx`, `HysaApyVsUkAerBlog.jsx`, `Us401kRothVsUkIsaBlog.jsx`, and `RetirementPlanningGuide.jsx` (all now state `£20,000` for 2026–27, and from **6 April 2027**: **£12,000** for under-65s, **£20,000** for age 65+, overall ISA limit **£20,000**, with the GOV.UK publication link).

---

## 2. Removal of 3 `NOT VERIFIED` External Links
- `https://apps.dtic.mil/sti/citations/ADA144156` (maintenance page) — removed from `UsNavyBodyFatBlog.jsx`.
- `https://www.esd.whs.mil/Directives/issuances/dodi/` (index-only page) — removed from `UsNavyBodyFatBlog.jsx`.
- `https://www.fueleconomy.gov/` (HTTP 503 maintenance) — removed from `UkMpgVsUsMpgBlog.jsx` (`nist.gov/pml/special-publication-811` kept).

---

## 3. Calculator Pages & Blog Prose — Derived Numbers (`Shown vs. Recalculated`)

| Page | Derived Item | Shown | Recalculated (`calculatorFormulas.js`) | Match |
| :--- | :--- | :---: | :---: | :---: |
| `/financial/mortgage-calculator` | Ex1 `$320k` `6.5%` `30yr` monthly | `2022.62` | `2022.62` | EXACT |
| `/financial/mortgage-calculator` | Ex1 `$320k` `6.5%` `30yr` total interest | `408142` | `408142` | EXACT |
| `/financial/mortgage-calculator` | Ex2 `£225k` `5%` `15yr` monthly | `1779.29` | `1779.29` | EXACT |
| `/financial/mortgage-calculator` | Ex2 `£225k` `5%` `15yr` interest | `95271` | `95271` | EXACT |
| `/financial/mortgage-calculator` | Ex2 saved vs `30yr` | `114554` | `114554` | EXACT |
| `/financial/loan-calculator` | `$25k` `5%` `5yr` monthly | `471.78` | `471.78` | EXACT |
| `/financial/loan-calculator` | `$25k` `5%` `5yr` total repaid | `28306.85` | `28306.85` | EXACT |
| `/financial/compound-interest-calculator` | `$10k + $200/mo` `7%` `10yr` FV | `54713.58` | `54713.58` | EXACT |
| `/financial/savings-calculator` | `$5k + $300/mo` `4.5%` `5yr` FV | `26402.64` | `26402.64` | EXACT |
| `/health/macro-calculator` | `2000 kcal` balanced `P/C/F` | `150/200/67` | `150/200/67` | EXACT |
| `/health/body-fat-calculator` | Male `178/38/86` Navy BF% | `23.7` | `23.7` | EXACT |
| `/health/calories-burned-calculator` | `70kg` MET `9.8` `45min` kcal | `540` | `540` | EXACT |
| `/health/water-intake-calculator` | `70kg` `30min` Liters | `2.8` | `2.8` | EXACT |
| `/math/percentage-calculator` | `15%` of `240` | `36` | `36` | EXACT |
| `/math/statistics-calculator` | `[2,4,4,4,5,5,7,9]` Mean / Sample Var | `5 / 4.5714` | `5 / 4.5714` | EXACT |
| `/lifestyle/discount-calculator` | `$120` `25%` off + `8%` tax | `97.2` | `97.2` | EXACT |
| `/lifestyle/tip-calculator` | `$85` + `18%` tip total | `100.3` | `100.3` | EXACT |
| `/lifestyle/fuel-cost-calculator` | `350mi` `28mpg` `$3.50` total | `43.75` | `43.75` | EXACT |
| `/blog/loan-calculator-guide` | Prose Ex: `$15k` `7%` `5yr` monthly | `297.02` | `297.02` | EXACT |
| `/blog/loan-calculator-guide` | Prose Ex: `$15k` `7%` `5yr` interest | `2821.08` | `2821.08` | EXACT |
| `/blog/extra-mortgage-payment-interest-savings` | Prose: `$300k` `6.5%` `30yr` monthly | `1896.2` | `1896.2` | EXACT |
| `/blog/extra-mortgage-payment-interest-savings` | Prose: `$300k` `6.5%` `15yr` monthly | `2613.32` | `2613.32` | EXACT |
| `/blog/apr-vs-interest-rate-personal-loans` | Prose: Loan A `$10k` `8%` `3yr` + `$500` fee | `1781.09` | `1781.09` | EXACT |
| `/blog/apr-vs-interest-rate-personal-loans` | Prose: Loan B `$10k` `9.5%` `3yr` interest | `1531.86` | `1531.86` | EXACT |
| `/blog/met-values-exercise-chart-guide` | Prose: `70kg` MET `9.8` `30min` | `360` | `360` | EXACT |
